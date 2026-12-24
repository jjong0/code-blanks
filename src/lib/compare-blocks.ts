import type { RequestBlocks, RequestTest } from "./content/q";
import type { RunResult } from "./run-code";

/** 코드를 실행하지 않고, 검사마다 관련된 빈칸의 블록이 맞는지 본다. 틀리면 그 블록을 넣었을 때 생기는 일을 알려 준다 */
export function compareBlocks({ answers, notes = {} }: RequestBlocks, picked: string[], tests: RequestTest[]): RunResult {
  const why = (i: number) => {
    const [blanks, text] = notes[picked[i]] ?? [[], ""];
    return `빈칸 ${i + 1}: ${[blanks].flat().includes(i) ? text : "이 자리에 맞는 블록이 아니에요. 빈칸 앞뒤의 코드를 다시 읽어 보세요."}`;
  };
  const results = tests.map(({ want, blanks = [] }) => {
    const bad = blanks.filter((i) => picked[i] !== answers[i]);
    return bad.length ? { ok: false, error: bad.map(why).join(" ") } : { ok: true, text: { call: "", want: String(want), value: String(want) } };
  });
  return { results, broken: null, logs: [] };
}
