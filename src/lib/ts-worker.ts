// 타입 검사기 워커. TypeScript가 커서 TypeScript 요청 화면에서만 불러오고, 검사하는 동안 화면이 멈추지 않게 따로 돌린다
import ts from "typescript";
import { compileJsx } from "./jsx-compile";
import { createTypeChecker, type TsLib, type TypeTest } from "./ts-check";

const post = postMessage as (message: unknown) => void;
const checker = fetch("/ts-lib.json")
  .then((r) => {
    if (!r.ok) throw new Error(`ts-lib ${r.status}`);
    return r.json() as Promise<TsLib>;
  })
  .then((lib) => createTypeChecker(ts, lib));

checker.then(
  () => post({ type: "ready" }),
  () => post({ type: "failed" }),
);

onmessage = async ({ data }: MessageEvent<{ code: string; tests: TypeTest[]; jsx?: boolean }>) => {
  const check = await checker;
  if (data.jsx) return post({ type: "report", report: compileJsx(ts, data.code) });
  post({ type: "report", report: check(data.code, data.tests) });
};
