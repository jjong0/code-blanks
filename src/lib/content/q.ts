// 문제 데이터의 타입과 짧게 쓰기 위한 도우미 (content 파일들이 lessons.ts를 순환 참조하지 않도록 분리)
export type Answer = string | string[];

export type Question = {
  ask: string;
  code: string;
  answers: Answer[];
  bank: string[];
  why: string;
};

/** 유닛의 주제와 한 줄 설명 */
export type Unit = [title: string, desc: string];

export type Tier = { title: string; units: Unit[]; questions: Question[]; builds?: Build[]; outputs?: Output[]; bugs?: Bug[]; more?: LessonItem[][]; task?: Task; request?: ClientRequest; writing?: ClientRequest; solo?: ClientRequest };

/** 레슨에 나오는 문제 하나 (실무 과제에만 나오는 방법 고르기는 빼고) */
export type LessonItem = Question | Output | Bug | Build;

export type Language = {
  name: string;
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

/**
 * "방법 고르기" 문제: 상황에 맞는 방법을 고른다. 정답은 늘 첫 번째 보기 (화면에서는 섞인다)
 * - note: 채점 뒤 보기마다 보여 주는 코드 리뷰 (왜 좋은지, 어떤 문제가 생기는지)
 */
export type Pick = {
  kind: "pick";
  ask: string;
  options: { label: string; code: string; note: string }[];
  why: string;
};

/** 방법 고르기 문제를 짧게 쓰는 도우미 */
export const p = (ask: string, options: Pick["options"], why: string): Pick => ({ kind: "pick", ask, options, why });

/** 동료가 보낸 메시지 */
export type Say = { who: string; text: string };

/**
 * 실무 과제: 업무 요청을 받고, 문제를 하나씩 풀며 코드 하나를 완성한다.
 * - steps: say는 그 문제 앞에 도착하는 메시지 (추가 요청, 버그 제보)
 * - code: 다 풀면 보여 줄 완성 코드
 */
export type Task = {
  title: string;
  brief: Say;
  /** file: 편집기 탭의 파일 이름. 언어의 기본 파일이 아닐 때만 쓴다 */
  steps: { say?: Say; file?: string; item: Question | Output | Bug | Build | Pick }[];
  code: string;
  outro: Say;
};

/** 방법 고르기의 보기 하나: 이름, 코드, 코드 리뷰 */
export const w = (label: string, code: string, note: string) => ({ label, code, note });

/** 동료가 보낸 메시지 하나 */
export const m = (who: string, text: string): Say => ({ who, text });

/**
 * 요청 검사 하나: args를 넣어 실행한 결과가 want와 같아야 한다. given은 틀렸을 때 args 대신 보여 줄 상황 설명.
 * type이 있으면 실행하지 않고 타입만 본다 (TypeScript): code가 타입 검사를 통과해야 하고, fails면 반대로 타입 오류가 나야 한다
 */
export type RequestTest = { name: string; given?: string; args: unknown[]; want: unknown; type?: { code: string; fails: boolean }; blanks?: number[] };

/** notes: 실행하지 않고 비교해서 채점하는 요청에만 있다 (src/lib/content/request/compared.ts) */
export type RequestBlocks = { code: string; answers: string[]; extra: string[]; notes?: Record<string, [blank: number | number[], why: string]> };

/**
 * 클라이언트 요청: 한 단계에서 블록으로 채우고(tier.request), 다음 단계에서 같은 요청을 직접 쓴다(tier.writing).
 * 블록 없이 처음부터 직접 쓰는 요청(tier.solo)도 있다.
 * 실행 결과로 채점하고, 다 맞으면 다음 요구가 온다.
 * - file: 언어의 기본 파일이 아닌 곳에 쓰는 코드일 때
 * - fn: 검사가 부르는 함수 이름, unit: 숫자 결과 뒤에 붙일 말
 * - check: 함수에 값을 바로 넣어 볼 수 없을 때(비동기, 객체를 돌려주는 함수) 검사하는 코드. fn을 부르고 비교할 값을 돌려준다. JavaScript 함수이고, Python 요청에서는 check 함수를 만드는 Python 코드다. React 요청에서는 첫 값으로 화면을 다루는 도구(src/lib/react-harness.ts의 ui)를 받는다
 * - preview: React 요청에서 눌러 볼 화면에 넘길 props를 만드는 JavaScript 코드
 * - sample: 함수를 어떻게 부르는지 보여 주는 코드
 * - stages: 뒤로 갈수록 요구가 더해진다. 앞 요구의 검사도 계속 통과해야 한다
 * - blocks: 블록으로 채울 때의 뼈대 코드. 빈칸 @@n@@, 정답 블록, 오답 블록 (화면에서는 섞인다). 없는 요구는 직접 쓸 때만 나온다
 * - hints: 하나씩 열어 본다. answer는 그 요구까지 맞춘 모범 코드
 */
export type ClientRequest = {
  title: string;
  file?: string;
  fn: string;
  unit: string;
  check?: string;
  preview?: string;
  sample: string;
  starter: string;
  stages: { say: string; sample?: string; tests: RequestTest[]; blocks?: RequestBlocks; hints: string[]; answer: string }[];
  outro: string;
  review: [title: string, desc: string][];
};
