"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { firstAnswer, isBug, type Item, type Task } from "@/lib/lessons";
import { CodeEditor } from "./CodeEditor";
import { Icon } from "./Icon";
import { Say } from "./Say";
import { SiteHeader } from "./SiteHeader";
import { StreakNote } from "./Streak";

type Props = {
  win: boolean;
  topic: string; // 빈칸에 끼울 이름: 유닛 주제나 과제 제목
  heading: string;
  notice: string | null; // 새 단계가 열렸을 때처럼 따로 알릴 것
  first: boolean; // 오늘 처음 끝낸 것인지 (연속 학습일이 늘었는지)
  parts: boolean[] | null; // 유닛 안의 레슨마다 끝냈는지 (실무 과제는 null)
  part?: number; // 방금 푼 레슨 (1부터)
  xp: number;
  accuracy: number;
  perfect: boolean;
  right: number;
  total: number;
  missed: Item[]; // 틀렸던 문제
  recap: Item[]; // 틀린 문제가 적을 때 함께 보여 줄 문제
  task?: Task;
  file: string;
  mapHref: string;
  next: { href: string; label: string } | null;
  onRetry: () => void;
  recapTitle?: string;
  mapLabel?: string;
  retryLabel?: string;
  kept?: boolean; // 틀린 문제를 복습에 모아 뒀는지
};

/** 레슨을 마친 화면. 성공하면 이번 주제가 빈칸에 끼워지고, 실패하면 빈칸이 비어 있다 */
export function EndScreen(p: Props) {
  const titleRef = useRef<HTMLHeadingElement>(null);
  // 문제 화면의 버튼이 사라지므로, 화면 읽기 프로그램이 결과부터 읽게 한다
  useEffect(() => {
    window.scrollTo(0, 0);
    titleRef.current?.focus({ preventScroll: true });
  }, []);

  // 성공: 틀렸던 문제를 먼저, 모자라면 다른 문제로 3개까지. 실패: 틀린 문제만
  const notes = p.win ? [...p.missed, ...p.recap.filter((q) => !p.missed.includes(q))].slice(0, Math.max(3, p.missed.length)) : p.missed;

  return (
    <div className="lesson">
      <SiteHeader />
      <main className="end">
        <div className={`stage${p.win ? "" : " lost"}`} aria-hidden="true">
          <span className="stage-slot">
            <span className="stage-block">
              <Icon name={p.win ? "check" : "broken"} />
              {p.topic}
            </span>
          </span>
        </div>
        <h1 ref={titleRef} tabIndex={-1}>
          {p.heading}
        </h1>
        <p className="end-line">
          {!p.win
            ? "처음부터 다시 풀 수 있어요. 틀린 문제를 먼저 읽고 도전해 보세요."
            : p.perfect
              ? "한 번도 틀리지 않아 보너스 20 XP를 받았어요."
              : "틀렸던 문제까지 다시 풀어서 끝냈어요."}
        </p>
        <ul className="tally num">
          {p.win ? (
            <li>
              <Icon name="bolt" />
              <b>+{p.xp}</b> XP
            </li>
          ) : (
            <li>
              맞힌 문제{" "}
              <b>
                {p.right}/{p.total}
              </b>
            </li>
          )}
          <li>
            정확도 <b>{p.accuracy}%</b>
          </li>
          {p.win && p.parts && (
            <li className="parts">
              {p.parts.map((on, i) => (
                <i key={i} className={`${on ? "on" : ""}${i + 1 === p.part ? " new" : ""}`} />
              ))}
              레슨 {p.parts.filter(Boolean).length}/{p.parts.length}
            </li>
          )}
        </ul>
        {p.first && <StreakNote />}
        {p.notice && <p className="end-notice">{p.notice}</p>}

        {p.task && p.win ? (
          <div className="task-end">
            <Say {...p.task.outro} />
            <h2>완성한 코드</h2>
            <CodeEditor
              file={p.task.code.startsWith("// ") ? "여러 파일" : p.file}
              question={{ ask: p.task.title, code: p.task.code, answers: [], bank: [], why: "" }}
              compact
            />
          </div>
        ) : (
          notes.length > 0 && (
            <section className="recap" aria-labelledby="recap-title">
              <h2 id="recap-title">{p.recapTitle ?? (p.win ? "이번에 배운 것" : "틀린 문제")}</h2>
              <ul>
                {notes.map((q, i) => (
                  <li key={i}>
                    <div className="recap-lead">
                      {"kind" in q ? (
                        <b>{isBug(q) ? <code>{q.fix.trim()}</code> : q.ask}</b>
                      ) : (
                        q.answers.map((a, k) => <code key={k}>{firstAnswer(a)}</code>)
                      )}
                      {p.win && p.missed.includes(q) && <span className="recap-tag">틀렸던 문제</span>}
                    </div>
                    <p>{q.why}</p>
                  </li>
                ))}
              </ul>
              {p.kept && (
                <p className="recap-kept">
                  틀린 문제는 복습에 모아 뒀어요. <Link href="/review">복습으로 가기</Link>
                </p>
              )}
            </section>
          )
        )}
      </main>
      <footer className="feedback">
        <div className="wrap fb">
          <Link href={p.mapHref} className="ghost">
            {p.mapLabel ?? "단계 목록"}
          </Link>
          {p.win && p.next ? (
            <Link href={p.next.href} className="go">
              {p.next.label}
            </Link>
          ) : (
            <button type="button" className="go" onClick={p.onRetry}>
              {p.retryLabel ?? (p.win ? "한 번 더" : "다시 도전")}
            </button>
          )}
        </div>
      </footer>
    </div>
  );
}
