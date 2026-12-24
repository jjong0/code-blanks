/**
 * 연속 학습일. 서버 액션과 화면이 같이 쓴다.
 *
 * - 레슨, 실무 과제, 클라이언트 요청, 복습 가운데 하나를 끝낸 날이 하루로 세어진다. 하트를 다 잃은 레슨은 세지 않는다
 * - 하루를 통째로 건너뛰면 다음에 끝낸 날이 다시 1일이 된다
 * - 날짜는 복습처럼 한국 시간으로 센 날 번호다 (review.ts의 today)
 */
export type Streak = {
  count: number; // day까지 이어진 날 수
  day: number; // 마지막으로 끝낸 날
  best: number; // 가장 길었던 날 수
};

export const NO_STREAK: Streak = { count: 0, day: 0, best: 0 };

/** 하나를 끝낸 날을 반영한다. 이미 센 날이면 받은 것을 그대로 돌려준다 */
export function studied(s: Streak, day: number): Streak {
  if (s.day >= day) return s;
  const count = s.day === day - 1 ? s.count + 1 : 1;
  return { count, day, best: Math.max(s.best, count) };
}

/** 오늘 보여 줄 날 수. 어제까지 이어졌으면 오늘 끝내기 전에도 남아 있고, 어제를 건너뛰었으면 0 */
export const streakNow = (s: Streak, day: number) => (s.day >= day - 1 ? s.count : 0);

const MAX = 10_000; // 말이 안 되는 값만 막는다

/** 저장된 값 정리 */
export function normalizeStreak(raw: unknown, day: number): Streak {
  const s = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;
  const ok = (v: unknown): v is number => Number.isInteger(v) && (v as number) >= 1 && (v as number) <= MAX;
  if (!ok(s.count) || !Number.isInteger(s.day) || (s.day as number) < 1) return NO_STREAK;
  // 시계가 앞서 있던 브라우저에서 온 날짜는 오늘로 당긴다
  return { count: s.count, day: Math.min(s.day as number, day), best: ok(s.best) ? Math.max(s.best, s.count) : s.count };
}
