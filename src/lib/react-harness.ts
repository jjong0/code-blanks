import * as React from "react";
import * as ReactDOM from "react-dom";
import { createRoot, type Root } from "react-dom/client";
import * as jsxRuntime from "react/jsx-runtime";
import { safeValue } from "./safe-value";

/**
 * 사용자가 쓴 React 컴포넌트를 실제로 그리고 눌러 보며 검사한다.
 * 브라우저에서는 격리된 iframe(src/lib/react-frame.ts), check:content에서는 jsdom에서 돌아간다.
 * 이 파일을 고치면 npm run build:react-frame을 다시 실행한다.
 */
type Run = { fn: string; check: string };
export type Finding = { value?: unknown; error?: string };
export type ReactOutcome = { broken: string | null; findings: Finding[]; logs: string[] };

const g = globalThis as unknown as Record<string, unknown>;
const LOOP_LIMIT = 1_500; // 한 번에 이만큼 쉬지 않고 돌면 무한 반복으로 본다
const STUCK = "끝나지 않는 반복이 있어서 멈췄어요. 반복문이나 이펙트의 의존성 배열을 확인해 보세요.";

let since = Date.now();
const realTimeout = globalThis.setTimeout.bind(globalThis);
const rest = () => (since = Date.now());
function tick() {
  if (Date.now() - since > LOOP_LIMIT) throw new Error(STUCK);
}

const channel = new MessageChannel();
const settled: (() => void)[] = [];
channel.port2.onmessage = () => settled.shift()?.();
/** 이미 답이 온 Promise에 이어진 일들이 끝날 때까지 기다린다 (타이머와 달리 가려진 화면에서도 늦어지지 않는다) */
const settle = () =>
  new Promise<void>((resolve) => {
    settled.push(resolve);
    channel.port1.postMessage(0);
  });

const squash = (s: string) => s.replace(/\s+/g, " ").trim();

/** 자주 나오는 오류는 한국어로 풀어 준다 */
export function explain(e: unknown): string {
  const text = e instanceof Error ? e.message : String(e);
  if (text === STUCK || /[가-힣]/.test(text)) return text;
  const name = e instanceof Error ? e.name : "오류";
  const help = (
    [
      [/^(\S+) is not defined/, "없는 이름을 썼어요. import했는지, 이름을 맞게 썼는지 확인해 보세요."],
      [/Too many re-renders/, "그리는 동안 상태를 계속 바꾸고 있어요. 함수를 부른 결과가 아니라 함수를 넘겼는지 확인해 보세요."],
      [/Maximum update depth/, "상태를 끝없이 바꾸고 있어요. 이펙트의 의존성 배열을 확인해 보세요."],
      [/Objects are not valid as a React child/, "객체는 그대로 그릴 수 없어요. 객체 안의 값을 꺼내서 그려 주세요."],
      [/(Rendered (more|fewer) hooks|change in the order of Hooks)/, "훅은 조건문이나 반복문 밖에서 항상 같은 순서로 불러야 해요."],
      [/Element type is invalid/, "컴포넌트가 아닌 것을 그리려고 했어요. 이름과 import를 확인해 보세요."],
      [/of (undefined|null)|(undefined|null) \(|is not iterable/, "값이 아직 없는데 읽으려고 했어요."],
      [/is not a function/, "함수가 아닌 것을 불렀어요."],
    ] as [RegExp, string][]
  ).find(([re]) => re.test(text))?.[1];
  const first = text.split("\n")[0].slice(0, 200);
  return `${help ? `${help} ` : ""}${name}: ${first}`;
}

/** 검사하는 동안 쓰는 가짜 시계. ui.wait(1000)이면 기다리지 않고 1초를 넘긴다 */
function fakeClock() {
  type Timer = { at: number; run: () => void; every: number | null };
  const timers = new Map<number, Timer>();
  const names = ["setTimeout", "clearTimeout", "setInterval", "clearInterval"] as const;
  const places = [...new Set([g, g.window as Record<string, unknown>])];
  const saved = places.map((p) => names.map((n) => p[n]));
  let now = 0;
  let next = 1;
  const add = (every: boolean) => (run: unknown, ms: unknown = 0, ...args: unknown[]) => {
    const wait = Math.max(Number(ms) || 0, every ? 1 : 0);
    if (typeof run === "function") timers.set(next, { at: now + wait, run: () => run(...args), every: every ? wait : null });
    return next++;
  };
  const clear = (id: number) => void timers.delete(id);
  const fakes = [add(false), clear, add(true), clear];
  places.forEach((p) => names.forEach((n, i) => (p[n] = fakes[i])));
  return {
    size: () => timers.size,
    reset: () => timers.clear(),
    /** until까지 울릴 타이머 가운데 가장 이른 것을 꺼낸다 */
    due(until: number) {
      const [id, t] = [...timers].filter(([, x]) => x.at <= until).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0] ?? [];
      if (!t || id === undefined) {
        now = until;
        return null;
      }
      now = t.at;
      if (t.every === null) timers.delete(id);
      else t.at += t.every;
      return t.run;
    },
    now: () => now,
    restore: () => places.forEach((p, k) => names.forEach((n, i) => (p[n] = saved[k][i]))),
  };
}

