/**
 * 복습 규칙. 서버 액션과 화면이 같이 쓴다.
 *
 * - 틀리거나 건너뛴 문제는 카드가 된다. 다음 날, 맞히면 3일 뒤, 또 맞히면 7일 뒤에 다시 나오고, 세 번 이어서 맞히면 빠진다
 * - 아직 다시 맞히지 못한 카드(이어서 맞힌 횟수 0)가 "틀린 문제"다. 날짜와 상관없이 언제든 풀 수 있다
 * - "오늘의 복습"은 날짜가 된 카드로 채우고, 모자라면 오래 안 본 레슨의 문제를 넣는다
 *
 * 날짜는 한국 시간으로 센 날 번호다. 서버와 브라우저, 다른 기기에서 모두 같은 날이 되게 하려는 것이다
 */
import { getLanguage, getLesson, getTier, lessonDone, lessonKey, shuffled, unitOf, type Item } from "./lessons";

export type Card = [streak: number, due: number]; // 이어서 맞힌 횟수, 다시 나올 날
export type Review = {
  cards: Record<string, Card>; // "python/2/3/4" (언어/단계/레슨/문제 번호, 문제 번호는 0부터)
  seen: Record<string, number>; // 레슨을 마지막으로 풀거나 복습한 날
  day: number; // 오늘의 복습을 마지막으로 끝낸 날
};

export const NO_REVIEW: Review = { cards: {}, seen: {}, day: 0 };

/** 한 번에 푸는 문제 수 */
export const REVIEW_SIZE = 10;

/** 이어서 맞힌 횟수마다 며칠 뒤에 다시 나오는지 */
const GAPS = [1, 3, 7];

export const today = () => Math.floor((Date.now() + 9 * 3600_000) / 86400_000);

export const itemKey = (lang: string, tier: number, lesson: number, index: number) => `${lessonKey(lang, tier, lesson)}/${index}`;

export type ReviewItem = { key: string; lesson: string; item: Item; file: string; topic: string };

/** 키가 가리키는 문제. 실무 과제는 앞뒤 이야기가 있어야 풀 수 있어서 복습에 넣지 않는다 */
export function reviewItem(key: string): ReviewItem | undefined {
  const [lang, t, l, i] = key.split("/");
  const [tier, lesson, index] = [t, l, i].map(Number);
  const language = getLanguage(lang);
  const at = getTier(lang, tier);
  if (!language || !at || !(lesson >= 1) || key !== itemKey(lang, tier, lesson, index)) return undefined;
  const item = getLesson(lang, tier, lesson)?.[index];
  return item && { key, lesson: lessonKey(lang, tier, lesson), item, file: language.file, topic: `${language.name} · ${at.units[unitOf(at, lesson).unit - 1][0]}` };
}

/** 저장된 값 정리: 없는 문제와 레슨, 말이 안 되는 날짜는 버린다 */
export function normalizeReview(raw: unknown, day: number): Review {
  const r = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;
  const entries = (v: unknown) => (v && typeof v === "object" ? Object.entries(v) : []);
  const whole = (v: unknown, max: number): v is number => Number.isInteger(v) && (v as number) >= 0 && (v as number) <= max;
  return {
    cards: Object.fromEntries(
      entries(r.cards).filter(
        ([key, c]) => Array.isArray(c) && c.length === 2 && whole(c[0], GAPS.length - 1) && whole(c[1], day + GAPS[GAPS.length - 1]) && reviewItem(key),
      ),
    ),
    seen: Object.fromEntries(entries(r.seen).filter(([key, d]) => whole(d, day) && reviewItem(`${key}/0`))),
    day: whole(r.day, day) ? r.day : 0,
  };
}

/** 문제를 처음 풀었을 때의 결과를 반영한다. 바뀔 것이 없으면 받은 것을 그대로 돌려준다 */
export function answer(r: Review, key: string, ok: boolean, day: number): Review {
  const card = r.cards[key];
  if (!ok) return { ...r, cards: { ...r.cards, [key]: [0, day + GAPS[0]] } };
  // 날짜가 안 된 카드를 레슨에서 미리 맞혀도 간격은 건너뛰지 않는다
  if (!card || (card[0] > 0 && card[1] > day)) return r;
  const cards = { ...r.cards };
  const streak = card[0] + 1;
  if (streak < GAPS.length) cards[key] = [streak, day + GAPS[streak]];
  else delete cards[key];
  return { ...r, cards };
}

/** 오늘 본 레슨으로 적는다 */
export const markSeen = (r: Review, lessons: string[], day: number): Review => ({
  ...r,
  seen: { ...r.seen, ...Object.fromEntries(lessons.map((l) => [l, day])) },
});

const byDue = (cards: [string, Card][]) => cards.sort((a, b) => a[1][1] - b[1][1]).map(([key]) => key);

/** 틀린 문제: 아직 다시 맞히지 못한 것. 오래된 것부터 */
export const missedKeys = (r: Review) => byDue(Object.entries(r.cards).filter(([, c]) => c[0] === 0));

/** 오늘의 복습에 나올 문제. 오늘 끝냈으면 비어 있다 */
export function dailyKeys(r: Review, done: Record<string, number>, day: number): { due: string[]; learned: string[] } {
  if (r.day >= day) return { due: [], learned: [] };
  const due = byDue(Object.entries(r.cards).filter(([, c]) => c[1] <= day)).slice(0, REVIEW_SIZE);

  // 오늘 푼 레슨은 빼고, 오래 안 본 레슨부터 한 문제씩 돌아가며 고른다. 같은 날에는 늘 같은 문제가 나온다
  const lessons = Object.keys(done).filter((key) => {
    const [lang, tier, lesson] = key.split("/");
    return reviewItem(`${key}/0`) && lessonDone(done, lang, Number(tier), Number(lesson)) && (r.seen[key] ?? 0) < day;
  });
  const decks = shuffled(lessons.sort(), `${day}`)
    .sort((a, b) => (r.seen[a] ?? 0) - (r.seen[b] ?? 0))
    .map((key) => {
      const [lang, tier, lesson] = key.split("/");
      const keys = getLesson(lang, Number(tier), Number(lesson))!.map((_, i) => `${key}/${i}`);
      return shuffled(keys, `${day}/${key}`).filter((k) => !r.cards[k]);
    });
  const learned: string[] = [];
  for (let n = 0; decks.some((d) => n < d.length); n++) {
    for (const deck of decks) {
      if (due.length + learned.length >= REVIEW_SIZE) return { due, learned };
      if (deck[n]) learned.push(deck[n]);
    }
  }
  return { due, learned };
}
