/**
 * 문제 데이터의 모양과 도우미 함수.
 * 언어별 문제는 src/lib/content/*.ts 에 있다.
 *
 * - code 안의 @@n@@ 이 n번째 빈칸 (앞에서부터 0, 1, 2 순서로)
 * - answers[n] 은 n번째 빈칸의 정답. 배열이면 그중 하나만 맞아도 정답
 * - bank 는 "블록 고르기" 모드에서 보여 줄 후보 (정답 + 오답)
 */
import { javaBugs } from "./content/bug/java";
import { javaBuilds } from "./content/build/java";
import { javaOutputs } from "./content/output/java";
import { javascriptBugs } from "./content/bug/javascript";
import { javascriptBuilds } from "./content/build/javascript";
import { javascriptOutputs } from "./content/output/javascript";
import { nextBugs } from "./content/bug/next";
import { nextBuilds } from "./content/build/next";
import { nextOutputs } from "./content/output/next";
import { pythonBugs } from "./content/bug/python";
import { pythonBuilds } from "./content/build/python";
import { pythonOutputs } from "./content/output/python";
import { reactBugs } from "./content/bug/react";
import { reactBuilds } from "./content/build/react";
import { reactOutputs } from "./content/output/react";
import { typescriptBugs } from "./content/bug/typescript";
import { typescriptBuilds } from "./content/build/typescript";
import { typescriptOutputs } from "./content/output/typescript";
import { reactMore } from "./content/more/react";
import { nextMore } from "./content/more/next";
import { javascriptMore } from "./content/more/javascript";
import { typescriptMore } from "./content/more/typescript";
import { javaMore } from "./content/more/java";
import { pythonMore } from "./content/more/python";
import { reactTasks } from "./content/task/react";
import { nextTasks } from "./content/task/next";
import { javascriptTasks } from "./content/task/javascript";
import { typescriptTasks } from "./content/task/typescript";
import { javaTasks } from "./content/task/java";
import { pythonTasks } from "./content/task/python";
import { javaRequests } from "./content/request/java";
import { nextRequests } from "./content/request/next";
import { pythonRequests, pythonSolos } from "./content/request/python";
import { reactRequests, reactSolos } from "./content/request/react";
import { typescriptRequests, typescriptSolos } from "./content/request/typescript";
import { javascriptRequests, javascriptSolos } from "./content/request/javascript";
import { java } from "./content/java";
import { javascript } from "./content/javascript";
import { next } from "./content/next";
import { python } from "./content/python";
import { react } from "./content/react";
import { typescript } from "./content/typescript";

export type { Answer, Bug, Build, ClientRequest, Language, Output, Pick, Question, Say, Task, Tier } from "./content/q";
import type { Answer, Bug, Build, ClientRequest, Language, LessonItem, Output, Pick, Question, RequestBlocks, Task, Tier } from "./content/q";

/** 레슨에 나오는 문제 하나: 빈칸 채우기, 출력 맞히기, 버그 찾기, 코드 만들기, 방법 고르기(실무 과제에만) */
export type Item = LessonItem | Pick;
export const isBuild = (item: Item): item is Build => "kind" in item && item.kind === "build";
export const isOutput = (item: Item): item is Output => "kind" in item && item.kind === "output";
export const isBug = (item: Item): item is Bug => "kind" in item && item.kind === "bug";
export const isPick = (item: Item): item is Pick => "kind" in item && item.kind === "pick";

/** 단계마다 출력 맞히기·버그 찾기·코드 만들기 문제를 붙인다 */
const withExtras = (lang: Language, outputs: Output[][], bugs: Bug[][], builds: Build[][]): Language => ({
  ...lang,
  tiers: lang.tiers.map((t, i) => ({ ...t, outputs: outputs[i] ?? [], bugs: bugs[i] ?? [], builds: builds[i] ?? [] })),
});

