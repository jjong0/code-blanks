/**
 * 문제 데이터 검사: npm run check:content
 * - 빈칸 @@n@@ 이 0부터 순서대로 하나씩 있는지
 * - 빈칸 수와 정답 수가 같은지
 * - 정답이 블록 후보(bank)에 들어 있는지, 후보가 중복되지 않는지
 * - 한 문제 안에 같은 정답이 두 번 나오지 않는지 (블록 모드에서 고를 수 없게 됨)
 * - 단계마다 문제가 TIER_SIZE(20)개인지, 같은 언어에 같은 문제 제목이 두 번 나오지 않는지
 * - 유닛: 단계마다 레슨 수만큼 있는지, 주제와 설명이 비어 있지 않은지, 같은 단계에 같은 주제가 없는지
 * - 코드 만들기: 단계마다 레슨 수만큼 있는지, 블록이 3개 이상·오답 블록이 2개 이상인지,
 *   오답 블록이 정답 블록과 글자가 겹치지 않는지, 빈 블록이 없는지
 * - 출력 맞히기: 단계마다 레슨 수만큼 있는지, 오답 보기가 2~3개이고 정답·서로와 겹치지 않는지
 * - 버그 찾기: 단계마다 레슨 수만큼 있는지, 틀린 줄 표시(¦)가 하나인지, 고친 줄이 원래와 다른지,
 *   고를 줄이 3개 이상이고 숫자 키로 고를 수 있게 9줄 이하인지
 * - 클라이언트 요청: 모범 코드를 실제로 실행해 그 요구까지의 검사를 모두 통과하는지,
 *   시작 코드와 앞 요구의 모범 코드로는 통과하지 못하는지 (새 요구가 정말 코드를 바꾸게 하는지)
 */
import { blockLabel, fillBlocks, requestStages, isBug, isBuild, isOutput, isPick, LESSON_SIZE, LEVELS, languages, lessonCount, requestSize, TIER_SIZE, unitCount, type ClientRequest, type Question } from "../src/lib/lessons";
import { SEP } from "../src/lib/content/q";
import { readFileSync } from "node:fs";
import { loadPyodide, version as pyodideVersion } from "pyodide";
import { JSDOM } from "jsdom";
import ts from "typescript";
import { compareBlocks } from "../src/lib/compare-blocks";
import { compileJsx } from "../src/lib/jsx-compile";
import { PY_RUNNER, PYODIDE_VERSION } from "../src/lib/py-runner";
import { sameValue } from "../src/lib/run-code";
import { createTypeChecker, type TsLib } from "../src/lib/ts-check";
import { bundleReactFrame } from "./react-frame-bundle";

const problems: string[] = [];
let total = 0;

// 어떤 모양의 함수나 반복문이든 __tick이 들어가야 끝나지 않는 코드를 멈출 수 있다
for (const code of ["const f = () => 1", "const f = () => { g() }", "const f = function () {}", "function f() {}", "const o = { f() {} }", "class A { f() {} }", "const o = { get f() { return 1 } }", "const o = { set f(v) {} }", "while (a) b()", "do b(); while (a)", "for (;;) b()", "for (const x of a) b()", "for (const x in a) b()"])
  if (!compileJsx(ts, code).js.includes("__tick()")) problems.push(`jsx-compile: "${code}"에 __tick이 없음`);

/** 빈칸 문제 하나의 빈칸·정답·후보 검사 */
function checkBlanks(qu: Question, where: string) {
  const blanks = [...qu.code.matchAll(/@@(\d+)@@/g)].map((m) => Number(m[1]));
  if (blanks.join() !== blanks.map((_, k) => k).join()) problems.push(`${where}: 빈칸 순서가 0,1,2… 가 아님 → ${blanks}`);
  if (blanks.length !== qu.answers.length) problems.push(`${where}: 빈칸 ${blanks.length}개, 정답 ${qu.answers.length}개`);
  const firsts = qu.answers.map((a) => (Array.isArray(a) ? a[0] : a));
  for (const a of firsts) if (!qu.bank.includes(a)) problems.push(`${where}: 정답 "${a}"가 bank에 없음`);
  if (new Set(firsts).size !== firsts.length) problems.push(`${where}: 같은 정답이 두 번 나옴`);
  if (new Set(qu.bank).size !== qu.bank.length) problems.push(`${where}: bank에 중복 후보`);
  if (qu.bank.length < firsts.length + 2) problems.push(`${where}: 오답 후보가 2개 미만`);
}

