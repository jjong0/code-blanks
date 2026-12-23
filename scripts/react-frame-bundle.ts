import { readFileSync } from "node:fs";
import { build } from "esbuild";

/**
 * src/lib/react-frame.html에 react-frame.ts를 묶어 넣은 한 파일을 만든다.
 * 격리된 iframe은 우리 주소의 다른 파일을 부르지 못하는 브라우저가 있어서 스크립트를 따로 두지 않는다.
 * 개발용 React를 쓴다: 오류 설명이 자세하고, 화면을 눌러 볼 때 필요한 act가 들어 있다
 */
export async function bundleReactFrame() {
  const { outputFiles } = await build({
    entryPoints: ["src/lib/react-frame.ts"],
    bundle: true,
    minify: true,
    write: false,
    target: "es2022",
    charset: "utf8",
    legalComments: "none",
    define: { "process.env.NODE_ENV": '"development"' },
  });
  const js = outputFiles[0].text.replace(/<(\/script|!--)/gi, "\\x3C$1");
  return readFileSync("src/lib/react-frame.html", "utf8").replace(/\r\n/g, "\n").replace("/* react-frame.ts */", () => js);
}
