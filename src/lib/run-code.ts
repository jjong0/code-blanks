import type { ClientRequest, RequestTest } from "./content/q";
import { PY_RUNNER, PYODIDE_VERSION } from "./py-runner";
import type { JsxReport } from "./jsx-compile";
import type { Finding, ReactOutcome } from "./react-harness";
import { safeValue } from "./safe-value";
import type { TypeReport, TypeTest } from "./ts-check";

type Runnable = Pick<ClientRequest, "fn" | "check" | "preview">;
/** text: 화면에 보여 줄 글. 없으면 값을 JavaScript 모양으로 보여 준다 */
export type TestResult = { ok: boolean; value?: unknown; error?: string; text?: { call: string; want: string; value: string } };
export type RunResult = {
  results: TestResult[]; // 코드가 아예 실행되지 않았으면 빈 배열
  broken: string | null; // 문법 오류나 타입 오류처럼 시작도 못 한 이유
  logs: string[]; // console.log로 찍은 것
};

const LOAD_LIMIT = 10_000; // 실행기를 불러오는 시간
const stuck = "2초 안에 끝나지 않아 멈췄어요. 반복이 끝나는 조건이나 끝나지 않는 await가 있는지 확인해 보세요.";
const RUN_LIMIT = 2_000; // 모든 검사를 실행하는 시간. 넘으면 무한 반복으로 본다

/** 값이 같은지. 객체는 키의 순서가 달라도 같다고 본다 */
export function sameValue(a: unknown, b: unknown): boolean {
  if (a === b) return true;
  if (typeof a !== "object" || typeof b !== "object" || !a || !b || Array.isArray(a) !== Array.isArray(b)) return false;
  const [x, y] = [a as Record<string, unknown>, b as Record<string, unknown>];
  const keys = Object.keys(x);
  return keys.length === Object.keys(y).length && keys.every((k) => Object.hasOwn(y, k) && sameValue(x[k], y[k]));
}

/** 코드를 워커에서 실행하고 검사마다 결과를 비교한다. 실행할 때마다 새 워커를 쓴다 */
function runJavaScript(code: string, { fn, check }: Runnable, tests: RequestTest[]): Promise<RunResult> {
  return new Promise((resolve) => {
    const results: TestResult[] = [];
    const logs: string[] = [];
    const worker = new Worker("/run-worker.js");
    const finish = (broken: string | null = null) => {
      clearTimeout(timer);
      worker.terminate();
      resolve({ results, broken, logs });
    };
    let running = 0; // 지금 실행 중인 검사
    let timer = setTimeout(() => finish("실행기를 불러오지 못했어요. 인터넷 연결을 확인하고 다시 실행해 주세요."), LOAD_LIMIT);

    worker.onerror = () => finish("실행기를 불러오지 못했어요. 새로고침한 뒤 다시 실행해 주세요.");
    worker.onmessage = ({ data }) => {
      if (data.type === "ready") {
        clearTimeout(timer);
        timer = setTimeout(() => {
          if (!results.length && running === 0) return finish(stuck);
          for (let i = results.length; i < tests.length; i++)
            results.push({ ok: false, error: i === running ? stuck : "앞에서 멈춰서 실행하지 못했어요." });
          finish();
        }, RUN_LIMIT);
        worker.postMessage({ code, fn, check, inputs: tests.map((t) => t.args) });
      } else if (data.type === "log") logs.push(data.text);
      else if (data.type === "begin") running = data.i;
      else if (data.type === "value") results[data.i] = { ok: sameValue(data.value, tests[data.i].want), value: data.value };
      else if (data.type === "error") results[data.i] = { ok: false, error: data.error };
      else if (data.type === "broken") finish(data.error);
      else if (data.type === "done") finish();
    };
  });
}

const BIG_LOAD_LIMIT = 90_000; // 타입 검사기(1MB)와 Python 실행기(6MB)는 느린 인터넷에서 오래 걸린다
const TYPE_RUN_LIMIT = 10_000;
const REACT_LIMIT = 5_000;

/** 불러오는 데 오래 걸려서 한 번 만들면 계속 쓰는 워커. "ready"를 보내면 다 불러온 것이다 */
function keptWorker(make: () => Worker) {
  let kept: { worker: Worker; ready: Promise<Worker> } | null = null;
  const drop = () => {
    kept?.worker.terminate();
    kept = null;
  };
  const load = () => {
    if (kept) return kept.ready;
    const worker = make();
    const ready = new Promise<Worker>((resolve, reject) => {
      const timer = setTimeout(reject, BIG_LOAD_LIMIT);
      worker.onerror = reject;
      worker.onmessage = ({ data }) => {
        clearTimeout(timer);
        if (data.type === "ready") resolve(worker);
        else reject();
      };
    });
    ready.catch(drop); // 다음에 실행할 때 새로 불러온다
    kept = { worker, ready };
    return ready;
  };
  return { load, drop };
}

