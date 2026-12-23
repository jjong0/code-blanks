// 격리된 iframe(public/react-frame.html) 안에서 돌아가는 코드. npm run build:react-frame이 src/lib/react-frame.html과 합쳐 public/react-frame.html을 만든다.
// 부모 화면(src/lib/run-code.ts)과는 postMessage로만 주고받는다
import { hideReact, keepTicking, runReact, showReact } from "./react-harness";

const box = document.getElementById("screen")!;
const problem = document.getElementById("problem")!;
const send = (message: object) => parent.postMessage(message, "*");
const fail = (text: string) => {
  problem.textContent = text;
  problem.hidden = !text;
};

addEventListener("message", async ({ source, data }) => {
  if (source !== parent) return;
  if (data.type !== "run") return;
  hideReact();
  fail("");
  const outcome = await runReact(data.js, data, data.inputs, (i) => send({ type: "begin", i }));
  send({ type: "done", outcome });
  // 끝나지 않는 코드는 화면에 그리지 않는다
  const stuck = outcome.findings.some((f) => f.error?.startsWith("끝나지 않는"));
  if (outcome.broken || stuck) fail("오류를 고치면 여기에 화면이 나와요.");
  else showReact(data.js, data.fn, data.preview, box, (text) => fail(`화면을 그리지 못했어요. ${text}`));
});

// 주소가 바뀌면 화면이 사라지므로 링크는 따라가지 않는다. 폼 전송은 CSP(form-action)가 막는다
addEventListener("click", (e) => {
  if ((e.target as Element).closest?.("a[href]")) e.preventDefault();
});
addEventListener("unhandledrejection", (e) => e.preventDefault());

new ResizeObserver(() => send({ type: "height", height: Math.ceil(document.documentElement.getBoundingClientRect().height) })).observe(document.documentElement);
keepTicking();
send({ type: "ready" });
