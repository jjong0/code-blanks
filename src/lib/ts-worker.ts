// 타입 검사기 워커. TypeScript가 커서 TypeScript 요청 화면에서만 불러오고, 검사하는 동안 화면이 멈추지 않게 따로 돌린다
import ts from "typescript";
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

onmessage = async ({ data }: MessageEvent<{ code: string; tests: TypeTest[] }>) => {
  const check = await checker;
  post({ type: "report", report: check(data.code, data.tests) });
};
