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
import { reactTasks } from "./content/task/react";
import { nextTasks } from "./content/task/next";
import { javascriptTasks } from "./content/task/javascript";
import { typescriptTasks } from "./content/task/typescript";
import { javaTasks } from "./content/task/java";
import { pythonTasks } from "./content/task/python";
import { java } from "./content/java";
import { javascript } from "./content/javascript";
import { next } from "./content/next";
import { python } from "./content/python";
import { react } from "./content/react";
import { typescript } from "./content/typescript";

export type { Answer, Bug, Build, Language, Output, Pick, Question, Say, Task, Tier } from "./content/q";
import type { Answer, Bug, Build, Language, Output, Pick, Question, Task, Tier } from "./content/q";

/** 레슨에 나오는 문제 하나: 빈칸 채우기, 출력 맞히기, 버그 찾기, 코드 만들기, 방법 고르기(실무 과제에만) */
export type Item = Question | Output | Bug | Build | Pick;
export const isBuild = (item: Item): item is Build => "kind" in item && item.kind === "build";
export const isOutput = (item: Item): item is Output => "kind" in item && item.kind === "output";
export const isBug = (item: Item): item is Bug => "kind" in item && item.kind === "bug";
export const isPick = (item: Item): item is Pick => "kind" in item && item.kind === "pick";

/** 단계마다 출력 맞히기·버그 찾기·코드 만들기 문제를 붙인다 */
const withExtras = (lang: Language, outputs: Output[][], bugs: Bug[][], builds: Build[][]): Language => ({
  ...lang,
  tiers: lang.tiers.map((t, i) => ({ ...t, outputs: outputs[i] ?? [], bugs: bugs[i] ?? [], builds: builds[i] ?? [] })),
});

/** 단계 끝에 실무 과제를 붙인다 */
const withTasks = (lang: Language, tasks: (Task | undefined)[]): Language => ({
  ...lang,
  tiers: lang.tiers.map((t, i) => ({ ...t, task: tasks[i] })),
});

/** 단계 이름. 모든 언어가 같은 5단계를 쓴다 */
export const LEVELS = ["입문", "기초", "중급", "고급", "실전"] as const;

export const languages = {
  react: withTasks(withExtras(react, reactOutputs, reactBugs, reactBuilds), reactTasks),
  next: withTasks(withExtras(next, nextOutputs, nextBugs, nextBuilds), nextTasks),
  javascript: withTasks(withExtras(javascript, javascriptOutputs, javascriptBugs, javascriptBuilds), javascriptTasks),
  typescript: withTasks(withExtras(typescript, typescriptOutputs, typescriptBugs, typescriptBuilds), typescriptTasks),
  java: withTasks(withExtras(java, javaOutputs, javaBugs, javaBuilds), javaTasks),
  python: withTasks(withExtras(python, pythonOutputs, pythonBugs, pythonBuilds), pythonTasks),
} satisfies Record<string, Language>;

export type LangId = keyof typeof languages;
export const langIds = Object.keys(languages) as LangId[];

export function getLanguage(id: string): Language | undefined {
  return Object.hasOwn(languages, id) ? (languages as Record<string, Language>)[id] : undefined;
}

/** tier는 1부터 센다 */
export function getTier(lang: string, tier: number): Tier | undefined {
  return getLanguage(lang)?.tiers[tier - 1];
}

/**
 * 단계의 빈칸 문제(20개)를 5개씩 4개 레슨으로 나누고,
 * 레슨마다 끝에 출력 맞히기, 버그 찾기, 코드 만들기 문제를 하나씩 붙인다 (있으면)
 */
export const LESSON_SIZE = 5;
export const TIER_SIZE = 20;

/** 단계 안의 레슨 수 */
export const lessonCount = (tier: Tier) => Math.ceil(tier.questions.length / LESSON_SIZE);

