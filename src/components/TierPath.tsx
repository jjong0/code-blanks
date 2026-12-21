"use client";

import Link from "next/link";
import { lessonDone, lessonOpen, lessonsDone, tierDone, tierOpen } from "@/lib/lessons";
import { useProgress } from "@/lib/progress";
import { Icon } from "./Icon";

type TierInfo = { n: number; level: string; title: string; count: number; lessons: number; preview: string[] };

/**
 * 단계 지도. 1단계부터 세로로 이어지고, 단계마다 레슨이 여러 개 있다 (빈칸 5문제 + 출력 맞히기 1문제 + 코드 만들기 1문제).
 * 앞 레슨을 끝내야 다음 레슨이, 단계를 다 끝내야 다음 단계가 열린다 (진도는 브라우저/계정 기록에서 읽음).
 */
export function TierPath({ lang, color, tiers }: { lang: string; color: string; tiers: TierInfo[] }) {
  const { done } = useProgress();
  // 지금 풀 차례인 단계: 열려 있고 아직 안 끝난 첫 단계
  const current = tiers.find((t) => tierOpen(done, lang, t.n) && !tierDone(done, lang, t.n))?.n;

  return (
    <ol className="path" style={{ "--c": color } as React.CSSProperties}>
      {tiers.map((t) => {
        const finished = tierDone(done, lang, t.n);
        const open = tierOpen(done, lang, t.n);
        const state = finished ? "done" : t.n === current ? "now" : open ? "open" : "locked";
        const lessonNums = Array.from({ length: t.lessons }, (_, i) => i + 1);
        // 이 단계에서 다음에 풀 레슨: 열려 있고 아직 안 끝난 첫 레슨 (다 끝냈으면 1번)
        const nextUp = lessonNums.find((l) => lessonOpen(done, lang, t.n, l) && !lessonDone(done, lang, t.n, l)) ?? 1;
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
                {t.level} · {t.count}문제 · 레슨 {lessonsDone(done, lang, t.n)}/{t.lessons}
              </p>
              <ul className="peek">
                {t.preview.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
              {open ? (
                <>
                  <ol className="lessons" aria-label={`${t.n}단계 레슨`}>
                    {lessonNums.map((l) => {
                      const ok = lessonDone(done, lang, t.n, l);
                      const can = lessonOpen(done, lang, t.n, l);
                      const label = `레슨 ${l}${ok ? " 완료" : can ? "" : " 잠김"}`;
                      return (
                        <li key={l}>
                          {can ? (
                            <Link
                              href={`/learn/${lang}/${t.n}/${l}`}
                              className={`chip${ok ? " ok" : ""}${!finished && l === nextUp ? " here" : ""}`}
                              aria-label={label}
                            >
                              {ok ? <Icon name="check" /> : l}
                            </Link>
                          ) : (
                            <span className="chip off" aria-label={label}>
                              {l}
                            </span>
                          )}
                        </li>
                      );
                    })}
                  </ol>
                  <Link href={`/learn/${lang}/${t.n}/${nextUp}`} className={state === "now" ? "go" : "ghost"}>
                    {finished ? "처음부터 다시" : lessonsDone(done, lang, t.n) ? `레슨 ${nextUp} 이어 하기` : "시작하기"}
                  </Link>
                </>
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
