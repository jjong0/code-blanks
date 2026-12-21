/**
 * 문제 데이터 검사: npm run check:content
 * - 빈칸 @@n@@ 이 0부터 순서대로 하나씩 있는지
 * - 빈칸 수와 정답 수가 같은지
 * - 정답이 블록 후보(bank)에 들어 있는지, 후보가 중복되지 않는지
 * - 한 문제 안에 같은 정답이 두 번 나오지 않는지 (블록 모드에서 고를 수 없게 됨)
 */
import { LEVELS, languages } from "../src/lib/lessons";

const problems: string[] = [];
let total = 0;

for (const [id, lang] of Object.entries(languages)) {
  if (lang.tiers.length !== LEVELS.length) problems.push(`${id}: 단계가 ${lang.tiers.length}개 (기대 ${LEVELS.length})`);
  lang.tiers.forEach((tier, t) => {
    tier.questions.forEach((qu, i) => {
      total++;
      const where = `${id} ${t + 1}단계 ${i + 1}번 (${qu.ask})`;
      const blanks = [...qu.code.matchAll(/@@(\d+)@@/g)].map((m) => Number(m[1]));
      if (blanks.join() !== blanks.map((_, k) => k).join()) problems.push(`${where}: 빈칸 순서가 0,1,2… 가 아님 → ${blanks}`);
      if (blanks.length !== qu.answers.length) problems.push(`${where}: 빈칸 ${blanks.length}개, 정답 ${qu.answers.length}개`);
      const firsts = qu.answers.map((a) => (Array.isArray(a) ? a[0] : a));
      for (const a of firsts) if (!qu.bank.includes(a)) problems.push(`${where}: 정답 "${a}"가 bank에 없음`);
      if (new Set(firsts).size !== firsts.length) problems.push(`${where}: 같은 정답이 두 번 나옴`);
      if (new Set(qu.bank).size !== qu.bank.length) problems.push(`${where}: bank에 중복 후보`);
      if (qu.bank.length < firsts.length + 2) problems.push(`${where}: 오답 후보가 2개 미만`);
    });
  });
}

if (problems.length) {
  console.error(problems.join("\n"));
  process.exit(1);
}
console.log(`문제 ${total}개 이상 없음`);
