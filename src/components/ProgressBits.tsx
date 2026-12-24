"use client";

// 브라우저에 저장된 학습 기록을 보여 주는 작은 조각들 (홈 화면은 서버에서 그리고, 이 부분만 클라이언트)
import { getLanguage, lessonCount, lessonDone, modes } from "@/lib/lessons";
import { setMode, useProgress } from "@/lib/progress";
import { Icon } from "./Icon";

export function XpBadge() {
  const { xp } = useProgress();
  return (
    <div className="xp num" title="누적 XP">
      <Icon name="bolt" />
      {xp}
      <span className="unit">XP</span>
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
      <span className="sr">끝낸 레슨 </span>
      {finished}/{total}
    </span>
  );
}
