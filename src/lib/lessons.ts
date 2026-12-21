/**
 * 문제 데이터의 모양과 도우미 함수.
 * 언어별 문제는 src/lib/content/*.ts 에 있다.
 *
 * - code 안의 @@n@@ 이 n번째 빈칸 (앞에서부터 0, 1, 2 순서로)
 * - answers[n] 은 n번째 빈칸의 정답. 배열이면 그중 하나만 맞아도 정답
 * - bank 는 "블록 고르기" 모드에서 보여 줄 후보 (정답 + 오답)
 */
import { java } from "./content/java";
import { javascript } from "./content/javascript";
import { next } from "./content/next";
import { python } from "./content/python";
import { react } from "./content/react";
import { typescript } from "./content/typescript";

export type { Answer, Language, Question, Tier } from "./content/q";
import type { Answer, Language, Question, Tier } from "./content/q";

/** 단계 이름. 모든 언어가 같은 5단계를 쓴다 */
export const LEVELS = ["입문", "기초", "중급", "고급", "실전"] as const;

export const languages = { react, next, javascript, typescript, java, python } satisfies Record<string, Language>;

export type LangId = keyof typeof languages;
export const langIds = Object.keys(languages) as LangId[];

export function getLanguage(id: string): Language | undefined {
  return Object.hasOwn(languages, id) ? (languages as Record<string, Language>)[id] : undefined;
}

/** tier는 1부터 센다 */
export function getTier(lang: string, tier: number): Tier | undefined {
  return getLanguage(lang)?.tiers[tier - 1];
}

/** 레슨 하나에 들어가는 문제 수. 단계(20문제)를 5문제씩 4개 레슨으로 나눈다 */
export const LESSON_SIZE = 5;
export const TIER_SIZE = 20;

/** 단계 안의 레슨 수 */
export const lessonCount = (tier: Tier) => Math.ceil(tier.questions.length / LESSON_SIZE);

/** lesson은 1부터 센다 */
export function getLesson(lang: string, tier: number, lesson: number): Question[] | undefined {
  const t = getTier(lang, tier);
  if (!t || !Number.isInteger(lesson) || lesson < 1 || lesson > lessonCount(t)) return undefined;
  return t.questions.slice((lesson - 1) * LESSON_SIZE, lesson * LESSON_SIZE);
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

/** 레슨을 다 맞혔는지 */
export const lessonDone = (done: Record<string, number>, lang: string, tier: number, lesson: number) =>
  (done[lessonKey(lang, tier, lesson)] ?? 0) >= (getLesson(lang, tier, lesson)?.length ?? Infinity);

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
