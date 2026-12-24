import type { ClientRequest } from "../q";

/**
 * 브라우저에서 실행할 수 없는 언어(Next.js, Java)의 클라이언트 요청. 실행하는 대신 정답 블록과 비교해 채점한다.
 * - wrong: 오답 블록 → [어울려 보이는 빈칸 번호(0부터), 그 자리에 넣으면 생기는 일]
 * - checks: 요구 하나하나. blanks의 빈칸이 모두 맞아야 통과한다. given은 상황, want는 맞았을 때 보이는 결과
 * - Java는 given이 실제로 돌려 볼 식이고 want가 그 결과다. 여러 줄이 필요하면 run에 따로 쓴다 (npm run check:java)
 */
type Check = { name: string; given: string; want: string; blanks: number[]; run?: string };
type Compared = Pick<ClientRequest, "title" | "outro" | "review"> & {
  file?: string;
  sample?: string;
  stages: { say: string; sample?: string; code: string; answers: string[]; wrong: Record<string, [blank: number | number[], why: string]>; checks: Check[]; hints: string[] }[];
};

export const compared = ({ stages, sample = "", ...rest }: Compared): ClientRequest => ({
  ...rest,
  sample,
  fn: "",
  unit: "",
  starter: "",
  stages: stages.map(({ say, sample: call, code, answers, wrong, checks, hints }) => ({
    say,
    sample: call,
    hints,
    tests: checks.map(({ name, given, want, blanks, run }) => ({ name, given, want, blanks, args: run ? [run] : [] })),
    blocks: { code, answers, extra: Object.keys(wrong), notes: wrong },
    answer: code.replace(/@@(\d+)@@/g, (_, n) => answers[Number(n)]),
  })),
});