const modules: Record<string, unknown> = { react: React, "react-dom": ReactDOM, "react/jsx-runtime": jsxRuntime };
function load(name: string) {
  if (!(name in modules)) throw new Error(`여기서는 "${name}"을(를) 가져올 수 없어요. react와 react-dom만 쓸 수 있어요.`);
  return modules[name];
}

/** 바뀐 코드를 실행해 컴포넌트를 꺼낸다 */
function build(js: string, fn: string, log: (...x: unknown[]) => void) {
  rest();
  const make = new Function("require", "exports", "__tick", "console", `${js}\n;return typeof ${fn} === "undefined" ? undefined : ${fn};`);
  const component = make(load, {}, tick, { ...console, log, info: log, warn: log, error: log }) as React.ComponentType | undefined;
  if (!component) throw new Error(`${fn}을(를) 찾을 수 없어요. 이름을 바꾸지 마세요.`);
  return component;
}

const CLICKABLE = "button, a, summary, [role=button], [role=tab], [role=switch], input[type=submit], input[type=button], input[type=checkbox], input[type=radio]";
const FIELDS = "input, textarea, select";

function seen(node: Node): string {
  if (node.nodeType === 3) return node.nodeValue ?? "";
  const el = node as HTMLElement;
  if (el.hidden || el.style?.display === "none" || /^(SCRIPT|STYLE)$/.test(el.tagName)) return "";
  const inner = [...el.childNodes].map(seen).join("");
  return /^(P|DIV|LI|TR|TD|TH|H\d|UL|OL|SECTION|HEADER|FOOTER|BUTTON|LABEL|BR|TABLE|FORM)$/.test(el.tagName) ? ` ${inner} ` : inner;
}

function nameOf(el: Element): string {
  const by = el.getAttribute("aria-labelledby");
  const labels = (el as HTMLInputElement).labels;
  return squash(
    el.getAttribute("aria-label") ||
      (by && by.split(" ").map((id) => el.ownerDocument.getElementById(id)?.textContent ?? "").join(" ")) ||
      (labels?.length ? [...labels].map((l) => l.textContent).join(" ") : "") ||
      el.textContent ||
      el.getAttribute("placeholder") ||
      (el as HTMLInputElement).value ||
      "",
  );
}

