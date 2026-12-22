import type { Bug } from "@/lib/lessons";
import { highlight, indentOf, indentStyle } from "./CodeEditor";

type Props = {
  file: string;
  item: Bug;
  picked: number | null; // 고른 줄 (0부터)
  result: boolean | null; // 채점 결과 (채점 전에는 null)
  onPick: (line: number) => void;
};

/** 버그 찾기 화면: 코드에서 틀린 줄 하나를 눌러 고른다 */
export function BugBoard({ file, item, picked, result, onPick }: Props) {
  return (
    <>
      <div className="editor">
        <div className="editor-bar">
          <em>{file}</em>
        </div>
        <div className="code bug" role="radiogroup" aria-label="코드 줄">
          {item.code.split("\n").map((text, i) => {
            if (!text.trim())
              return (
                <span className="ln" key={i}>
                  {" "}
                </span>
              );
            const state = result === null ? "" : i === item.line ? " ok" : i === picked ? " bad" : "";
            return (
              <button
                key={i}
                type="button"
                role="radio"
                aria-checked={picked === i}
                style={indentStyle(indentOf(text))}
                className={`ln${picked === i ? " on" : ""}${state}`}
                disabled={result !== null}
                onClick={() => onPick(i)}
              >
                {highlight(text.trimStart(), `${i}`)}
              </button>
            );
          })}
        </div>
      </div>
      <p className="hint">
        고쳐야 하는 줄을 누르세요 · 숫자 키로 줄 번호를 눌러도 돼요
      </p>
    </>
  );
}
