/**
 * 사용자가 쓴 JavaScript를 화면과 떨어진 곳(워커)에서 실행한다. src/lib/run-code.ts가 부른다.
 * next.config.ts가 이 파일에만 다른 CSP를 준다: 코드 실행은 되고, 네트워크 요청은 막힌다.
 * 끝나지 않는 코드는 부른 쪽에서 워커를 통째로 꺼서 멈춘다.
 */
const show = (v) => {
  if (typeof v === "string") return v;
  try {
    return JSON.stringify(v) ?? String(v);
  } catch {
    return String(v);
  }
};

let lines = 0;
console.log = (...args) => {
  if (lines++ < 30) postMessage({ type: "log", text: args.map(show).join(" ").slice(0, 500) });
};

onmessage = async ({ data: { code, fn, check, inputs } }) => {
  let f;
  try {
    f = new Function(`"use strict";\n${code}\n;return typeof ${fn} === "function" ? ${fn} : null;`)();
  } catch (e) {
    postMessage({ type: "broken", error: `${e.name}: ${e.message}` });
    return;
  }
  if (!f) {
    postMessage({ type: "broken", error: `${fn} 함수를 찾을 수 없어요. 함수 이름을 바꾸지 마세요.` });
    return;
  }
  // 비동기 함수처럼 값을 바로 넣어 볼 수 없으면, 문제에 딸린 검사 코드가 대신 부른다
  const run = check ? new Function(fn, `return ${check}`)(f) : f;
  for (const [i, args] of inputs.entries()) {
    postMessage({ type: "begin", i });
    try {
      const value = await run(...structuredClone(args));
      try {
        postMessage({ type: "value", i, value });
      } catch {
        postMessage({ type: "value", i, value: String(value) }); // 함수처럼 보낼 수 없는 값
      }
    } catch (e) {
      postMessage({ type: "error", i, error: e instanceof Error ? `${e.name}: ${e.message}` : show(e) });
    }
  }
  postMessage({ type: "done" });
};

postMessage({ type: "ready" });
