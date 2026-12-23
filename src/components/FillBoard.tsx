import { useRef } from "react";
import type { RequestBlocks } from "@/lib/content/q";
import { useBlockFlight } from "@/lib/useBlockFlight";
import { CodeEditor } from "./CodeEditor";

type Props = {
  file: string;
  blocks: RequestBlocks;
  bank: string[]; // 섞어 둔 블록
  picks: (number | null)[]; // 빈칸마다 고른 블록 번호
  onChange: (picks: (number | null)[]) => void;
};

/** 클라이언트 요청의 블록 채우기: 누른 블록이 첫 번째 빈칸에 들어가고, 끼운 블록을 누르면 빠진다 */
export function FillBoard({ file, blocks, bank, picks, onChange }: Props) {
  const root = useRef<HTMLDivElement>(null);
  useBlockFlight(
    root,
    picks.filter((k) => k != null),
    0,
  );
  const put = (blank: number, k: number | null) => onChange(picks.map((v, i) => (i === blank ? k : v)));

  return (
    <div ref={root}>
      <CodeEditor
        file={file}
        question={{ ask: "", code: blocks.code.trimEnd(), answers: blocks.answers.map(() => ""), bank: [], why: "" }}
        renderBlank={(b) => {
          const k = picks[b];
          return (
            <button
              type="button"
              className={`slot${k != null ? " on" : ""}`}
              style={{ minWidth: "7ch" }}
              data-placed={k ?? undefined}
              aria-label={`빈칸 ${b + 1}${k != null ? `: ${bank[k]}` : ", 비어 있음"}`}
              disabled={k == null}
              onClick={() => put(b, null)}
            >
              {k != null ? bank[k] : ""}
            </button>
          );
        }}
      />
      <div className="bank" role="group" aria-label="블록">
        {bank.map((text, k) => {
          const used = picks.includes(k);
          return (
            <button
              key={text}
              type="button"
              data-tile={k}
              className={`tile${used ? " used" : ""}`}
              disabled={used || !picks.includes(null)}
              onClick={() => put(picks.indexOf(null), k)}
            >
              {text}
            </button>
          );
        })}
      </div>
    </div>
  );
}
