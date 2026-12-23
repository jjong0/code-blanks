import type TS from "typescript";
import type { RequestTest } from "./content/q";

/** public/ts-lib.json: 기본 타입 선언과 한국어 오류 문구 (scripts/build-ts-lib.ts가 만든다) */
export type TsLib = { version: string; lib: string; messages: Record<string, string> };
export type TypeTest = NonNullable<RequestTest["type"]>;
export type TypeReport = {
  errors: string[]; // 사용자가 쓴 코드의 타입 오류. 있으면 실행하지 않는다
  failures: (string | null)[]; // 타입 검사마다 통과하지 못한 이유 (통과하면 null)
  js: string; // 타입을 지운 코드
};

/** TypeScript 코드를 검사하는 함수를 만든다. 브라우저의 워커와 check:content가 같이 쓴다 */
export function createTypeChecker(ts: typeof TS, { lib, messages }: TsLib) {
  // 공개된 타입에는 없지만 tsc가 --locale에 쓰는 함수다
  (ts as unknown as { setLocalizedDiagnosticMessages?: (m: typeof messages) => void }).setLocalizedDiagnosticMessages?.(messages);
  const options: TS.CompilerOptions = { strict: true, noLib: true, noEmit: true, types: [], target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext };
  const libFile = ts.createSourceFile("lib.d.ts", lib, options.target!);

  return (code: string, tests: TypeTest[]): TypeReport => {
    // 검사 코드는 사용자의 코드 뒤에 붙여서, 하나씩 다른 파일로 검사한다
    const start = code.length + 1;
    const texts = new Map([["code.ts", `${code}\nexport {};`]]);
    tests.forEach((t, i) => texts.set(`test${i}.ts`, `${code}\n{\n${t.fails ? "// @ts-expect-error\n" : ""}${t.code}\n}\nexport {};`));
    const files = new Map([...texts].map(([name, text]) => [name, ts.createSourceFile(name, text, options.target!)]));
    const host: TS.CompilerHost = {
      getSourceFile: (name) => (name === "lib.d.ts" ? libFile : files.get(name)),
      getDefaultLibFileName: () => "lib.d.ts",
      writeFile: () => {},
      getCurrentDirectory: () => "",
      getCanonicalFileName: (name) => name,
      useCaseSensitiveFileNames: () => true,
      getNewLine: () => "\n",
      fileExists: (name) => files.has(name),
      readFile: (name) => texts.get(name),
    };
    const program = ts.createProgram(["lib.d.ts", ...files.keys()], options, host);
    const errorsOf = (name: string) => {
      const file = files.get(name)!;
      const syntax = program.getSyntacticDiagnostics(file);
      return syntax.length ? syntax : program.getSemanticDiagnostics(file);
    };
    // 자세한 설명은 안쪽으로 갈수록 어려워서 처음 두 줄만 쓴다
    const textOf = (d: TS.Diagnostic) => ts.flattenDiagnosticMessageText(d.messageText, "\n").split("\n").slice(0, 2).map((l) => l.trim()).join(" ");

    const errors = errorsOf("code.ts").map((d) => {
      const line = files.get("code.ts")!.getLineAndCharacterOfPosition(Math.min(d.start ?? 0, code.length)).line + 1;
      return `${line}번째 줄: ${textOf(d)}`;
    });
    if (errors.length) return { errors, failures: [], js: "" };

    const failures = tests.map((t, i) => {
      const bad = errorsOf(`test${i}.ts`).find((d) => (d.start ?? 0) >= start);
      if (!bad) return null;
      return t.fails ? "타입 오류가 나야 하는데 나지 않아요." : `타입 오류가 나요. ${textOf(bad)}`;
    });
    const js = ts.transpileModule(code, { compilerOptions: { target: options.target, module: ts.ModuleKind.CommonJS } }).outputText;
    return { errors, failures, js: `const exports = {};\n${js}` }; // export를 붙여 쓴 코드도 돌아가게 한다
  };
}
