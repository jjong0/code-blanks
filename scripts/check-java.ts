// Java 클라이언트 요청의 코드를 실제로 컴파일하고 돌려 본다 (JDK 17 이상이 있어야 한다): npm run check:java
// 정답 블록은 want와 같은 값이 나오고, 오답 블록과 자리를 바꾼 블록은 화면에서 틀렸다고 할 검사가 정말 틀려야 한다
import { spawnSync } from "node:child_process";
import { fillBlocks, languages } from "../src/lib/lessons";

const problems: string[] = [];
const jobs: { input: string; judge: (values: string[] | null, error: string) => void }[] = [];

for (const [t, { request }] of (languages.java.tiers as { request?: import("../src/lib/lessons").ClientRequest }[]).entries())
  request?.stages.forEach(({ blocks, tests }, s) => {
    const where = `${t + 1}단계 ${request.title} ${s + 1}번`;
    const { answers, notes = {} } = blocks!;
    const bodies = tests.map((x) => (x.args[0] as string) ?? `return ${x.given};`);
    const add = (picked: string[], judge: (typeof jobs)[number]["judge"]) =>
      jobs.push({ input: [request.file!.replace(".java", ""), fillBlocks(blocks!, picked)!, ...bodies].join("\u0002"), judge });

    add(answers, (values, error) => {
      if (!values) return void problems.push(`${where}: 정답이 컴파일되지 않음 (${error})`);
      tests.forEach((x, i) => values[i] !== x.want && problems.push(`${where} "${x.name}": 기대 ${x.want}, 실제 ${values[i]}`));
    });
    for (const [text, [blanks, why]] of Object.entries(notes))
      for (const n of [blanks].flat())
        add(answers.map((a, i) => (i === n ? text : a)), (values, error) => {
          const at = `${where} 빈칸 ${n + 1}의 "${text}"`;
          if (!values !== why.includes("컴파일되지 않아요")) problems.push(`${at}: 설명과 컴파일 결과가 다름 (${error || "컴파일됨"})`);
          tests.forEach((x, i) => values && x.blanks!.includes(n) && values[i] === x.want && problems.push(`${at}: "${x.name}"은 맞는데 틀렸다고 나옴`));
        });
    // 두 정답의 자리를 바꾼 코드
    for (const i of answers.keys())
      for (let j = i + 1; j < answers.length; j++)
        add(answers.map((a, k) => (k === i ? answers[j] : k === j ? answers[i] : a)), (values) => {
          if (values && tests.every((x, k) => values[k] === x.want)) problems.push(`${where}: 빈칸 ${i + 1}, ${j + 1}을 바꿔 넣어도 맞음`);
        });
  });

const run = spawnSync("java", ["-Dfile.encoding=UTF-8", "scripts/CheckJava.java"], { input: jobs.map((j) => j.input).join("\u0001"), encoding: "utf8" });
if (run.error || run.status) {
  console.error(run.error?.message ?? run.stderr);
  process.exit(1);
}
const lines = run.stdout.trim().split(/\r?\n/);
if (lines.length !== jobs.length) problems.push(`코드 ${jobs.length}개 중 ${lines.length}개만 돌아감`);
lines.forEach((line, i) => {
  const [kind, ...rest] = line.split(" ");
  const values = rest.map((v) => Buffer.from(v, "base64").toString("utf8").slice(0, -1));
  jobs[i].judge(kind === "R" ? values : null, kind === "R" ? "" : values[0]);
});
console.log(problems.length ? problems.join("\n") : `Java 코드 ${jobs.length}개 이상 없음`);
process.exit(problems.length ? 1 : 0);