const typeChecker = keptWorker(() => new Worker(new URL("./ts-worker.ts", import.meta.url), { type: "module" }));
const python = keptWorker(() => {
  const worker = new Worker("/py-worker.js", { type: "module" });
  worker.postMessage({ type: "load", base: `/pyodide/${PYODIDE_VERSION}/`, runner: PY_RUNNER });
  return worker;
});

const stop = (broken: string): RunResult => ({ results: [], broken, logs: [] });

function askTypeScript<T>(worker: Worker, message: { code: string; tests?: TypeTest[]; jsx?: boolean }): Promise<T> {
  return new Promise((resolve, reject) => {
    const fail = () => {
      typeChecker.drop();
      reject();
    };
    const timer = setTimeout(fail, TYPE_RUN_LIMIT);
    worker.onerror = fail;
    worker.onmessage = ({ data }) => {
      clearTimeout(timer);
      resolve(data.report);
    };
    worker.postMessage(message);
  });
}

/** TypeScript: 타입을 먼저 검사하고, 오류가 없으면 타입을 지운 코드를 실행한다 */
async function runTypeScript(code: string, request: Runnable, tests: RequestTest[]): Promise<RunResult> {
  let worker: Worker;
  try {
    worker = await typeChecker.load();
  } catch {
    return stop("타입 검사기를 불러오지 못했어요. 인터넷 연결을 확인하고 다시 실행해 주세요.");
  }
  let report: TypeReport;
  try {
    report = await askTypeScript<TypeReport>(worker, { code, tests: tests.flatMap((t) => t.type ?? []) });
  } catch {
    return stop("타입을 검사하는 데 너무 오래 걸려서 멈췄어요. 타입이 자기 자신을 끝없이 부르지 않는지 확인해 보세요.");
  }
  if (report.errors.length) return stop(report.errors.join("\n"));

  const run = await runJavaScript(report.js, request, tests.filter((t) => !t.type));
  if (run.broken) return run;
  const values = run.results.values();
  const failures = report.failures.values();
  const results = tests.map((t): TestResult => {
    if (!t.type) return values.next().value!;
    const error = failures.next().value;
    return error ? { ok: false, error } : { ok: true };
  });
  return { ...run, results };
}

const stuckPython = "2초 안에 끝나지 않아 멈췄어요. 반복이 끝나는 조건이 있는지 확인해 보세요.";
async function runPython(code: string, { fn, check }: Runnable, tests: RequestTest[]): Promise<RunResult> {
  let worker: Worker;
  try {
    worker = await python.load();
  } catch {
    return stop("Python 실행기를 불러오지 못했어요. 인터넷 연결을 확인하고 다시 실행해 주세요.");
  }
  return new Promise((resolve) => {
    const results: TestResult[] = [];
    let running = -1; // 지금 실행 중인 검사. -1이면 아직 코드를 읽는 중
    let broken: string | null = null;
    const giveUp = () => {
      python.drop();
      python.load().catch(() => {}); // 멈춘 실행기는 버리고, 다음 실행을 위해 바로 다시 불러온다
      if (running < 1) return resolve(stop(stuckPython));
      for (let i = results.length; i < tests.length; i++) results.push({ ok: false, error: i === running ? stuckPython : "앞에서 멈춰서 실행하지 못했어요." });
      resolve({ results, broken, logs: [] });
    };
    const timer = setTimeout(giveUp, RUN_LIMIT);
    worker.onerror = () => {
      clearTimeout(timer);
      giveUp();
    };
    worker.onmessage = ({ data }) => {
      if (data.type === "begin") running = data.i;
      else if (data.type === "result") results[data.i] = data.result;
      else if (data.type === "broken") broken = data.error;
      else if (data.type === "done") {
        clearTimeout(timer);
        resolve({ results, broken, logs: data.logs });
      }
    };
    worker.postMessage({ type: "run", code, fn, check, tests: tests.map(({ args, want }) => ({ args, want })) });
  });
}

const stuckReact = "5초 안에 끝나지 않아 멈췄어요. 이펙트가 상태를 끝없이 바꾸지 않는지 확인해 보세요.";
type Frame = { el: HTMLIFrameElement; ready: Promise<void>; used: boolean };
let frame: Frame | null = null;
const frames = new WeakMap<HTMLIFrameElement, Frame>();

