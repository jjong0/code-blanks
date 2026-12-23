/**
 * 사용자가 쓴 Python을 화면과 떨어진 곳(워커)에서 실행한다. src/lib/run-code.ts가 부른다.
 * next.config.ts가 이 파일에만 다른 CSP를 준다: 실행기(wasm)를 돌릴 수 있고, 우리 주소 밖으로는 요청하지 못한다.
 * 실행기를 불러오는 데 오래 걸려서 한 번 만든 워커를 계속 쓴다. 끝나지 않는 코드는 부른 쪽에서 워커를 꺼서 멈춘다.
 */
let runner;

onmessage = async ({ data }) => {
  if (data.type === "load") {
    try {
      const { loadPyodide } = await import(`${data.base}pyodide.mjs`);
      const pyodide = await loadPyodide({ indexURL: data.base });
      // 실행기를 다 불러왔으니 사용자의 코드가 요청을 보내지 못하게 막는다
      for (const name of ["fetch", "XMLHttpRequest", "WebSocket", "EventSource", "importScripts"]) {
        try {
          Object.defineProperty(self, name, { value: undefined });
        } catch {
          /* 이미 없는 이름 */
        }
      }
      pyodide.runPython(data.runner);
      runner = { start: pyodide.globals.get("start"), call: pyodide.globals.get("call"), take: pyodide.globals.get("take_logs") };
      postMessage({ type: "ready" });
    } catch (e) {
      postMessage({ type: "failed", error: String(e) });
    }
    return;
  }

  const { code, fn, check, tests } = data;
  const broken = runner.start(code, fn, check ?? "");
  if (broken) postMessage({ type: "broken", error: broken });
  else
    tests.forEach((test, i) => {
      postMessage({ type: "begin", i });
      postMessage({ type: "result", i, result: JSON.parse(runner.call(JSON.stringify(test.args), JSON.stringify(test.want))) });
    });
  postMessage({ type: "done", logs: JSON.parse(runner.take()) });
};
