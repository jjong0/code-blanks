import type { ReactNode } from "react";
import { answerWidth, type Question } from "@/lib/lessons";

const TOKEN =
  /(f?"[^"]*")|\b(const|let|var|function|return|async|await|import|from|export|default|for|if|with|as|def|class|public|static|void|new|type|interface|extends)\b/g;

/** 아주 가벼운 하이라이트: 문자열과 키워드만 색을 입힌다 */
export function highlight(text: string, key: string): ReactNode[] {
  const out: ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(TOKEN)) {
    if (m.index > last) out.push(text.slice(last, m.index));
    out.push(
      <span key={`${key}-${m.index}`} className={m[1] ? "s" : "k"}>
        {m[0]}
      </span>,
    );
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

type Props = {
  file: string;
  question: Question;
  /** 빈칸 하나를 어떻게 그릴지. 주지 않으면 filled 값으로 정적인 빈칸을 그린다 */
  renderBlank?: (blank: number, minCh: number) => ReactNode;
  filled?: (string | null)[];
  compact?: boolean;
};

export function CodeEditor({ file, question, renderBlank, filled = [], compact }: Props) {
  const parts = question.code.split(/@@(\d+)@@/);
  const lines: ReactNode[][] = [[]];

  parts.forEach((part, i) => {
    if (i % 2 === 1) {
      const b = Number(part);
      const w = answerWidth(question.answers[b]) + 2.4;
      const v = filled[b];
      lines[lines.length - 1].push(
        renderBlank ? (
          <span key={`b${b}`}>{renderBlank(b, w)}</span>
        ) : (
          <span key={`b${b}`} className={`slot${v ? " on" : ""}`} style={{ minWidth: `${w}ch` }}>
            {v}
          </span>
        ),
      );
      return;
    }
    part.split("\n").forEach((seg, j) => {
      if (j > 0) lines.push([]);
      if (seg) lines[lines.length - 1].push(...highlight(seg, `${i}-${j}`));
    });
  });

  return (
    <div className="editor">
      <div className="editor-bar">
        <em>{file}</em>
      </div>
      <pre className={`code${compact ? " compact" : ""}`}>
        {lines.map((nodes, i) => (
          <span className="ln" key={i}>
            {nodes.length ? nodes : " "}
          </span>
        ))}
      </pre>
    </div>
  );
}
