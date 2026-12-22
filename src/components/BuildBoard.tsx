import type { CSSProperties, ReactNode } from "react";
import { blockLabel } from "@/lib/lessons";
import { indentStyle } from "./CodeEditor";

type Props = {
  file: string;
  pool: string[]; // 깔아 둔 블록 (원래 글자 그대로)
  seq: number[]; // 지금까지 고른 블록 번호 (pool 안의 위치)
  marks: boolean[] | null; // 채점 결과: 고른 블록마다 맞았는지
  onPick: (k: number) => void;
  onRemove: (i: number) => void;
};

/**
 * 코드 만들기 화면: 위는 지금까지 만든 코드, 아래는 고를 블록.
 * 블록 앞에 붙은 줄바꿈·들여쓰기는 코드 쪽에서 줄과 칸으로 보여 준다.
 */
export function BuildBoard({ file, pool, seq, marks, onPick, onRemove }: Props) {
  const lines: { indent: number; nodes: ReactNode[] }[] = [{ indent: 0, nodes: [] }];
  seq.forEach((k, i) => {
    const raw = pool[k];
    const lead = raw.slice(0, raw.length - raw.trimStart().length);
    if (lead.includes("\n")) {
      const rows = lead.split("\n");
      for (const row of rows.slice(1)) lines.push({ indent: row.length, nodes: [] });
    }
    const state = marks ? (marks[i] ? " ok" : " bad") : "";
    lines[lines.length - 1].nodes.push(
      <button
        key={i}
        type="button"
        className={`slot on piece${state}`}
        data-placed={k}
        style={{ "--n": Math.min(i, 8) } as CSSProperties}
        disabled={!!marks}
        aria-label={`${i + 1}번째 블록 ${blockLabel(raw)}, 누르면 빠져요`}
        onClick={() => onRemove(i)}
      >
        {blockLabel(raw)}
      </button>,
    );
  });

  const used = new Set(seq);
  return (
    <>
      <div className="editor">
        <div className="editor-bar">
          <em>{file}</em>
        </div>
        <pre className="code build" aria-live="polite">
          {seq.length ? (
            lines.map(({ indent, nodes }, i) => (
              <span className="ln" key={i} style={indentStyle(indent)}>
                {nodes.length ? nodes : " "}
              </span>
            ))
          ) : (
            <span className="ln empty">아래 블록을 눌러 코드를 만드세요</span>
          )}
        </pre>
      </div>
      <div className="bank" role="group" aria-label="블록">
        {pool.map((t, k) => (
          <button
            key={k}
            type="button"
            data-tile={k}
            className={`tile${used.has(k) ? " used" : ""}`}
            disabled={!!marks || used.has(k)}
            onClick={() => onPick(k)}
          >
            {blockLabel(t)}
          </button>
        ))}
      </div>
    </>
  );
}
