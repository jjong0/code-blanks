"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { REQUEST, currentLesson, lessonDone, lessonOpen, TASK, tierDone, tierOpen, unitsDone } from "@/lib/lessons";
import type { Unit } from "@/lib/content/q";
import { useProgress } from "@/lib/progress";
import { Icon, type IconName } from "./Icon";

type TierInfo = { n: number; level: string; title: string; count: number; units: Unit[]; task?: string; request?: string; writing?: string; solo?: string };

/** 레슨 칸 하나의 높이(px)와 길이 가운데에서 드나드는 위아래 여백. globals.css의 --row, --pad와 같은 값 */
const ROW = 120;
const PAD = 44;
/** 레슨 칸의 가로 위치(%). 왼쪽으로 갔다가 오른쪽으로 돌아 내려온다 */
const TURNS = [34, 22, 66, 78];
const xOf = (i: number) => TURNS[i % TURNS.length];

/** 위 가운데 → 레슨 칸들(과 실무 과제 칸) → 아래 가운데를 잇는 길. 조각마다 따로 그려서 지나온 만큼만 색칠한다 */
function roadPieces(steps: number) {
  const height = PAD * 2 + ROW * steps;
  const points = [
    [50, 0],
    ...Array.from({ length: steps }, (_, i) => [xOf(i), PAD + ROW * (i + 0.5)]),
    [50, height],
  ];
  const pieces = points.slice(1).map(([x, y], i) => {
    const [px, py] = points[i];
    const mid = (py + y) / 2;
    return `M${px} ${py}C${px} ${mid} ${x} ${mid} ${x} ${y}`;
  });
  return { height, pieces };
}

/**
 * 유닛 지도. 1단계부터 아래로 구불구불 이어지고, 칸 하나가 주제가 있는 유닛 하나다. 유닛마다 레슨이 2개 있다.
 * 칸을 누르면 그 유닛에서 아직 안 푼 레슨으로 간다 (다 풀었으면 첫 레슨부터 다시).
 * 단계 끝에 실무 과제가 있으면 한 칸 더 있다. 풀지 않아도 다음 단계로 갈 수 있다.
 * 앞 유닛의 첫 레슨을 끝내야 다음 유닛이, 모든 유닛의 첫 레슨을 끝내야 다음 단계가 열린다 (진도는 브라우저/계정 기록에서 읽음).
 */
