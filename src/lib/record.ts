/** 학습 기록과, 기록이 바뀌는 규칙. 서버 액션과 화면이 같은 함수를 써서 늘 같은 값이 나온다 */
import { lessonKey, lessonXp, type Mode } from "./lessons";
import { answer, markSeen, NO_REVIEW, reviewItem, type Review } from "./review";
import { NO_STREAK, studied, type Streak } from "./streak";

export type Progress = { xp: number; done: Record<string, number>; mode: Mode; review: Review; streak: Streak };

export const EMPTY: Progress = { xp: 0, done: {}, mode: "mix", review: NO_REVIEW, streak: NO_STREAK };

/** 레슨을 끝냈을 때 */
export function withLesson(p: Progress, lang: string, tier: number, lesson: number, right: number, miss: number, day: number): Progress {
  const key = lessonKey(lang, tier, lesson);
  return {
    ...p,
    xp: p.xp + lessonXp(right, miss),
    done: { ...p.done, [key]: Math.max(p.done[key] ?? 0, right) },
    review: reviewItem(`${key}/0`) ? markSeen(p.review, [key], day) : p.review,
    streak: studied(p.streak, day),
  };
}

/** 문제를 처음 풀었을 때 */
export function withAnswer(p: Progress, key: string, ok: boolean, day: number): Progress {
  const review = answer(p.review, key, ok, day);
  return review === p.review ? p : { ...p, review };
}

/** 복습을 끝냈을 때. day는 풀기 시작한 날이라, 자정을 넘겨 끝내도 새 날의 복습은 그대로 남는다. 오늘의 복습은 하루에 한 번만 센다. 연속 학습은 끝낸 날(end)로 센다 */
export function withReview(p: Progress, daily: boolean, keys: string[], miss: number, day: number, end = day): Progress {
  const streak = studied(p.streak, end);
  if (daily && p.review.day >= day) return streak === p.streak ? p : { ...p, streak };
  const review = markSeen(p.review, keys.map((k) => reviewItem(k)!.lesson), day);
  return { ...p, xp: p.xp + lessonXp(keys.length, miss), review: daily ? { ...review, day } : review, streak };
}
