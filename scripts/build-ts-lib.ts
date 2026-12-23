// 브라우저에서 타입을 검사할 때 쓰는 자료를 만든다: 기본 타입 선언과 한국어 오류 문구 → public/ts-lib.json
// typescript 버전을 바꾸면 다시 실행한다: npm run build:ts-lib (버전이 다르면 check:content가 알려 준다)
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { createRequire } from "node:module";
import ts from "typescript";

const dir = dirname(createRequire(__filename).resolve("typescript"));
const seen = new Set<string>();
/** /// <reference lib="…"> 를 따라가며 선언을 하나로 잇는다 */
function read(name: string): string {
  if (seen.has(name)) return "";
  seen.add(name);
  const text = readFileSync(join(dir, `lib.${name}.d.ts`), "utf8").replace(/\r\n/g, "\n");
  const refs = [...text.matchAll(/^\/\/\/ <reference lib="(.+?)" \/>$/gm)].map((m) => read(m[1]));
  return refs.join("") + text.replace(/^\/\/\/.*$/gm, "").replace(/\/\*[\s\S]*?\*\//g, "").replace(/\n\s*\n+/g, "\n");
}
// 화면(DOM) 타입은 크고 여기서는 쓸 일이 없어서 넣지 않는다
const extra = `
declare var console: { log(...data: unknown[]): void };
declare function setTimeout(run: () => void, ms?: number): number;
declare function clearTimeout(id: number | undefined): void;
declare function structuredClone<T>(value: T): T;
`;
const lib = read("es2023") + extra;

const all = JSON.parse(readFileSync(join(dir, "ko", "diagnosticMessages.generated.json"), "utf8")) as Record<string, string>;
// 문법과 타입 오류만 남긴다 (설정 파일, 명령줄 문구는 뺀다)
const messages = Object.fromEntries(
  Object.entries(all).filter(([key]) => {
    const code = Number(key.match(/_(\d+)$/)?.[1]);
    return code < 3000 || (code >= 7000 && code < 8000) || code >= 17000;
  }),
);
writeFileSync("public/ts-lib.json", JSON.stringify({ version: ts.version, lib, messages }));
console.log(`ts-lib.json: 선언 ${Math.round(lib.length / 1024)}KB, 문구 ${Object.keys(messages).length}개`);
