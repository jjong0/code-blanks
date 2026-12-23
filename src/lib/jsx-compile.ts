import type TS from "typescript";

export type JsxReport = { errors: string[]; js: string };

/**
 * JSX 코드를 실행할 수 있는 JavaScript로 바꾼다. 브라우저의 워커와 check:content가 같이 쓴다.
 * 반복문과 함수가 시작할 때마다 __tick()을 불러서, 끝나지 않는 코드를 react-harness.ts가 멈출 수 있게 한다
 */
export function compileJsx(ts: typeof TS, code: string): JsxReport {
  const guard: TS.TransformerFactory<TS.SourceFile> = (context) => {
    const f = context.factory;
    const tick = () => f.createExpressionStatement(f.createCallExpression(f.createIdentifier("__tick"), undefined, []));
    const withTick = (body: TS.Statement) => f.createBlock([tick(), ...(ts.isBlock(body) ? body.statements : [body])], true);
    const visit = (node: TS.Node): TS.Node => {
      const n = ts.visitEachChild(node, visit, context);
      if (ts.isForStatement(n)) return f.updateForStatement(n, n.initializer, n.condition, n.incrementor, withTick(n.statement));
      if (ts.isForOfStatement(n)) return f.updateForOfStatement(n, n.awaitModifier, n.initializer, n.expression, withTick(n.statement));
      if (ts.isForInStatement(n)) return f.updateForInStatement(n, n.initializer, n.expression, withTick(n.statement));
      if (ts.isWhileStatement(n)) return f.updateWhileStatement(n, n.expression, withTick(n.statement));
      if (ts.isDoStatement(n)) return f.updateDoStatement(n, withTick(n.statement), n.expression);
      if (ts.isFunctionDeclaration(n) && n.body)
        return f.updateFunctionDeclaration(n, n.modifiers, n.asteriskToken, n.name, n.typeParameters, n.parameters, n.type, withTick(n.body));
      if (ts.isFunctionExpression(n)) return f.updateFunctionExpression(n, n.modifiers, n.asteriskToken, n.name, n.typeParameters, n.parameters, n.type, withTick(n.body));
      if (ts.isArrowFunction(n)) {
        const body = ts.isBlock(n.body) ? n.body : f.createReturnStatement(n.body);
        return f.updateArrowFunction(n, n.modifiers, n.typeParameters, n.parameters, n.type, n.equalsGreaterThanToken, withTick(body));
      }
      if (ts.isMethodDeclaration(n) && n.body)
        return f.updateMethodDeclaration(n, n.modifiers, n.asteriskToken, n.name, n.questionToken, n.typeParameters, n.parameters, n.type, withTick(n.body));
      if (ts.isGetAccessorDeclaration(n) && n.body) return f.updateGetAccessorDeclaration(n, n.modifiers, n.name, n.parameters, n.type, withTick(n.body));
      if (ts.isSetAccessorDeclaration(n) && n.body) return f.updateSetAccessorDeclaration(n, n.modifiers, n.name, n.parameters, withTick(n.body));
      return n;
    };
    return (file) => ts.visitNode(file, visit) as TS.SourceFile;
  };
  const { outputText, diagnostics = [] } = ts.transpileModule(code, {
    fileName: "App.jsx",
    reportDiagnostics: true,
    compilerOptions: { allowJs: true, jsx: ts.JsxEmit.ReactJSX, target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS },
    transformers: { before: [guard] },
  });
  const file = ts.createSourceFile("App.jsx", code, ts.ScriptTarget.ES2022);
  const errors = diagnostics.map((d) => {
    const line = file.getLineAndCharacterOfPosition(Math.min(d.start ?? 0, code.length)).line + 1;
    return `${line}번째 줄: ${ts.flattenDiagnosticMessageText(d.messageText, " ")}`;
  });
  return { errors: [...new Set(errors)].slice(0, 5), js: outputText };
}
