/** 문제 오류 신고. 서버 액션과 화면이 같이 쓴다 */
import { getLanguage, getLesson, getTier, lessonKey, REQUEST, requestAt, requestStages, TASK, unitOf, type RequestWay } from "./lessons";

export const REASONS = [
  ["answer", "정답이 틀렸어요"],
  ["also", "다른 답도 맞아요"],
  ["why", "설명이 틀리거나 이해하기 어려워요"],
  ["screen", "화면이 이상하게 보여요"],
  ["etc", "그 밖의 문제"],
] as const;

export type Reason = (typeof REASONS)[number][0];

export const isReason = (v: unknown): v is Reason => REASONS.some(([id]) => id === v);
export const reasonLabel = (id: string) => REASONS.find(([r]) => r === id)?.[1] ?? id;

export const NOTE_MAX = 500;
export const GIVEN_MAX = 4000; // 직접 쓴 코드까지 담는다

export type Report = { id: string; key: string; where: string; ask: string; href: string; reason: string; note: string; given: string; at: string };

/** 신고한 문제가 무엇인지. 키는 "언어/단계/레슨/문제 번호(0부터)"이고, 요청은 문제 번호 자리에 요구 번호가 온다. 없는 문제면 undefined */
export function reportTarget(key: string): { where: string; ask: string; href: string } | undefined {
  const [lang, t, l, i] = key.split("/");
  const [tier, lesson, index] = [t, l, i].map(Number);
  const language = getLanguage(lang);
  const at = getTier(lang, tier);
  if (!language || !at || !Number.isInteger(index) || index < 0 || key !== `${lessonKey(lang, tier, lesson)}/${index}`) return undefined;
  const base = `/learn/${lang}/${tier}`;
  const level = `${language.name} ${tier}단계`;

  const way = (Object.keys(REQUEST) as RequestWay[]).find((w) => REQUEST[w] === lesson);
  if (way) {
    const request = requestAt(lang, tier, way);
    const stage = request && requestStages(request, way)[index];
    if (!stage) return undefined;
    return { where: `${level}, 클라이언트 요청`, ask: `${request.title} (요구 ${index + 1})`, href: `${base}/${{ blocks: "request", write: "write", solo: "solo" }[way]}` };
  }

  const item = getLesson(lang, tier, lesson)?.[index];
  if (!item) return undefined;
  if (lesson === TASK) return { where: `${level}, 실무 과제 ${index + 1}번`, ask: item.ask, href: `${base}/task` };
  const { unit, part } = unitOf(at, lesson);
  return { where: `${level}, ${at.units[unit - 1][0]} 레슨 ${part}의 ${index + 1}번`, ask: item.ask, href: `${base}/${lesson}` };
}
