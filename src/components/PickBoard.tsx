import type { Pick } from "@/lib/lessons";

type Props = {
  item: Pick;
  options: Pick["options"]; // 섞어 둔 보기
  picked: number | null;
  result: boolean | null; // 채점 결과 (채점 전에는 null)
  onPick: (k: number) => void;
};

/** 방법 고르기 화면: 상황에 맞는 방법을 고르고, 채점 뒤에는 보기마다 코드 리뷰를 보여 준다 */
export function PickBoard({ item, options, picked, result, onPick }: Props) {
  return (
    <>
      <div className="choices one" role="radiogroup" aria-label="방법">
        {options.map((o, k) => {
          const right = o === item.options[0];
          const state = result === null ? "" : right ? " ok" : k === picked ? " bad" : "";
          return (
            <button
              key={o.label}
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
              <span className="way">
                <b>{o.label}</b>
                <code>{o.code}</code>
                {result !== null && <span className="review">{o.note}</span>}
              </span>
            </button>
          );
        })}
      </div>
      <p className="hint">
        가장 좋은 방법을 고르세요 · 숫자 키 <kbd>1</kbd>~<kbd>{options.length}</kbd>
      </p>
    </>
  );
}