const tsLib: TsLib = JSON.parse(readFileSync("public/ts-lib.json", "utf8"));
const checkTypes = createTypeChecker(ts, tsLib);
if (tsLib.version !== ts.version) problems.push(`public/ts-lib.json이 typescript ${ts.version}과 맞지 않음 → npm run build:ts-lib`);

if (pyodideVersion !== PYODIDE_VERSION) problems.push(`py-runner.ts의 PYODIDE_VERSION이 설치된 ${pyodideVersion}과 다름`);
/** Python 요청도 브라우저와 같은 실행기로 돌린다 */
const python = loadPyodide().then((py) => {
  py.runPython(PY_RUNNER);
  const [start, call, takeLogs] = ["start", "call", "take_logs"].map((name) => py.globals.get(name));
  return (code: string, { fn, check }: ClientRequest, tests: ClientRequest["stages"][number]["tests"]) => {
    const broken: string = start(code, fn, check ?? "");
    const bad = broken ? [broken] : tests.filter((x) => !JSON.parse(call(JSON.stringify(x.args), JSON.stringify(x.want))).ok).map((x) => x.name);
    takeLogs();
    return bad;
  };
});

/** React 요청은 jsdom에 그려서 브라우저와 같은 코드(react-harness)로 눌러 본다. 전역 값을 바꾸므로 다른 검사가 모두 끝난 뒤에 준비한다 */
let harness: Promise<typeof import("../src/lib/react-harness")> | undefined;
function react() {
  return (harness ??= (async () => {
    const { window } = new JSDOM("<!doctype html><body></body>", { url: "http://localhost/", pretendToBeVisual: true });
    for (const key of ["window", "document", "navigator", "FormData", "Node", "HTMLElement", "HTMLIFrameElement", "Event"])
      Object.defineProperty(globalThis, key, { value: key === "window" ? window : window[key], configurable: true, writable: true });
    return import("../src/lib/react-harness");
  })());
}
const laterJobs: (() => Promise<void>)[] = [];
function addRequest(request: ClientRequest, where: string, hasBlocks: boolean, lang: string) {
  if (lang === "react") laterJobs.push(() => checkRequest(request, where, hasBlocks, lang));
  else if (lang === "next" || lang === "java") checkCompared(request, where, lang);
  else jobs.push(checkRequest(request, where, hasBlocks, lang));
}

/** 비교해서 채점하는 요청(Next.js, Java): 모든 빈칸을 검사하고, 오답마다 그 자리의 설명이 있어야 한다. Java는 npm run check:java로 실제로 돌려 본다 */
function checkCompared(request: ClientRequest, where: string, lang: string) {
  if (requestSize(request.stages) < LESSON_SIZE) problems.push(`${where}: 검사가 ${LESSON_SIZE}개 미만`);
  total += request.stages.length;
  if (!request.file) problems.push(`${where}: 파일 이름(file)이 없음`);
  for (const [i, { tests, blocks, hints, answer }] of request.stages.entries()) {
    const at = `${where} ${i + 1}번`;
    const { code, answers, extra, notes = {} } = blocks!;
    const blanks = [...code.matchAll(/@@(\d+)@@/g)].map((m) => Number(m[1]));
    if (blanks.join() !== [...answers.keys()].join()) problems.push(`${at}: 빈칸 번호가 ${blanks.join()} (정답 ${answers.length}개)`);
    if (new Set([...answers, ...extra]).size !== answers.length + extra.length) problems.push(`${at}: 블록이 겹침`);
    if (new Set(tests.map((x) => x.name)).size !== tests.length) problems.push(`${at}: 검사 이름이 겹침`);
    if (hints.length < 2) problems.push(`${at}: 힌트가 2개 미만`);
    if (tests.some((x) => !x.given || !x.want)) problems.push(`${at}: 상황(given)이나 결과(want)가 없는 검사가 있음`);
    for (const n of answers.keys()) {
      if (!tests.some((x) => x.blanks?.includes(n))) problems.push(`${at}: ${n + 1}번 빈칸을 보는 검사가 없음`);
      if (!Object.values(notes).some(([b]) => [b].flat().includes(n))) problems.push(`${at}: ${n + 1}번 빈칸의 오답 블록이 없음`);
      const { results } = compareBlocks(blocks!, answers.map((a, k) => (k === n ? extra[0] : a)), tests);
      if (results.every((x) => x.ok)) problems.push(`${at}: ${n + 1}번 빈칸이 틀려도 통과함`);
    }
    if (!compareBlocks(blocks!, answers, tests).results.every((x) => x.ok)) problems.push(`${at}: 정답 블록이 통과하지 못함`);
    if (lang === "next") {
      const { diagnostics = [] } = ts.transpileModule(answer, { fileName: "a.tsx", reportDiagnostics: true, compilerOptions: { jsx: ts.JsxEmit.ReactJSX } });
      for (const d of diagnostics) problems.push(`${at}: 완성한 코드의 문법 오류 (${ts.flattenDiagnosticMessageText(d.messageText, " ")})`);
    }
  }
}

