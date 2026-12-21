import type { Output } from "@/lib/lessons";
import { CodeEditor } from "./CodeEditor";

type Props = {
  file: string;
  item: Output;
  choices: string[]; // 섞어 둔 보기
  picked: number | null; // 고른 보기 번호
  result: boolean | null; // 채점 결과 (채점 전에는 null)
  onPick: (k: number) => void;
};

/** 출력 맞히기 화면: 코드 전체를 보여 주고 출력 결과 보기 중 하나를 고른다 */
export function OutputBoard({ file, item, choices, picked, result, onPick }: Props) {
  return (
    <>
      <CodeEditor file={file} question={{ ask: item.ask, code: item.code, answers: [], bank: [], why: item.why }} />
      <p className="out-label" id="out-label">
        출력 결과
      </p>
      <div className="choices" role="radiogroup" aria-labelledby="out-label">
        {choices.map((c, k) => {
          const state =
            result === null ? "" : c === item.answer ? " ok" : k === picked ? " bad" : "";
          return (
            <button
              key={k}
              type="button"
              role="radio"
              aria-checked={picked === k}
              className={`choice${picked === k ? " on" : ""}${state}`}
              disabled={result !== null}
              onClick={() => onPick(k)}
            >
              <span className="choice-n" aria-hidden="true">
                {k + 1}
              </span>
              <pre>{c}</pre>
            </button>
          );
        })}
      </div>
      <p className="hint">
        코드를 실행하면 무엇이 나올지 고르세요 · 숫자 키 <kbd>1</kbd>~<kbd>{choices.length}</kbd>
      </p>
    </>
  );
}