/** 유닛마다 두 번째 레슨을 붙인다 */
const withMore = (lang: Language, more: LessonItem[][][]): Language => ({
  ...lang,
  tiers: lang.tiers.map((t, i) => ({ ...t, more: more[i] })),
});

/** 단계 끝에 실무 과제를 붙인다 */
const withTasks = (lang: Language, tasks: (Task | undefined)[]): Language => ({
  ...lang,
  tiers: lang.tiers.map((t, i) => ({ ...t, task: tasks[i] })),
});

/** 단계 끝에 클라이언트 요청을 붙인다. 블록으로 푼 요청은 다음 단계에서 직접 쓴다. solos가 없으면(실행할 수 없는 언어) 블록 채우기만 있다 */
const withRequests = (lang: Language, requests: (ClientRequest | undefined)[], solos?: (ClientRequest | undefined)[]): Language => ({
  ...lang,
  tiers: lang.tiers.map((t, i) => ({ ...t, request: requests[i], writing: solos && requests[i - 1], solo: solos?.[i] })),
});

/** 단계 이름. 모든 언어가 같은 5단계를 쓴다 */
export const LEVELS = ["입문", "기초", "중급", "고급", "실전"] as const;

export const languages = {
  react: withRequests(withTasks(withMore(withExtras(react, reactOutputs, reactBugs, reactBuilds), reactMore), reactTasks), reactRequests, reactSolos),
  next: withRequests(withTasks(withMore(withExtras(next, nextOutputs, nextBugs, nextBuilds), nextMore), nextTasks), nextRequests),
  javascript: withRequests(withTasks(withMore(withExtras(javascript, javascriptOutputs, javascriptBugs, javascriptBuilds), javascriptMore), javascriptTasks), javascriptRequests, javascriptSolos),
  typescript: withRequests(withTasks(withMore(withExtras(typescript, typescriptOutputs, typescriptBugs, typescriptBuilds), typescriptMore), typescriptTasks), typescriptRequests, typescriptSolos),
  java: withRequests(withTasks(withMore(withExtras(java, javaOutputs, javaBugs, javaBuilds), javaMore), javaTasks), javaRequests),
  python: withRequests(withTasks(withMore(withExtras(python, pythonOutputs, pythonBugs, pythonBuilds), pythonMore), pythonTasks), pythonRequests, pythonSolos),
} satisfies Record<string, Language>;

export type LangId = keyof typeof languages;
export const langIds = Object.keys(languages) as LangId[];

export function getLanguage(id: string): Language | undefined {
  return Object.hasOwn(languages, id) ? (languages as Record<string, Language>)[id] : undefined;
}

/** tier는 1부터 센다. 서버 액션으로 "01" 같은 글자가 오면 엉뚱한 진도 키가 저장되므로 정수만 받는다 */
export function getTier(lang: string, tier: number): Tier | undefined {
  if (!Number.isInteger(tier)) return undefined;
  return getLanguage(lang)?.tiers[tier - 1];
}

/**
 * 단계마다 유닛이 4개, 유닛마다 레슨이 2개다. 레슨은 빈칸 5문제 + 출력 맞히기, 버그 찾기, 코드 만들기 하나씩.
 * - 레슨 1~4: 유닛 1~4의 첫 레슨 (단계의 questions를 5개씩 나누고 outputs, bugs, builds를 하나씩 붙인다)
 * - 레슨 5~8: 유닛 1~4의 두 번째 레슨 (more)
 * 레슨이 하나뿐이던 때의 진도가 그대로 첫 레슨 기록이 되도록 번호를 이렇게 붙였다. 바꾸면 진도가 틀어진다
 */
export const LESSON_SIZE = 5;
export const TIER_SIZE = 20;

export const unitCount = (tier: Tier) => tier.units.length;

/** 단계 안의 레슨 수 */
export const lessonCount = (tier: Tier) => unitCount(tier) + (tier.more?.length ?? 0);