/** 클라이언트 요청: 모범 코드와 블록을 public/run-worker.js와 같은 방법으로 실제로 실행해 본다 */
async function checkRequest(request: ClientRequest, where: string, hasBlocks: boolean, lang: string) {
  const { fn, check, starter, stages } = request;
  if (requestSize(hasBlocks ? requestStages(request, "blocks") : stages) < LESSON_SIZE) problems.push(`${where}: 검사가 ${LESSON_SIZE}개 미만`);
  total += stages.length;
  for (const [i, s] of stages.entries()) {
    const at = `${where} ${i + 1}번`;
    const tests = stages.slice(0, i + 1).flatMap((x) => x.tests);
    const failed = async (source: string) => {
      if (lang === "python") return (await python)(source, request, tests);
      if (lang === "react") {
        const { errors, js } = compileJsx(ts, source);
        if (errors.length) return errors;
        // 브라우저에서는 결과를 postMessage로 보내므로, 보낼 수 없는 값이 섞이면 여기서도 실패하게 한다
        const { broken, findings } = structuredClone(await (await react()).runReact(js, { fn, check: check! }, tests.map((x) => x.args)));
        if (broken) return [broken];
        return tests.flatMap((x, k) => {
          const { error, value } = findings[k];
          return error || !sameValue(value, x.want) ? [`${x.name} (${error ?? JSON.stringify(value)})`] : [];
        });
      }
      const bad: string[] = [];
      let code = source;
      if (lang === "typescript") {
        const typeTests = tests.filter((x) => x.type);
        const report = checkTypes(source, typeTests.map((x) => x.type!));
        if (report.errors.length) return report.errors;
        code = report.js;
        typeTests.forEach((x, k) => report.failures[k] && bad.push(x.name));
      }
      for (const x of tests) {
        if (x.type) continue;
        try {
          const f = new Function(`"use strict";\n${code}\n;return ${fn};`)();
          const run = check ? new Function(fn, `return ${check}`)(f) : f;
          if (!sameValue(await run(...structuredClone(x.args)), x.want)) bad.push(x.name);
        } catch {
          bad.push(x.name);
        }
      }
      return bad;
    };
    for (const name of await failed(s.answer)) problems.push(`${at}: 모범 코드가 "${name}" 검사를 통과하지 못함`);
    if (!(await failed(i ? stages[i - 1].answer : starter)).length) problems.push(`${at}: 코드를 고치지 않아도 통과함`);
    if (new Set(tests.map((x) => x.name)).size !== tests.length) problems.push(`${at}: 검사 이름이 겹침`);
    if (check && s.tests.some((x) => !x.given && !x.type)) problems.push(`${at}: 상황 설명(given)이 없는 검사가 있음`);
    if (s.hints.length < 2) problems.push(`${at}: 힌트가 2개 미만`);
    // 블록: 정답 블록은 통과하고, 오답 블록은 어느 빈칸에 넣어도 통과하지 못해야 한다
    const { blocks } = s;
    if (!blocks) continue;
    const { answers, extra } = blocks;
    for (const name of await failed(fillBlocks(blocks, answers) ?? "")) problems.push(`${at}: 정답 블록이 "${name}" 검사를 통과하지 못함`);
    if (new Set([...answers, ...extra]).size !== answers.length + extra.length) problems.push(`${at}: 블록이 겹침`);
    for (const e of extra)
      for (const n of answers.keys()) {
        const code = fillBlocks(blocks, answers.map((a, k) => (k === n ? e : a))) ?? "";
        if (!(await failed(code)).length) problems.push(`${at}: 오답 블록 "${e}"를 ${n + 1}번 빈칸에 넣어도 통과함`);
      }
  }
}

