"use client";

// 브라우저에 저장된 학습 기록을 보여 주는 작은 조각들 (홈 화면은 서버에서 그리고, 이 부분만 클라이언트)
import Link from "next/link";
import { currentLesson, getLanguage, lessonCount, lessonDone, modes } from "@/lib/lessons";
import { setMode, useLastLang, useProgress } from "@/lib/progress";
import { Icon } from "./Icon";

export function XpBadge() {
  const { xp } = useProgress();
  return (
    <div className="xp num" title="누적 XP">
      <Icon name="bolt" />
      {xp} XP
    </div>
  );
}

/** 첫 화면의 큰 버튼: 풀던 언어가 있으면 그 레슨으로, 없으면 언어 목록으로 */
export function StartButton() {
  const { done } = useProgress();
  const last = useLastLang();
  // 이 브라우저에서 연 언어가 없으면(다른 기기에서 로그인 등) 기록에 있는 언어로
  const lang = [last, Object.keys(done).at(-1)?.split("/")[0]].find((id) => id && getLanguage(id));
  if (!lang) {
    return (
      <div className="start">
        <a href="#langs" className="go">
          언어 골라 시작하기
        </a>
        <p>로그인하지 않아도 바로 풀 수 있어요.</p>
      </div>
    );
  }
  const language = getLanguage(lang)!;
  const here = currentLesson(done, lang);
  return (
    <div className="start">
      <Link href={here ? `/learn/${lang}/${here.tier}/${here.lesson}` : `/learn/${lang}`} className="go">
        {here ? `${language.name} 이어서 풀기` : `${language.name} 다시 풀기`}
      </Link>
      <p>
        {here
          ? `${here.tier}단계 · ${language.tiers[here.tier - 1].units[here.unit - 1][0]} · 레슨 ${here.first ? 2 : 1}`
          : "모든 레슨을 끝냈어요."}
      </p>
    </div>
  );
}

export function ModePicker() {
  const { mode } = useProgress();
  return (
    <div className="mode">
      <span className="seg-label" id="mode-label">
        문제 방식
      </span>
      <div className="seg" role="group" aria-labelledby="mode-label">
        {modes.map((m) => (
          <button key={m.id} type="button" aria-pressed={mode === m.id} onClick={() => setMode(m.id)}>
            {m.label}
          </button>
        ))}
      </div>
    </div>
  );
}

/** 언어 목록의 진행도: 끝낸 레슨 수 / 전체 레슨 수 (실무 과제는 빼고) */
export function LangMeter({ id }: { id: string }) {
  const { done } = useProgress();
  let finished = 0;
  let total = 0;
  getLanguage(id)?.tiers.forEach((t, i) => {
    for (let l = 1; l <= lessonCount(t); l++, total++) if (lessonDone(done, id, i + 1, l)) finished++;
  });
  return (
    <span className="meter num" style={{ "--p": `${(finished / total) * 100}%` } as React.CSSProperties}>
      <i />
      레슨 {finished}/{total}
    </span>
  );
}