/** 검사 코드(check)가 쓰는 도구. 사람이 하는 것처럼 이름으로 찾아 누르고 읽는다 */
function makeUi(Component: React.ComponentType, box: HTMLElement, clock: ReturnType<typeof fakeClock>) {
  const doc = box.ownerDocument;
  const win = doc.defaultView!;
  const failures: unknown[] = [];
  const onError = (e: ErrorEvent) => {
    e.preventDefault();
    failures.push(e.error ?? new Error(e.message));
  };
  win.addEventListener("error", onError);
  // 격리된 iframe에서는 사용자가 누르기 전에 focus()가 막힐 수 있어서, 부른 요소를 따로 기억한다
  const { focus } = win.HTMLElement.prototype;
  let wanted: HTMLElement | null = null;
  const remember = (el: HTMLElement) => {
    if (el.matches("a[href], button, input, select, textarea, [tabindex]") && !el.matches(":disabled")) wanted = el;
  };
  win.HTMLElement.prototype.focus = function (this: HTMLElement, options) {
    remember(this);
    focus.call(this, options);
  };
  let root: Root | null = null;
  const cleanups: (() => void)[] = [];

  const act = async (run: () => unknown) => {
    rest();
    try {
      await React.act(async () => {
        await run();
        await settle();
      });
      await React.act(settle); // 답을 받은 뒤 이어지는 일까지 화면에 반영한다
    } catch (e) {
      failures.unshift(e instanceof AggregateError ? e.errors[0] : e);
    }
    if (failures.length) throw failures[0];
  };
  const all = (selector: string) => [...doc.querySelectorAll<HTMLElement>(selector)];
  const byName = (selector: string, name: string, near?: string) => {
    const list = all(selector);
    const exact = list.filter((el) => nameOf(el) === name);
    const found = exact.length ? exact : list.filter((el) => nameOf(el).includes(name));
    if (near === undefined) return found[0];
    // near라는 글이 있는 칸에서 가장 가까운 것
    const steps = (el: HTMLElement) => {
      let n = 0;
      for (let p: HTMLElement | null = el; p; p = p.parentElement, n++) if (squash(seen(p)).includes(near)) return n;
      return Infinity;
    };
    return found.map((el) => ({ el, n: steps(el) })).filter((x) => x.n < Infinity).sort((a, b) => a.n - b.n)[0]?.el;
  };
  const need = (selector: string, name: string, kind: string, near?: string) => {
    const el = byName(selector, name, near);
    if (!el) throw new Error(`${near ? `"${near}" 옆에서 ` : ""}"${name}" ${kind}을 찾을 수 없어요.`);
    return el;
  };

  const ui = {
    act,
    /** 검사가 끝날 때 할 일. 답하지 않은 요청이 남으면 React가 다음 검사의 액션까지 기다리게 하므로 여기서 답한다 */
    onClose: (run: () => void) => void cleanups.push(run),
    render: (props: object = {}) =>
      act(() => {
        root ??= createRoot(box);
        root.render(React.createElement(Component, props));
      }),
    unmount: () => act(() => root?.unmount()),
    click: (name: string, near?: string) => {
      const el = need(CLICKABLE, name, "버튼", near);
      return act(() => el.click());
    },
    /** 있고 누를 수 있을 때만 누른다 */
    tryClick: (name: string) => act(() => byName(CLICKABLE, name)?.click()),
    type: (name: string, value: string) => {
      const el = need(FIELDS, name, "입력칸") as HTMLInputElement;
      return act(() => {
        if (el.disabled) return;
        const proto = el.tagName === "TEXTAREA" ? win.HTMLTextAreaElement.prototype : win.HTMLInputElement.prototype;
        Object.getOwnPropertyDescriptor(proto, "value")!.set!.call(el, value);
        el.dispatchEvent(new win.Event("input", { bubbles: true }));
      });
    },
    async wait(ms: number) {
      const until = clock.now() + ms;
      for (let run = clock.due(until), n = 0; run; run = clock.due(until)) {
        if (++n > 5_000) throw new Error(STUCK);
        await act(run);
      }
    },
    text: () => squash(seen(doc.body)),
    /** 화면의 글에서 처음 맞는 부분 */
    find: (re: RegExp) => squash(seen(doc.body)).match(re)?.[0] ?? "안 보임",
    texts: (selector: string) => all(selector).map((el) => squash(seen(el))),
    has: (name: string) => !!byName(CLICKABLE, name),
    disabled: (name: string) => (need(CLICKABLE, name, "버튼") as HTMLButtonElement).disabled,
    attr: (selector: string, name: string) => all(selector).map((el) => el.getAttribute(name)),
    value: (name: string) => (need(FIELDS, name, "입력칸") as HTMLInputElement).value,
    focused() {
      const el = doc.activeElement && doc.activeElement !== doc.body ? doc.activeElement : wanted;
      return el?.isConnected && !el.matches(":disabled") ? nameOf(el) : "없음";
    },
    timers: () => clock.size(),
  };
  return {
    ui,
    async close() {
      for (const run of [...cleanups, () => root?.unmount()]) {
        failures.length = 0;
        await act(run).catch(() => {});
      }
      win.removeEventListener("error", onError);
      win.HTMLElement.prototype.focus = focus;
    },
  };
}