const jobs: Promise<void>[] = [];
// 틀린 블록을 넣은 코드는 실패한 Promise를 흘리기도 한다. 결과는 검사가 보므로 여기서 멈추지 않는다
process.on("unhandledRejection", () => {});

for (const [id, lang] of Object.entries(languages)) {
  if (lang.tiers.length !== LEVELS.length) problems.push(`${id}: 단계가 ${lang.tiers.length}개 (기대 ${LEVELS.length})`);
  const asks = new Set<string>();
  lang.tiers.forEach((tier, t) => {
    if (tier.questions.length !== TIER_SIZE) problems.push(`${id} ${t + 1}단계: 문제 ${tier.questions.length}개 (기대 ${TIER_SIZE})`);
    if (unitCount(tier) !== TIER_SIZE / LESSON_SIZE) problems.push(`${id} ${t + 1}단계: 유닛 ${unitCount(tier)}개 (기대 ${TIER_SIZE / LESSON_SIZE})`);
    // 유닛마다 두 번째 레슨: 빈칸 5개 + 출력 맞히기, 버그 찾기, 코드 만들기 하나씩, 이 순서로
    const more = tier.more ?? [];
    if (more.length !== unitCount(tier)) problems.push(`${id} ${t + 1}단계: 두 번째 레슨 ${more.length}개 (기대 ${unitCount(tier)})`);
    more.forEach((lesson, u) => {
      const shape = lesson.map((i) => (isOutput(i) ? "o" : isBug(i) ? "x" : isBuild(i) ? "b" : "q")).join("");
      if (shape !== "q".repeat(LESSON_SIZE) + "oxb") problems.push(`${id} ${t + 1}단계 유닛 ${u + 1} 두 번째 레슨: 문제 구성이 ${shape} (기대 qqqqqoxb)`);
    });
    const extra = more.flat();
    if (tier.units.some(([topic, desc]) => !topic.trim() || !desc.trim())) problems.push(`${id} ${t + 1}단계: 유닛 주제나 설명이 비어 있음`);
    if (new Set(tier.units.map(([topic]) => topic)).size !== tier.units.length) problems.push(`${id} ${t + 1}단계: 유닛 주제가 겹침`);
    const outputs = [...(tier.outputs ?? []), ...extra.filter(isOutput)];
    if (outputs.length !== lessonCount(tier)) problems.push(`${id} ${t + 1}단계: 출력 맞히기 ${outputs.length}개 (기대 ${lessonCount(tier)})`);
    outputs.forEach((ou, i) => {
      total++;
      const where = `${id} ${t + 1}단계 출력 맞히기 ${i + 1}번 (${ou.ask})`;
      if (asks.has(ou.ask)) problems.push(`${where}: 같은 문제 제목이 이미 있음`);
      asks.add(ou.ask);
      if (!ou.code.trim() || !ou.answer.trim()) problems.push(`${where}: 코드나 정답이 비어 있음`);
      if (ou.wrong.length < 2 || ou.wrong.length > 3) problems.push(`${where}: 오답 보기 ${ou.wrong.length}개 (2~3개)`);
      const all = [ou.answer, ...ou.wrong];
      if (new Set(all).size !== all.length) problems.push(`${where}: 보기가 겹침`);
    });
    const bugs = [...(tier.bugs ?? []), ...extra.filter(isBug)];
    if (bugs.length !== lessonCount(tier)) problems.push(`${id} ${t + 1}단계: 버그 찾기 ${bugs.length}개 (기대 ${lessonCount(tier)})`);
    bugs.forEach((bg, i) => {
      total++;
      const where = `${id} ${t + 1}단계 버그 찾기 ${i + 1}번 (${bg.ask})`;
      if (asks.has(bg.ask)) problems.push(`${where}: 같은 문제 제목이 이미 있음`);
      asks.add(bg.ask);
      const lines = bg.code.split("\n");
      if (bg.line < 0 || bg.code.includes(SEP)) problems.push(`${where}: 틀린 줄 표시(¦)가 하나가 아님`);
      if (!bg.fix.trim() || bg.fix === lines[bg.line]) problems.push(`${where}: 고친 줄이 비었거나 원래와 같음`);
      if (lines.filter((l) => l.trim()).length < 3) problems.push(`${where}: 고를 줄이 3개 미만`);
      if (lines.length > 9) problems.push(`${where}: ${lines.length}줄 (9줄 이하)`);
    });
    if (tier.task) {
      const where = `${id} ${t + 1}단계 실무 과제 (${tier.task.title})`;
      // 완료 판정이 맞힌 수 LESSON_SIZE 이상이라 그보다 짧으면 끝내도 완료가 안 된다
      if (tier.task.steps.length < LESSON_SIZE) problems.push(`${where}: 문제 ${tier.task.steps.length}개 (${LESSON_SIZE}개 이상)`);
      tier.task.steps.forEach(({ item }, i) => {
        total++;
        const at = `${where} ${i + 1}번`;
        if (isPick(item)) {
          if (item.options.length < 3) problems.push(`${at}: 보기가 3개 미만`);
          if (new Set(item.options.map((o) => o.label)).size !== item.options.length) problems.push(`${at}: 보기가 겹침`);
        } else if (isBug(item)) {
          const lines = item.code.split("\n");
          if (item.line < 0 || lines.length > 9 || item.fix === lines[item.line]) problems.push(`${at}: 틀린 줄 표시나 줄 수(9줄 이하)가 잘못됨`);
        } else if (isBuild(item)) {
          if (item.tokens.map(blockLabel).some((l) => !l || l.includes("\n"))) problems.push(`${at}: 빈 블록이나 블록 가운데 줄바꿈이 있음`);
          if (item.extra.some((e) => item.tokens.map(blockLabel).includes(blockLabel(e)))) problems.push(`${at}: 오답 블록이 정답 블록과 같음`);
        } else if (!isOutput(item)) checkBlanks(item, at);
      });
    }
    if (tier.request) addRequest(tier.request, `${id} ${t + 1}단계 클라이언트 요청 (${tier.request.title})`, true, id);
    if (tier.solo) addRequest(tier.solo, `${id} ${t + 1}단계 직접 쓰기 요청 (${tier.solo.title})`, false, id);
    const builds = [...(tier.builds ?? []), ...extra.filter(isBuild)];
    if (builds.length !== lessonCount(tier)) problems.push(`${id} ${t + 1}단계: 코드 만들기 ${builds.length}개 (기대 ${lessonCount(tier)})`);
    builds.forEach((bu, i) => {
      total++;
      const where = `${id} ${t + 1}단계 코드 만들기 ${i + 1}번 (${bu.ask})`;
      if (asks.has(bu.ask)) problems.push(`${where}: 같은 문제 제목이 이미 있음`);
      asks.add(bu.ask);
      const labels = bu.tokens.map(blockLabel);
      if (labels.length < 3) problems.push(`${where}: 블록이 3개 미만`);
      if (labels.some((l) => !l) || bu.extra.some((e) => !blockLabel(e))) problems.push(`${where}: 빈 블록이 있음`);
      if (labels.some((l) => l.includes("\n"))) problems.push(`${where}: 블록 가운데에 줄바꿈이 있음 (줄바꿈은 블록 맨 앞에)`);
      if (bu.extra.length < 2) problems.push(`${where}: 오답 블록이 2개 미만`);
      for (const e of bu.extra) if (labels.includes(blockLabel(e))) problems.push(`${where}: 오답 블록 "${e}"가 정답 블록과 같음`);
      if (new Set(bu.extra).size !== bu.extra.length) problems.push(`${where}: 오답 블록 중복`);
    });
    const blanks = extra.filter((i): i is Question => !isOutput(i) && !isBug(i) && !isBuild(i));
    [...tier.questions, ...blanks].forEach((qu, i) => {
      total++;
      const where = `${id} ${t + 1}단계 ${i + 1}번 (${qu.ask})`;
      if (asks.has(qu.ask)) problems.push(`${where}: 같은 문제 제목이 이미 있음`);
      asks.add(qu.ask);
      checkBlanks(qu, where);
    });
  });
}

async function finish() {
  await Promise.all(jobs);
  if ((await bundleReactFrame()) !== readFileSync("public/react-frame.html", "utf8").replace(/\r\n/g, "\n")) problems.push("public/react-frame.html이 지금 코드와 다름 → npm run build:react-frame");
  for (const job of laterJobs) await job(); // 같은 화면을 쓰므로 하나씩 한다
  if (problems.length) {
    console.error(problems.join("\n"));
    process.exit(1);
  }
  console.log(`문제 ${total}개 이상 없음`);
  process.exit(0); // jsdom이 남긴 타이머를 기다리지 않는다
}
void finish();
