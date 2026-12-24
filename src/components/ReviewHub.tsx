"use client";

import Link from "next/link";
import { useLayoutEffect, useState } from "react";
import type { Item } from "@/lib/lessons";
import { useReady } from "@/lib/progress";
import { REVIEW_SIZE, reviewItem, today, type ReviewItem } from "@/lib/review";
import { Icon } from "./Icon";
import { LessonRunner } from "./LessonRunner";
import { useReview } from "./ReviewLink";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";

/** 복습 화면: 오늘의 복습과 틀린 문제 가운데 골라서 이 자리에서 바로 푼다 */
export function ReviewHub() {
  const { due, learned, missed, finished } = useReview();
  const ready = useReady();
  const [session, setSession] = useState<{ daily: boolean; day: number; items: ReviewItem[]; questions: Item[] } | null>(null);

  // Next는 떠난 화면을 숨겨만 두므로, 다시 열면 고르는 화면부터 보이게 한다
  useLayoutEffect(() => () => setSession(null), []);

  if (session) return <LessonRunner questions={session.questions} review={{ daily: session.daily, day: session.day, items: session.items, onExit: () => setSession(null) }} />;

  // 풀기 시작할 때 문제를 정해 둔다. 푸는 동안 기록이 바뀌어도 문제가 바뀌지 않는다
  const start = (daily: boolean, keys: string[]) => {
    window.scrollTo(0, 0);
    const items = keys.map((k) => reviewItem(k)!);
    setSession({ daily, day: today(), items, questions: items.map((x) => x.item) });
  };
  const count = due.length + learned.length;

  return (
    <>
      <SiteHeader />
      <main className="wrap doc review-page" aria-busy={!ready}>
        <h1>복습</h1>
        {!ready ? (
          <p className="sub">기록을 불러오는 중…</p>
        ) : (
          <>
            <section className="review-today" aria-labelledby="today">
              <div>
                <h2 id="today">오늘의 복습</h2>
                <p className="num">
                  {finished
                    ? "오늘 몫을 끝냈어요. 내일 새로 준비할게요."
                    : count
                      ? [due.length && `다시 볼 때가 된 문제 ${due.length}개`, learned.length && `배운 문제 ${learned.length}개`].filter(Boolean).join(", ")
                      : "오늘 푼 문제는 내일부터 나와요. 레슨을 끝내면 여기에 모여요."}
                </p>
              </div>
              {count > 0 ? (
                <button type="button" className="go num" onClick={() => start(true, [...due, ...learned])}>
                  {count}문제 풀기
                </button>
              ) : finished ? (
                <Icon name="check" />
              ) : (
                <Link href="/" className="ghost">
                  레슨 풀기
                </Link>
              )}
            </section>

            <section className="recap" aria-labelledby="missed">
              <h2 id="missed" className="num">
                틀린 문제 {missed.length > 0 && missed.length}
              </h2>
              {missed.length ? (
                <>
                  <p>다시 맞히면 목록에서 빠지고, 3일 뒤 오늘의 복습에 한 번 더 나와요.</p>
                  <button type="button" className="ghost num" onClick={() => start(false, missed.slice(0, REVIEW_SIZE))}>
                    {missed.length > REVIEW_SIZE ? `오래된 것부터 ${REVIEW_SIZE}문제 풀기` : "다시 풀기"}
                  </button>
                  <ul>
                    {missed.map((key) => {
                      const { item, topic } = reviewItem(key)!;
                      return (
                        <li key={key}>
                          <b>{item.ask}</b>
                          <p>{topic}</p>
                        </li>
                      );
                    })}
                  </ul>
                </>
              ) : (
                <p>틀리거나 건너뛴 문제가 여기에 모여요. 지금은 없어요.</p>
              )}
            </section>
          </>
        )}
      </main>
      <SiteFooter />
    </>
  );
}