/** React 화면을 그릴 iframe을 정한다. 화면(ReactScreen)이 나타날 때 부르고, 돌려준 함수로 정리한다 */
export function attachFrame(el: HTMLIFrameElement) {
  const open = () => {
    const ready = new Promise<void>((resolve) => {
      const hear = ({ source, data }: MessageEvent) => {
        if (source !== el.contentWindow || data?.type !== "ready") return;
        removeEventListener("message", hear);
        resolve();
      };
      addEventListener("message", hear);
    });
    frame = { el, ready, used: false };
    frames.set(el, frame);
    el.src = "/react-frame.html";
  };
  const resize = ({ source, data }: MessageEvent) => {
    if (source === el.contentWindow && data?.type === "height") el.style.height = `${Math.min(Math.max(Number(data.height) || 0, 72), 560)}px`;
  };
  addEventListener("message", resize);
  el.addEventListener("reopen", open);
  // 뒤로 가기로 돌아온 화면은 그려 둔 것이 남아 있으므로 다시 열지 않는다
  frame = frames.get(el) ?? null;
  if (!frame) open();
  return () => {
    removeEventListener("message", resize);
    el.removeEventListener("reopen", open);
    if (frame?.el === el) frame = null;
  };
}

/** iframe에서는 사용자의 코드도 메시지를 보낼 수 있으므로, 모양을 믿지 않고 필요한 것만 꺼낸다 */
function readOutcome(outcome: Partial<Record<keyof ReactOutcome, unknown>> | null | undefined, tests: RequestTest[]): RunResult {
  const list = (v: unknown): unknown[] => (Array.isArray(v) ? v : []);
  const findings = list(outcome?.findings) as (Partial<Record<keyof Finding, unknown>> | null | undefined)[];
  return {
    broken: typeof outcome?.broken === "string" ? outcome.broken : null,
    logs: list(outcome?.logs).filter((x) => typeof x === "string").slice(0, 40),
    results: tests.map(({ want }, i) => {
      const found = findings[i];
      if (!found) return { ok: false, error: "결과를 받지 못했어요. 다시 실행해 주세요." };
      if (found.error) return { ok: false, error: String(safeValue(found.error)) };
      const value = safeValue(found.value);
      return { ok: sameValue(value, want), value };
    }),
  };
}

/** React: JSX를 바꾼 뒤, 격리된 iframe에서 실제로 그리고 눌러 보며 검사한다 */
async function runReact(code: string, { fn, check, preview = "({})" }: Runnable, tests: RequestTest[]): Promise<RunResult> {
  const offline = stop("실행기를 불러오지 못했어요. 인터넷 연결을 확인하고 다시 실행해 주세요.");
  const el = frame?.el;
  let report: JsxReport;
  try {
    report = await askTypeScript<JsxReport>(await typeChecker.load(), { code, jsx: true });
  } catch {
    return offline;
  }
  if (report.errors.length) return stop(report.errors.join("\n"));
  // 기다리는 동안 다른 문제로 옮겼으면 그 문제의 화면에서 실행하지 않는다
  if (!el || frame?.el !== el) return offline;
  // 앞에서 실행한 코드가 남긴 것이 섞이지 않게, 실행할 때마다 새로 연다
  if (frame.used) el.dispatchEvent(new Event("reopen"));
  frame.used = true;
  const late = await Promise.race([frame.ready, new Promise((resolve) => setTimeout(resolve, LOAD_LIMIT, "late"))]);
  if (late) {
    el.dispatchEvent(new Event("reopen"));
    return offline;
  }
  const focused = document.activeElement as HTMLElement | null;
  return new Promise((resolve) => {
    let running = 0;
    const finish = (result: RunResult) => {
      clearTimeout(timer);
      removeEventListener("message", hear);
      // 검사하다가 화면 안의 입력칸으로 옮겨 간 포커스를 되돌린다
      if (document.activeElement === el) focused?.focus({ preventScroll: true });
      resolve(result);
    };
    const hear = ({ source, data }: MessageEvent) => {
      if (source !== el.contentWindow) return;
      if (data?.type === "begin") running = Number(data.i);
      if (data?.type === "done") finish(readOutcome(data.outcome, tests));
    };
    const timer = setTimeout(() => {
      el.dispatchEvent(new Event("reopen")); // 멈춘 화면은 버리고 새로 연다
      finish({ broken: null, logs: [], results: tests.map((_, i) => ({ ok: false, error: i === running ? stuckReact : "다른 검사가 멈춰서 결과를 알 수 없어요." })) });
    }, REACT_LIMIT);
    addEventListener("message", hear);
    el.contentWindow!.postMessage({ type: "run", js: report.js, fn, check, preview, inputs: tests.map((t) => t.args) }, "*");
  });
}

/** 클라이언트 요청을 직접 쓸 수 있는 언어. 파일 이름의 확장자로 고른다 */
const runners = {
  js: { run: runJavaScript, load: null, busy: "실행하는 중이에요" },
  ts: { run: runTypeScript, load: typeChecker.load, busy: "타입을 검사하고 실행하는 중이에요" },
  jsx: { run: runReact, load: typeChecker.load, busy: "화면을 그리고 눌러 보는 중이에요" },
  py: { run: runPython, load: python.load, busy: "실행하는 중이에요. 처음에는 Python을 불러오느라 몇 초 걸려요" },
};

export const runnerOf = (file: string) => runners[file.split(".").pop() as keyof typeof runners];
