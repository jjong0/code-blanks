"use client";

// 연속 학습일: 머리글의 배지, 그날 처음 끝냈을 때의 한 줄, 내 계정의 자세한 값
import Link from "next/link";
import { useProgress, useToday } from "@/lib/progress";
import { streakNow } from "@/lib/streak";
import { Icon } from "./Icon";

function useStreak() {
  const { streak } = useProgress();
  const day = useToday(); // 서버에서 그릴 때는 0이고 기록도 비어 있다
  return { count: streakNow(streak, day), best: streak.best, today: day > 0 && streak.day >= day };
}

/** 이어지고 있을 때만 보인다. 오늘 몫을 끝내면 불꽃이 채워진다 */
export function StreakBadge() {
  const { count, today } = useStreak();
  if (!count) return null;
  const label = `연속 학습 ${count}일, ${today ? "오늘도 했어요" : "오늘은 아직이에요"}`;
  return (
    <Link href="/account" className={`xp streak num${today ? " lit" : ""}`} aria-label={label} title={label}>
      <Icon name="flame" />
      {count}일
    </Link>
  );
}

/** 그날 처음으로 하나를 끝냈을 때 완료 화면에 한 번 */
export function StreakNote() {
  const { count } = useStreak();
  if (!count) return null;
  return (
    <p className="streak-note num">
      <Icon name="flame" />
      연속 학습 {count}일째예요. 내일도 이어 가 보세요.
    </p>
  );
}

/** 내 계정에 보이는 자세한 값 (dl 안에 넣는다) */
export function StreakFacts() {
  const { count, best, today } = useStreak();
  return (
    <>
      <dt>연속 학습</dt>
      <dd className="num">
        {count}일{best > count && ` (가장 길었던 기록 ${best}일)`}
        <small>
          {today ? "오늘 몫을 끝냈어요." : count ? "오늘 하나를 끝내면 이어져요." : "레슨이나 복습을 하나 끝내면 시작돼요."}
        </small>
      </dd>
    </>
  );
}