export function TierPath({ lang, color, tiers }: { lang: string; color: string; tiers: TierInfo[] }) {
  const { done } = useProgress();
  const here = currentLesson(done, lang);
  const hereKey = here ? `${here.tier}/${here.unit}` : "";
  const cleared = tiers.every((t) => tierDone(done, lang, t.n));

  // 이어서 풀던 사람은 지금 레슨이 보이게 내려 준다 (이미 스크롤했으면 그대로 둔다).
  // 레슨에서 돌아올 때도 다시 실행된다: Next가 이 화면을 숨겨 뒀다가 보여 주면서 이펙트를 새로 돌린다
  const hereRef = useRef<HTMLAnchorElement>(null);
  useEffect(() => {
    if (!hereKey || hereKey === "1/1" || window.scrollY > 10) return;
    hereRef.current?.scrollIntoView({ block: "center" });
  }, [hereKey]);

  return (
    <div className="map" style={{ "--c": color } as React.CSSProperties}>
      {tiers.map((t) => {
        const finished = tierDone(done, lang, t.n);
        const open = tierOpen(done, lang, t.n);
        // 유닛 뒤에 이어지는 칸들. 실무 과제만 단계가 열려야 풀 수 있다
        const path = `/learn/${lang}/${t.n}`;
        const extras = [
          { name: "실무 과제", icon: "task", title: t.task, href: open ? `${path}/task` : null, lesson: TASK },
          { name: "클라이언트 요청 (다시 쓰기)", icon: "write", title: t.writing, href: `${path}/write`, lesson: REQUEST.write },
          { name: "클라이언트 요청 (블록)", icon: "chat", title: t.request, href: `${path}/request`, lesson: REQUEST.blocks },
          { name: "클라이언트 요청 (직접 쓰기)", icon: "write", title: t.solo, href: `${path}/solo`, lesson: REQUEST.solo },
        ] as const;
        const shown = extras.filter((e) => e.title);
        const { height, pieces } = roadPieces(t.units.length + shown.length);
        // 두 번째 레슨까지 모두 끝냈을 때만 체크를 보여 준다
        const full = finished && t.units.every((_, i) => lessonDone(done, lang, t.n, i + 1 + t.units.length));
        return (
          <section key={t.n} className={`zone${open ? "" : " locked"}`} aria-labelledby={`tier-${t.n}`}>
            <header className="zone-head">
              <div>
                <h2 id={`tier-${t.n}`}>
                  {t.n}단계 {t.title}
                </h2>
                <p className="num">
                  {open ? `${t.level} · ${t.count}문제` : `${t.level} · ${t.n - 1}단계를 끝내면 열려요`}
                </p>
              </div>
              <span className="zone-count num">
                {!open ? (
                  <Icon name="lock" />
                ) : full ? (
                  <>
                    <Icon name="check" /> 완료
                  </>
                ) : (
                  `유닛 ${unitsDone(done, lang, t.n)}/${t.units.length}`
                )}
              </span>
            </header>
            <div className="trail">
              <svg className="road" viewBox={`0 0 100 ${height}`} preserveAspectRatio="none" aria-hidden="true">
                {pieces.map((d, i) => (
                  <path key={i} d={d} />
                ))}
                {pieces.map((d, i) => {
                  const passed = i < t.units.length ? lessonOpen(done, lang, t.n, i + 1) : finished;
                  return passed && <path key={i} d={d} className="passed" />;
                })}
              </svg>
              <ol>
                {t.units.map(([topic, desc], i) => {
                  const l = i + 1;
                  const ok = lessonDone(done, lang, t.n, l);
                  const can = lessonOpen(done, lang, t.n, l);
                  const second = l + t.units.length;
                  const ok2 = lessonDone(done, lang, t.n, second);
                  const now = hereKey === `${t.n}/${l}`;
                  const x = xOf(i);
                  const inside = (
                    <>
                      <span className="key" aria-hidden="true">
                        {ok && ok2 ? <Icon name="check" /> : can ? l : <Icon name="lock" />}
                      </span>
                      <span className="step-text">
                        <b>
                          <span className="sr">유닛 {l} </span>
                          {topic}
                          {ok && ok2 && <span className="sr"> 완료</span>}
                          {!can && <span className="sr"> 잠김</span>}
                        </b>
                        <span>{desc}</span>
                        {can && (
                          <small className="parts num">
                            <i className={ok ? "on" : ""} />
                            <i className={ok2 ? "on" : ""} />
                            레슨 {Number(ok) + Number(ok2)}/2
                          </small>
                        )}
                        {now && <em>{lessonDone(done, lang, 1, 1) ? "이어 하기" : "시작하기"}</em>}
                      </span>
                    </>
                  );
                  const className = `step${x > 50 ? " right" : ""}${now ? " now" : ok && ok2 ? " ok" : ok ? " half" : can ? "" : " off"}`;
                  const style = { "--x": `${x}%` } as React.CSSProperties;
                  return (
                    <li key={l}>
                      {can ? (
                        <Link
                          href={`/learn/${lang}/${t.n}/${ok && !ok2 ? second : l}`}
                          ref={now ? hereRef : undefined}
                          className={className}
                          style={style}
                          aria-current={now ? "step" : undefined}
                        >
                          {inside}
                        </Link>
                      ) : (
                        <div className={className} style={style}>
                          {inside}
                        </div>
                      )}
                    </li>
                  );
                })}
                {shown.map((e, i) => (
                  <li key={e.lesson}>
                    <ExtraStep
                      name={e.name}
                      icon={e.icon}
                      href={e.href}
                      title={e.title!}
                      x={xOf(t.units.length + i)}
                      done={lessonDone(done, lang, t.n, e.lesson)}
                    />
                  </li>
                ))}
              </ol>
            </div>
          </section>
        );
      })}
      <div className={`goal${cleared ? " ok" : ""}`}>
        <span className="key" aria-hidden="true">
          <Icon name="trophy" />
        </span>
        <b>{cleared ? "모든 단계를 완주했어요" : `${tiers.length}단계까지 끝내면 완주`}</b>
      </div>
    </div>
  );
}

/** 실무 과제와 클라이언트 요청 칸. 과제는 단계가 열려 있으면 레슨을 다 안 풀어도, 요청은 언제든 해 볼 수 있다 (href가 없으면 잠김) */
type ExtraProps = { name: string; icon: IconName; href: string | null; title: string; x: number; done: boolean };

function ExtraStep({ name, icon, href, title, x, done }: ExtraProps) {
  const className = `step task${x > 50 ? " right" : ""}${done ? " ok" : href ? "" : " off"}`;
  const style = { "--x": `${x}%` } as React.CSSProperties;
  const inside = (
    <>
      <span className="key" aria-hidden="true">
        <Icon name={done ? "check" : icon} />
      </span>
      <span className="step-text">
        <b>
          {name}
          {done && <span className="sr"> 완료</span>}
          {!href && <span className="sr"> 잠김</span>}
        </b>
        <span>{title}</span>
      </span>
    </>
  );
  return href ? (
    <Link href={href} className={className} style={style}>
      {inside}
    </Link>
  ) : (
    <div className={className} style={style}>
      {inside}
    </div>
  );
}
