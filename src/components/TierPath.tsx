"use client";

import Link from "next/link";
import { lessonKey, tierDone, tierOpen } from "@/lib/lessons";
import { useProgress } from "@/lib/progress";
import { Icon } from "./Icon";

type TierInfo = { n: number; level: string; title: string; count: number; preview: string[] };

/**
 * 단계 지도. 1단계부터 세로로 이어지고,
 * 이전 단계를 다 풀어야 다음 단계가 열린다 (진도는 브라우저/계정 기록에서 읽음).
 */
export function TierPath({ lang, color, tiers }: { lang: string; color: string; tiers: TierInfo[] }) {
  const { done } = useProgress();
  // 지금 풀 차례인 단계: 열려 있고 아직 안 끝난 첫 단계
  const current = tiers.find((t) => tierOpen(done, lang, t.n) && !tierDone(done, lang, t.n))?.n;

  return (
    <ol className="path" style={{ "--c": color } as React.CSSProperties}>
      {tiers.map((t) => {
        const solved = Math.min(done[lessonKey(lang, t.n)] ?? 0, t.count);
        const finished = tierDone(done, lang, t.n);
        const open = tierOpen(done, lang, t.n);
        const state = finished ? "done" : t.n === current ? "now" : open ? "open" : "locked";
        return (
          <li key={t.n} className={`stop ${state}`}>
            <span className="node" aria-hidden="true">
              {finished ? <Icon name="check" /> : open ? t.n : <Icon name="lock" />}
            </span>
            <div className="stop-body">
              <h2>
                {t.n}단계 {t.title}
              </h2>
              <p className="meta num">
                {t.level} · {t.count}문제
                {solved > 0 && ` · ${solved}/${t.count} 맞힘`}
              </p>
              <ul className="peek">
                {t.preview.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
              {open ? (
                <Link href={`/learn/${lang}/${t.n}`} className={state === "now" ? "go" : "ghost"}>
                  {finished ? "다시 풀기" : "시작하기"}
                </Link>
              ) : (
                <p className="locked-note">{t.n - 1}단계를 끝내면 열려요</p>
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