/** 모든 검사를 차례대로 한다. 검사마다 코드를 새로 실행해서 앞 검사의 영향을 받지 않는다 */
export async function runReact(js: string, { fn, check }: Run, inputs: unknown[][], onBegin: (i: number) => void = () => {}): Promise<ReactOutcome> {
  const logs: string[] = [];
  const print = (...x: unknown[]) => {
    if (logs.length < 30) logs.push(x.map((v) => (typeof v === "string" ? v : (JSON.stringify(safeValue(v)) ?? String(v)))).join(" ").slice(0, 500));
  };
  try {
    build(js, fn, () => {});
  } catch (e) {
    return { broken: explain(e), findings: [], logs };
  }

  const findings: Finding[] = [];
  const realError = console.error;
  let noKey = false;
  // React의 경고는 사용자의 코드 기록과 섞지 않고, 꼭 알아야 할 것만 한국어로 알려 준다
  console.error = (...x: unknown[]) => {
    if (/unique "key" prop/.test(String(x[0]))) noKey = true;
  };
  g.IS_REACT_ACT_ENVIRONMENT = true;
  const clock = fakeClock();
  try {
    for (const [i, input] of inputs.entries()) {
      onBegin(i);
      const box = document.body.appendChild(document.createElement("div"));
      box.style.cssText = "position:fixed;opacity:0"; // 숨기면(display) 포커스를 받을 수 없다
      let test: ReturnType<typeof makeUi> | null = null;
      try {
        const Component = build(js, fn, i ? () => {} : print);
        test = makeUi(Component, box, clock);
        const run = new Function(`return ${check}`)() as (ui: unknown, ...args: unknown[]) => Promise<unknown>;
        findings.push({ value: safeValue(await run(test.ui, ...structuredClone(input))) });
      } catch (e) {
        findings.push({ error: explain(e) });
      }
      await test?.close();
      box.remove();
      clock.reset();
      if (findings[i].error === STUCK) {
        // 나머지도 똑같이 멈출 테니 기다리게 하지 않는다
        while (findings.length < inputs.length) findings.push({ error: "앞에서 멈춰서 실행하지 못했어요." });
        break;
      }
    }
  } finally {
    clock.restore();
    console.error = realError;
    g.IS_REACT_ACT_ENVIRONMENT = false;
  }
  if (noKey) logs.push("React 경고: 목록의 항목에 key가 없어요.");
  return { broken: null, findings, logs };
}

let shown: Root | null = null;
/** 직접 눌러 볼 수 있게 화면에 그린다. props는 컴포넌트에 넘길 값을 만드는 코드 */
export function showReact(js: string, fn: string, props: string, box: HTMLElement, onFail: (text: string) => void) {
  hideReact();
  try {
    const Component = build(js, fn, () => {});
    shown = createRoot(box, { onUncaughtError: (e) => onFail(explain(e)), onCaughtError: () => {} });
    shown.render(React.createElement(Component, new Function(`return ${props}`)()));
  } catch (e) {
    onFail(explain(e));
  }
}
export function hideReact() {
  shown?.unmount();
  shown = null;
}

/** 화면이 멈추지 않고 있으면 무한 반복을 세는 시계를 계속 되돌린다 */
export function keepTicking() {
  rest();
  realTimeout(keepTicking, 200);
}
