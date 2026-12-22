// 문제 데이터의 타입과 짧게 쓰기 위한 도우미 (content 파일들이 lessons.ts를 순환 참조하지 않도록 분리)
export type Answer = string | string[];

export type Question = {
  ask: string;
  code: string;
  answers: Answer[];
  bank: string[];
  why: string;
};

export type Tier = { title: string; questions: Question[]; builds?: Build[]; outputs?: Output[]; bugs?: Bug[] };

export type Language = {
  name: string;
  ext: string;
  file: string;
  color: string;
  topics: string;
  tiers: Tier[];
};

export const q = (ask: string, code: string, answers: Answer[], bank: string[], why: string): Question => ({
  ask,
  code,
  answers,
  bank,
  why,
});

/**
 * "코드 만들기" 문제: 설명만 보고 블록을 순서대로 골라 코드 전체를 만든다.
 * - tokens: 정답 순서의 블록. 블록 앞의 공백·줄바꿈은 블록에 붙어 있다 (화면에서는 글자만 보인다)
 * - extra: 헷갈리게 섞어 둘 오답 블록
 * - alts: 정답으로 인정할 다른 코드 (공백은 무시하고 비교)
 */
export type Build = {
  kind: "build";
  ask: string;
  tokens: string[];
  extra: string[];
  why: string;
  alts: string[];
};

/** 블록 구분 기호. 코드에 쓰이지 않는 ¦ (U+00A6) */
export const SEP = "¦";

/**
 * 코드 만들기 문제를 짧게 쓰는 도우미.
 * code는 블록 사이를 ¦ 로 나눈 정답 코드: "for¦ i¦ in¦ range(3)¦:¦\n    print(i)"
 */
export const b = (ask: string, code: string, extra: string[], why: string, alts: string[] = []): Build => ({
  kind: "build",
  ask,
  tokens: code.split(SEP),
  extra,
  why,
  alts,
});

/**
 * "출력 맞히기" 문제: 코드 전체를 보고 실행 결과(또는 화면에 보이는 것)를 고른다.
 * - answer: 정답 출력. 여러 줄이면 \n 으로 잇는다
 * - wrong: 헷갈리는 오답 출력 (2~3개)
 */
export type Output = {
  kind: "output";
  ask: string;
  code: string;
  answer: string;
  wrong: string[];
  why: string;
};

/** 출력 맞히기 문제를 짧게 쓰는 도우미. ask는 같은 언어 안에서 겹치지 않게 짧은 설명을 붙인다 */
export const o = (ask: string, code: string, answer: string, wrong: string[], why: string): Output => ({
  kind: "output",
  ask,
  code,
  answer,
  wrong,
  why,
});

/**
 * "버그 찾기" 문제: 무엇이 잘못됐는지 설명을 읽고 고쳐야 할 줄 하나를 고른다.
 * - line: 틀린 줄 (0부터)
 * - fix: 그 줄을 이렇게 바꾸면 고쳐진다 (들여쓰기 포함)
 */
export type Bug = {
  kind: "bug";
  ask: string;
  code: string;
  line: number;
  fix: string;
  why: string;
};

/**
 * 버그 찾기 문제를 짧게 쓰는 도우미.
 * 틀린 줄 맨 앞에 ¦ 를 붙이고, fix에는 들여쓰기 없이 고친 줄만 쓴다: x("...", "a = 1\n¦print(b)", "print(a)", "...")
 */
export const x = (ask: string, code: string, fix: string, why: string): Bug => {
  const lines = code.split("\n");
  const line = lines.findIndex((l) => l.startsWith(SEP));
  const indent = lines[line]?.slice(1).match(/^\s*/)?.[0] ?? "";
  return { kind: "bug", ask, code: code.replace(SEP, ""), line, fix: indent + fix, why };
};
