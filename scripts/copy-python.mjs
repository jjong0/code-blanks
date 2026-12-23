// 브라우저용 Python(Pyodide)을 public/pyodide/<버전>/ 으로 복사한다. npm install 뒤와 배포할 때 저절로 실행된다.
// 용량이 커서(13MB) 깃에는 올리지 않는다
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync } from "node:fs";

const from = "node_modules/pyodide";
if (existsSync(from)) {
  const { version } = JSON.parse(readFileSync(`${from}/package.json`, "utf8"));
  const to = `public/pyodide/${version}`;
  if (!existsSync(to)) {
    rmSync("public/pyodide", { recursive: true, force: true });
    mkdirSync(to, { recursive: true });
    for (const file of ["pyodide.mjs", "pyodide.asm.mjs", "pyodide.asm.wasm", "python_stdlib.zip", "pyodide-lock.json"]) cpSync(`${from}/${file}`, `${to}/${file}`);
    console.log(`Python 실행기 ${version} 복사함`);
  }
}
