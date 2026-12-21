"use client";

// 브라우저에 저장된 학습 기록을 보여 주는 작은 조각들 (홈 화면은 서버에서 그리고, 이 부분만 클라이언트)
import { modes, tierDone } from "@/lib/lessons";
import { setMode, useProgress } from "@/lib/progress";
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

export function ModePicker() {
  const { mode } = useProgress();
  return (
    <>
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
    </>
  );
}

/** 언어 목록의 진행도: 끝낸 단계 수 / 전체 단계 수 */
export function LangMeter({ id, tiers }: { id: string; tiers: number }) {
  const { done } = useProgress();
  let finished = 0;
  for (let t = 1; t <= tiers; t++) if (tierDone(done, id, t)) finished++;
  return (
    <span className="meter num" style={{ "--p": `${(finished / tiers) * 100}%` } as React.CSSProperties}>
      <i />
      {finished}/{tiers}단계
    </span>
  );
}
