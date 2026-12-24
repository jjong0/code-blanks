"use client";

import Link from "next/link";
import { useProgress, useToday } from "@/lib/progress";
import { dailyKeys, missedKeys } from "@/lib/review";
import { Icon } from "./Icon";

/** 지금 복습할 것. 서버에서 그릴 때는 기록이 없으므로 비어 있다 */
export function useReview() {
  const { done, review } = useProgress();
  const day = useToday();
  return { ...dailyKeys(review, done, day), missed: missedKeys(review), finished: day > 0 && review.day === day };
}

/** 첫 화면과 언어 지도에서 복습으로 가는 줄. 복습할 것이 있을 때만 보인다 */
export function ReviewLink() {
  const { due, learned, missed } = useReview();
  const count = due.length + learned.length;
  if (!count && !missed.length) return null;
  return (
    <Link href="/review" className="review-link num">
      <Icon name="again" />
      <span>
        {count > 0 && <b>오늘의 복습 {count}문제</b>}
        {missed.length > 0 && <span>틀린 문제 {missed.length}개</span>}
      </span>
      <Icon name="chev" />
    </Link>
  );
}