/** 단계 안의 전체 문제 수 (빈칸 + 출력 맞히기 + 버그 찾기 + 코드 만들기) */
export const tierSize = (tier: Tier) =>
  tier.questions.length + (tier.outputs?.length ?? 0) + (tier.bugs?.length ?? 0) + (tier.builds?.length ?? 0);

/** 실무 과제의 레슨 번호. 진도 키는 "react/1/0". 풀지 않아도 단계 완료에는 영향이 없다 */
export const TASK = 0;

/** lesson은 1부터 센다. 0(TASK)은 실무 과제 */
export function getLesson(lang: string, tier: number, lesson: number): Item[] | undefined {
  const t = getTier(lang, tier);
  if (lesson === TASK) return t?.task?.steps.map((s) => s.item);
  if (!t || !Number.isInteger(lesson) || lesson < 1 || lesson > lessonCount(t)) return undefined;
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
    const questions = getLesson(lang, Number(t), Number(l));
    if (!questions) continue;
    const key = lessonKey(lang, Number(t), Number(l));
    out[key] = Math.max(out[key] ?? 0, Math.min(Math.max(0, v as number), questions.length));
  }
  return out;
}

/**
 * 레슨을 끝냈는지. 기록은 모든 문제를 맞혀 레슨을 끝냈을 때만 남으므로, 빈칸 문제 수(5) 이상이면 끝낸 것으로 본다.
 * 레슨 길이로 비교하면 새 문제 유형을 넣어 레슨이 길어질 때마다 끝낸 레슨이 다시 미완료가 된다
 */
export const lessonDone = (done: Record<string, number>, lang: string, tier: number, lesson: number) =>
  (done[lessonKey(lang, tier, lesson)] ?? 0) >= LESSON_SIZE;

/** 단계 안에서 끝낸 레슨 수 */
export function lessonsDone(done: Record<string, number>, lang: string, tier: number) {
  const t = getTier(lang, tier);
  let n = 0;
  if (t) for (let l = 1; l <= lessonCount(t); l++) if (lessonDone(done, lang, tier, l)) n++;
  return n;
}

/** 단계를 다 풀었는지 (모든 레슨 완료) */
export const tierDone = (done: Record<string, number>, lang: string, tier: number) => {
  const t = getTier(lang, tier);
  return !!t && lessonsDone(done, lang, tier) >= lessonCount(t);
};

/** 1단계는 항상 열려 있고, 이전 단계를 끝내면 다음 단계가 열린다 */
export const tierOpen = (done: Record<string, number>, lang: string, tier: number) =>
  tier <= 1 || tierDone(done, lang, tier - 1);

/** 단계가 열려 있으면 그 안의 1번 레슨은 열려 있고, 앞 레슨을 끝내면 다음 레슨이 열린다 */
export const lessonOpen = (done: Record<string, number>, lang: string, tier: number, lesson: number) =>
  tierOpen(done, lang, tier) && (lesson <= 1 || lessonDone(done, lang, tier, lesson - 1));

/** 레슨 다음에 이어 풀 곳: 같은 단계 다음 레슨 → 다음 단계 1번 레슨 → 없음 */
export function nextLesson(lang: string, tier: number, lesson: number): { tier: number; lesson: number } | null {
  const t = getTier(lang, tier);
  if (t && lesson < lessonCount(t)) return { tier, lesson: lesson + 1 };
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
function shuffled<T>(list: T[], seed: string): T[] {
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

/** 코드 만들기: 화면에 깔아 둘 블록 (정답 블록 + 오답 블록을 섞은 것). 원래 글자 그대로 */
export function buildPool(item: Build): string[] {
  const pool = shuffled([...item.tokens, ...item.extra], item.ask);
  // 우연히 정답 순서 그대로 놓이면 한 칸 돌린다
  if (pool.slice(0, item.tokens.length).every((t, i) => t === item.tokens[i])) pool.push(pool.shift()!);
  return pool;
}