/** 레슨 번호 → 몇 번째 유닛의 몇 번째 레슨인지 (둘 다 1부터) */
export const unitOf = (tier: Tier, lesson: number) => ({
  unit: ((lesson - 1) % unitCount(tier)) + 1,
  part: lesson > unitCount(tier) ? 2 : 1,
});

/** 단계 안의 전체 문제 수 (실무 과제는 빼고) */
export const tierSize = (tier: Tier) =>
  [tier.questions, tier.outputs, tier.bugs, tier.builds, ...(tier.more ?? [])].reduce((n, list) => n + (list?.length ?? 0), 0);

/** 실무 과제의 레슨 번호. 진도 키는 "react/1/0". 풀지 않아도 단계 완료에는 영향이 없다 */
export const TASK = 0;

/**
 * 클라이언트 요청의 레슨 번호. 진도 키는 블록 채우기가 "javascript/3/-1", 같은 요청 다시 쓰기가 "javascript/4/-2", 직접 쓰기 전용이 "javascript/4/-3".
 * 실무 과제처럼 단계 완료에는 영향이 없다
 */
export type RequestWay = "blocks" | "write" | "solo";
export const REQUEST: Record<RequestWay, number> = { blocks: -1, write: -2, solo: -3 };

const SLOT = { blocks: "request", write: "writing", solo: "solo" } as const;

export const requestAt = (lang: string, tier: number, way: RequestWay) =>
  getTier(lang, tier)?.[SLOT[way]];

/** 그 방식으로 풀 요구들. 직접 쓸 때는 블록이 없는 요구까지 나온다 */
export const requestStages = (r: ClientRequest, way: RequestWay) => (way === "blocks" ? r.stages.filter((s) => s.blocks) : r.stages);

/** 요구들의 검사 수. XP와 완료 기록에 문제 수처럼 쓴다 */
export const requestSize = (stages: ClientRequest["stages"]) => stages.reduce((n, s) => n + s.tests.length, 0);

/** 기록할 수 있는 문제 수. 없는 레슨이면 undefined */
export const lessonSize = (lang: string, tier: number, lesson: number) => {
  const way = (Object.keys(REQUEST) as RequestWay[]).find((w) => REQUEST[w] === lesson);
  if (!way) return getLesson(lang, tier, lesson)?.length;
  const request = requestAt(lang, tier, way);
  return request && requestSize(requestStages(request, way));
};

/** lesson은 1부터 센다. 0(TASK)은 실무 과제 */
export function getLesson(lang: string, tier: number, lesson: number): Item[] | undefined {
  const t = getTier(lang, tier);
  if (lesson === TASK) return t?.task?.steps.map((s) => s.item);
  if (!t || !Number.isInteger(lesson) || lesson < 1 || lesson > lessonCount(t)) return undefined;
  if (lesson > unitCount(t)) return t.more?.[lesson - unitCount(t) - 1];
  const extras = [t.outputs?.[lesson - 1], t.bugs?.[lesson - 1], t.builds?.[lesson - 1]].filter(
    (x): x is Output | Bug | Build => !!x,
  );
  return [...t.questions.slice((lesson - 1) * LESSON_SIZE, lesson * LESSON_SIZE), ...extras];
}

/** 코드 만들기: 블록 글자 (앞의 공백·줄바꿈을 뺀 것) */
export const blockLabel = (token: string) => token.trim();

/** 코드 비교용: 공백을 모두 무시한다 */
const squash = (code: string) => code.replace(/\s+/g, "");

/** 코드 만들기: 고른 블록들(원래 글자 그대로)로 만든 코드가 정답인지 */
export function buildCorrect(item: Build, picked: string[]): boolean {
  const mine = squash(picked.join(""));
  return [item.tokens.join(""), ...item.alts].some((c) => squash(c) === mine);
}

/** 진도 기록의 키: "python/3/2" (언어/단계/레슨) → 그 레슨에서 맞힌 최고 문제 수 */
export const lessonKey = (lang: string, tier: number, lesson: number) => `${lang}/${tier}/${lesson}`;

