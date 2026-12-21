/**
 * 문제 데이터 검사: npm run check:content
 * - 빈칸 @@n@@ 이 0부터 순서대로 하나씩 있는지
 * - 빈칸 수와 정답 수가 같은지
 * - 정답이 블록 후보(bank)에 들어 있는지, 후보가 중복되지 않는지
 * - 한 문제 안에 같은 정답이 두 번 나오지 않는지 (블록 모드에서 고를 수 없게 됨)
 * - 단계마다 문제가 TIER_SIZE(20)개인지, 같은 언어에 같은 문제 제목이 두 번 나오지 않는지
 * - 코드 만들기: 단계마다 레슨 수만큼 있는지, 블록이 3개 이상·오답 블록이 2개 이상인지,
 *   오답 블록이 정답 블록과 글자가 겹치지 않는지, 빈 블록이 없는지
 * - 출력 맞히기: 단계마다 레슨 수만큼 있는지, 오답 보기가 2~3개이고 정답·서로와 겹치지 않는지
 */
import { blockLabel, LEVELS, languages, lessonCount, TIER_SIZE } from "../src/lib/lessons";

const problems: string[] = [];
let total = 0;

for (const [id, lang] of Object.entries(languages)) {
  if (lang.tiers.length !== LEVELS.length) problems.push(`${id}: 단계가 ${lang.tiers.length}개 (기대 ${LEVELS.length})`);
  const asks = new Set<string>();
  lang.tiers.forEach((tier, t) => {
    if (tier.questions.length !== TIER_SIZE) problems.push(`${id} ${t + 1}단계: 문제 ${tier.questions.length}개 (기대 ${TIER_SIZE})`);
    const outputs = tier.outputs ?? [];
    if (outputs.length !== lessonCount(tier)) problems.push(`${id} ${t + 1}단계: 출력 맞히기 ${outputs.length}개 (기대 ${lessonCount(tier)})`);
    outputs.forEach((ou, i) => {
      total++;
      const where = `${id} ${t + 1}단계 출력 맞히기 ${i + 1}번 (${ou.ask})`;
      if (asks.has(ou.ask)) problems.push(`${where}: 같은 문제 제목이 이미 있음`);
      asks.add(ou.ask);
      if (!ou.code.trim() || !ou.answer.trim()) problems.push(`${where}: 코드나 정답이 비어 있음`);
      if (ou.wrong.length < 2 || ou.wrong.length > 3) problems.push(`${where}: 오답 보기 ${ou.wrong.length}개 (2~3개)`);
      const all = [ou.answer, ...ou.wrong];
      if (new Set(all).size !== all.length) problems.push(`${where}: 보기가 겹침`);
    });
    const builds = tier.builds ?? [];
    if (builds.length !== lessonCount(tier)) problems.push(`${id} ${t + 1}단계: 코드 만들기 ${builds.length}개 (기대 ${lessonCount(tier)})`);
    builds.forEach((bu, i) => {
      total++;
      const where = `${id} ${t + 1}단계 코드 만들기 ${i + 1}번 (${bu.ask})`;
      if (asks.has(bu.ask)) problems.push(`${where}: 같은 문제 제목이 이미 있음`);
      asks.add(bu.ask);
      const labels = bu.tokens.map(blockLabel);
      if (labels.length < 3) problems.push(`${where}: 블록이 3개 미만`);
      if (labels.some((l) => !l) || bu.extra.some((e) => !blockLabel(e))) problems.push(`${where}: 빈 블록이 있음`);
      if (bu.extra.length < 2) problems.push(`${where}: 오답 블록이 2개 미만`);
      for (const e of bu.extra) if (labels.includes(blockLabel(e))) problems.push(`${where}: 오답 블록 "${e}"가 정답 블록과 같음`);
      if (new Set(bu.extra).size !== bu.extra.length) problems.push(`${where}: 오답 블록 중복`);
    });
    tier.questions.forEach((qu, i) => {
      total++;
      const where = `${id} ${t + 1}단계 ${i + 1}번 (${qu.ask})`;
      if (asks.has(qu.ask)) problems.push(`${where}: 같은 문제 제목이 이미 있음`);
      asks.add(qu.ask);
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
