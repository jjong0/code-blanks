// React 요청을 그리고 검사하는 틀을 만든다 → public/react-frame.html
// react 버전이나 src/lib/react-harness.ts, react-frame.ts, react-frame.html을 바꾸면 다시 실행한다: npm run build:react-frame (다르면 check:content가 알려 준다)
import { writeFileSync } from "node:fs";
import { bundleReactFrame } from "./react-frame-bundle";

bundleReactFrame().then((html) => {
  writeFileSync("public/react-frame.html", html);
  console.log(`react-frame.html: ${Math.round(html.length / 1024)}KB`);
});