/**
 * 진도 기록 정리.
 * - 아주 예전 형식("python": 4)과 단계 형식("python/2": 6)은 그 단계 1번 레슨 기록으로 옮긴다
 * - 없는 언어·단계·레슨, 범위를 벗어난 숫자는 버린다
 */
export function normalizeDone(done: unknown): Record<string, number> {
  const out: Record<string, number> = {};
  if (!done || typeof done !== "object") return out;
  for (const [rawKey, v] of Object.entries(done)) {
    if (!Number.isInteger(v)) continue;
    const [lang, t = "1", l = "1"] = rawKey.split("/");
    const size = lessonSize(lang, Number(t), Number(l));
    if (!size) continue;
    const key = lessonKey(lang, Number(t), Number(l));
    out[key] = Math.max(out[key] ?? 0, Math.min(Math.max(0, v as number), size));
  }
  return out;
}

/**
 * 레슨을 끝냈는지. 기록은 모든 문제를 맞혀 레슨을 끝냈을 때만 남으므로, 빈칸 문제 수(5) 이상이면 끝낸 것으로 본다.
 * 레슨 길이로 비교하면 새 문제 유형을 넣어 레슨이 길어질 때마다 끝낸 레슨이 다시 미완료가 된다
 */
export const lessonDone = (done: Record<string, number>, lang: string, tier: number, lesson: number) =>
  (done[lessonKey(lang, tier, lesson)] ?? 0) >= LESSON_SIZE;

/** 단계 안에서 끝낸 유닛 수. 첫 레슨을 끝내면 끝낸 유닛으로 본다 */
export function unitsDone(done: Record<string, number>, lang: string, tier: number) {
  const t = getTier(lang, tier);
  let n = 0;
  if (t) for (let u = 1; u <= unitCount(t); u++) if (lessonDone(done, lang, tier, u)) n++;
  return n;
}

/**
 * 단계를 끝냈는지: 모든 유닛의 첫 레슨 완료.
 * 두 번째 레슨은 조건에 넣지 않는다 (레슨을 늘리기 전에 끝낸 단계가 다시 잠기지 않게)
 */
export const tierDone = (done: Record<string, number>, lang: string, tier: number) => {
  const t = getTier(lang, tier);
  return !!t && unitsDone(done, lang, tier) >= unitCount(t);
};

/** 1단계는 항상 열려 있고, 이전 단계를 끝내면 다음 단계가 열린다 */
export const tierOpen = (done: Record<string, number>, lang: string, tier: number) =>
  tier <= 1 || tierDone(done, lang, tier - 1);

/** 첫 레슨은 앞 유닛의 첫 레슨을 끝내면, 두 번째 레슨은 그 유닛의 첫 레슨을 끝내면 열린다 */
export function lessonOpen(done: Record<string, number>, lang: string, tier: number, lesson: number) {
  const t = getTier(lang, tier);
  if (!t || !tierOpen(done, lang, tier)) return false;
  const { unit, part } = unitOf(t, lesson);
  if (part === 2) return lessonDone(done, lang, tier, unit);
  return unit === 1 || lessonDone(done, lang, tier, unit - 1);
}

/**
 * 지금 풀 차례인 레슨: 마지막으로 연 유닛에 레슨이 남았으면 거기, 아니면 그다음 유닛,
 * 끝까지 갔으면 레슨이 남은 첫 유닛. 모두 끝냈으면 null
 */
export function currentLesson(done: Record<string, number>, lang: string) {
  const steps = (getLanguage(lang)?.tiers ?? []).flatMap((t, i) =>
    t.units.map((_, u) => {
      const tier = i + 1;
      const unit = u + 1;
      const first = lessonDone(done, lang, tier, unit);
      const second = lessonDone(done, lang, tier, unit + unitCount(t));
      return { tier, unit, lesson: first ? unit + unitCount(t) : unit, first, second };
    }),
  );
  const last = steps[steps.findLastIndex((s) => s.first)];
  if (last && !last.second) return last;
  return steps.find((s) => !s.first) ?? steps.find((s) => !s.second) ?? null;
}

