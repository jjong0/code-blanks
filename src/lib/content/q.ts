// 문제 데이터의 타입과 짧게 쓰기 위한 도우미 (content 파일들이 lessons.ts를 순환 참조하지 않도록 분리)
export type Answer = string | string[];

export type Question = {
  ask: string;
  code: string;
  answers: Answer[];
  bank: string[];
  why: string;
};

export type Tier = { title: string; questions: Question[] };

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
