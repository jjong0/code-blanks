"use client";

import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { heroPuzzles } from "@/lib/hero-puzzles";
import { currentLesson, getLanguage, langIds } from "@/lib/lessons";
import { useLastLang, useProgress } from "@/lib/progress";
import type { Tower } from "@/lib/tower";
import { highlight, indentOf } from "./CodeEditor";
import { LangLogo } from "./LangLogo";
import { LangMeter } from "./ProgressBits";
import { ReviewLink } from "./ReviewLink";

type LangId = (typeof langIds)[number];

// 어떤 코드부터 보일지. 서버에서는 항상 첫 코드이고, 브라우저에서 무작위로 정한다
let start = -1;
const noop = () => () => {};
const getStart = () => (start < 0 ? (start = Math.floor(Math.random() * 60)) : start);

/** 첫 화면: 빈칸을 채우면 코드를 실행한 만큼 블록이 쌓인다 */
export function Hero() {
  const { done } = useProgress();
  const last = useLastLang();
  const [chosen, setChosen] = useState<string | null>(null);
  const [step, setStep] = useState(0);
  const [picked, setPicked] = useState<{ code: string; text: string } | null>(null);
  const first = useSyncExternalStore(noop, getStart, () => 0);

  // 이 브라우저에서 연 언어가 없으면(다른 기기에서 로그인 등) 기록에 있는 언어로
  const seen = [last, Object.keys(done).at(-1)?.split("/")[0]].find((id) => id && getLanguage(id));
  const lang = (chosen ?? seen ?? "python") as LangId;
  const language = getLanguage(lang)!;
  const { code, blocks } = heroPuzzles[lang][(first + step) % heroPuzzles[lang].length];
  // 코드가 바뀌면 고른 블록은 저절로 비워진다
  const block = picked?.code === code ? blocks.find(([text]) => text === picked.text) : undefined;
  const count = block?.[1] ?? 0;
  const here = currentLesson(done, lang);
  const begun = Object.keys(done).some((k) => k.startsWith(`${lang}/`));

  return (
    <section className="wrap hero">
      <div className="hero-main">
        <h1>
          빈칸을 채우며 <span className="keep">코드를 배워요</span>
        </h1>
        <div className="hero-langs" role="group" aria-label="언어 고르기">
          {langIds.map((id) => (
            <button key={id} type="button" aria-pressed={id === lang} onClick={() => setChosen(id)}>
              <LangLogo id={id} size={26} />
              {getLanguage(id)!.name}
            </button>
          ))}
        </div>
        <pre className="hero-code">
          {code.split("\n").map((line, i) => {
            const [before, after] = line.trimStart().split("___");
            return (
              <span key={i} style={{ paddingLeft: `${indentOf(line)}ch` }}>
                {highlight(before, `a${i}`)}
                {after !== undefined && (
                  <>
                    <span className={`hole${block ? " on" : ""}${block && !count ? " no" : ""}`} key={block?.[0]}>
                      {block?.[0] ?? <span className="sr">빈칸</span>}
                    </span>
                    {highlight(after, `b${i}`)}
                  </>
                )}
              </span>
            );
          })}
        </pre>
        <div className="hero-pick">
          <div className="hero-blocks" role="group" aria-label="빈칸에 넣을 블록">
            {blocks.map(([text]) => (
              <button key={text} type="button" aria-pressed={text === block?.[0]} onClick={() => setPicked({ code, text })}>
                {text}
              </button>
            ))}
          </div>
          <button type="button" className="hero-link" onClick={() => setStep(step + 1)}>
            다른 코드
          </button>
        </div>
        <p className="hero-note" role="status">
          {block ? (block[2] ?? `블록 ${count}개가 쌓였어요. 다른 블록도 넣어 보세요.`) : "빈칸에 넣을 블록을 눌러 보세요."}
        </p>
        <div className="start">
          <Link href={here ? `/learn/${lang}/${here.tier}/${here.lesson}` : `/learn/${lang}`} className="go">
            {`${language.name} ${here ? (begun ? "이어서 풀기" : "시작하기") : "다시 풀기"}`}
          </Link>
          <Link href={`/learn/${lang}`} className="hero-link">
            배울 내용 보기
          </Link>
          {begun && <LangMeter id={lang} />}
        </div>
        <ReviewLink />
      </div>
      <BlockTower count={count} lang={lang} color={language.color} />
    </section>
  );
}

function BlockTower({ count, lang, color }: { count: number; lang: LangId; color: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const tower = useRef<Tower | null>(null);
  const paint = useRef<() => void>(() => {});

  useEffect(() => {
    paint.current = () => {
      const dark = window.matchMedia("(prefers-color-scheme: dark)").matches;
      // 바탕과 같은 색이 되는 언어만 바꾼다: 노란 바탕의 JavaScript, 어두운 바탕의 Next.js
      const block = !dark && lang === "javascript" ? "#ffffff" : dark && lang === "next" ? "#f2f3f5" : color;
      tower.current?.set(count, block, dark ? "#ffd84d" : "#1b1c20");
    };
    paint.current();
  }, [count, lang, color]);

  useEffect(() => {
    let off = false;
    const scheme = window.matchMedia("(prefers-color-scheme: dark)");
    const repaint = () => paint.current();
    scheme.addEventListener("change", repaint);
    import("@/lib/tower")
      .then(({ createTower }) => {
        if (off || !canvas.current) return;
        tower.current = createTower(canvas.current, window.matchMedia("(prefers-reduced-motion: reduce)").matches);
        paint.current();
      })
      .catch(() => {}); // 3D가 안 되는 기기에서는 글로 된 결과만 보인다
    return () => {
      off = true;
      scheme.removeEventListener("change", repaint);
      tower.current?.dispose();
      tower.current = null;
    };
  }, []);

  return <canvas className="tower" ref={canvas} aria-hidden="true" />;
}