/** 이어 풀 곳: 같은 유닛 두 번째 레슨 → 다음 유닛 → 다음 단계 첫 유닛 → 없음 */
export function nextLesson(lang: string, tier: number, lesson: number): { tier: number; lesson: number } | null {
  const t = getTier(lang, tier);
  if (!t) return null;
  const { unit, part } = unitOf(t, lesson);
  if (part === 1 && lesson + unitCount(t) <= lessonCount(t)) return { tier, lesson: lesson + unitCount(t) };
  if (unit < unitCount(t)) return { tier, lesson: unit + 1 };
  if (getTier(lang, tier + 1)) return { tier: tier + 1, lesson: 1 };
  return null;
}

/** n번째 빈칸에 v를 넣었을 때 맞는지 */
export function isCorrect(question: Question, blank: number, v: string | null | undefined): boolean {
  const a = question.answers[blank];
  return (Array.isArray(a) ? a : [a]).some((s) => s === String(v ?? "").trim());
}

/** 대표 정답 (오답 안내용) */
export const firstAnswer = (a: Answer) => (Array.isArray(a) ? a[0] : a);

/** 빈칸 너비 계산용 */
export const answerWidth = (a: Answer) => Math.max(...[a].flat().map((s) => s.length));

/** 레슨 XP: 맞힌 문제 × 10, 한 번도 안 틀리면 +20 */
export const lessonXp = (right: number, miss: number) => right * 10 + (miss === 0 ? 20 : 0);

export type Mode = "mix" | "tiles" | "type";
export const modes: { id: Mode; label: string }[] = [
  { id: "mix", label: "섞어서" },
  { id: "tiles", label: "블록 고르기" },
  { id: "type", label: "직접 입력" },
];
export const modeOf = (mode: Mode, index: number): "tiles" | "type" =>
  mode === "mix" ? (index % 2 ? "type" : "tiles") : mode;

/** 문자열로 정해지는 난수 (서버와 브라우저에서 같은 순서가 나오도록) */
function seeded(text: string) {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 16777619);
  return () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    return ((h ^= h >>> 16) >>> 0) / 4294967296;
  };
}

/** 글자를 씨앗으로 섞은 새 배열 */
export function shuffled<T>(list: T[], seed: string): T[] {
  const all = [...list];
  const rand = seeded(seed);
  for (let i = all.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [all[i], all[j]] = [all[j], all[i]];
  }
  return all;
}

/** 출력 맞히기: 보기 (정답 + 오답을 섞은 것) */
export const outputChoices = (item: Output) => shuffled([item.answer, ...item.wrong], item.code);

/** 방법 고르기: 섞은 보기 (정답은 item.options[0]) */
export const pickOptions = (item: Pick) => shuffled(item.options, item.ask);

/** 클라이언트 요청: 섞은 블록 */
export const requestBank = (b: RequestBlocks) => shuffled([...b.answers, ...b.extra], b.code);

/** 클라이언트 요청: 뼈대 코드의 빈칸에 블록을 넣은 코드. 빈 곳이 있으면 null */
export function fillBlocks(b: RequestBlocks, blocks: (string | null | undefined)[]): string | null {
  if (b.answers.some((_, i) => blocks[i] == null)) return null;
  return b.code.replace(/@@(\d+)@@/g, (_, n) => blocks[Number(n)]!);
}

/** 코드 만들기: 화면에 깔아 둘 블록 (정답 블록 + 오답 블록을 섞은 것). 원래 글자 그대로 */
export function buildPool(item: Build): string[] {
  const pool = shuffled([...item.tokens, ...item.extra], item.ask);
  // 우연히 정답 순서 그대로 놓이면 한 칸 돌린다
  if (pool.slice(0, item.tokens.length).every((t, i) => t === item.tokens[i])) pool.push(pool.shift()!);
  return pool;
}
