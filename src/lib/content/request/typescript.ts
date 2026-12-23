import type { ClientRequest, RequestTest } from "../q";

const t = (name: string, args: unknown[], want: unknown, given?: string): RequestTest => ({ name, args, want, given });
/** 이 코드는 타입 검사를 통과해야 한다 */
const typed = (name: string, code: string): RequestTest => ({ name, args: [], want: null, type: { code, fails: false } });
/** 이 코드는 타입 오류가 나야 한다. 한 줄로 쓴다 */
const rejects = (name: string, code: string): RequestTest => ({ name, args: [], want: null, type: { code, fails: true } });

const status = (name: string, order: object, want: string) => t(name, [order], want, `describe(${JSON.stringify(order)})`);
type Result = { ok: true; config: object } | { ok: false; errors: string[] };
const config = (name: string, env: object, want: Result) =>
  t(name, [env, want.ok ? Object.keys(want.config) : []], want, `readConfig(${JSON.stringify(env)})`);

const cups = [
  { name: "접시", price: 9000 },
  { name: "머그컵", price: 12000 },
  { name: "원두", price: 7000 },
];
const CUPS = 'const items = [{ name: "접시", price: 9000 }, { name: "원두", price: 7000 }];\n';
const FORM = 'const form = { email: "a@b.kr", age: 20 };\n';

/** 클라이언트 요청: 여기 적힌 단계에서 블록으로 채우고, 다음 단계에서 직접 쓴다. 타입 검사도 채점에 들어간다 */
export const typescriptRequests: (ClientRequest | undefined)[] = [
  undefined,
  undefined,
  // 3단계 제네릭과 함수 타입
  {
    title: "어떤 표든 정렬하기",
    fn: "sortBy",
    unit: "",
    // 함수는 검사 자료로 보낼 수 없어서 이름으로 고르고, 원본이 바뀌었는지도 본다
    check: `(items, by, order) => {
      const how = { "이름 길이": (i) => i.name.length, "할인가": (i) => i.sale }[by] ?? by;
      const before = JSON.stringify(items);
      const result = order ? sortBy(items, how, order) : sortBy(items, how);
      if (JSON.stringify(items) !== before) return "원본 배열이 바뀌었어요";
      return result.map((i) => i.name);
    }`,
    sample: 'sortBy(products, "price"); // 가격이 낮은 것부터\nsortBy(members, "name");   // 이름 순서로',
    starter: "function sortBy(items, key) {\n  \n}\n",
    stages: [
      {
        say: "관리자 화면에 상품표, 회원표처럼 표가 많아요. 어떤 목록이든 항목 이름을 넘기면 그 값이 작은 것부터 정렬한 새 배열을 돌려주는 함수가 필요해요. 원본 배열은 그대로 두세요. 목록에 없는 항목 이름을 쓰면 실행하기 전에 타입 오류로 알려 줘야 해요.",
        tests: [
          t("가격이 낮은 것부터 정렬하기", [cups, "price"], ["원두", "접시", "머그컵"], '접시 9000, 머그컵 12000, 원두 7000을 "price"로 정렬'),
          t("이름으로 정렬하기", [cups, "name"], ["머그컵", "원두", "접시"], '접시, 머그컵, 원두를 "name"으로 정렬'),
          t("빈 목록은 빈 배열", [[], "price"], [], "빈 목록을 정렬"),
          typed("정렬한 뒤에도 원래 타입 유지하기", `${CUPS}const first: string = sortBy(items, "price")[0].name;`),
          rejects("없는 항목 이름은 타입 오류", 'sortBy([{ name: "접시", price: 9000 }], "prise");'),
          rejects("결과에서 없는 속성을 읽으면 타입 오류", 'sortBy([{ name: "접시", price: 9000 }], "price")[0].color;'),
        ],
        blocks: {
          code: "function sortBy<@@0@@>(items: T[], key: @@1@@): @@2@@ {\n  return @@3@@.sort((a, b) => {\n    if (a[key] === b[key]) return 0;\n    return a[key] < b[key] ? -1 : 1;\n  });\n}\n",
          answers: ["T", "keyof T", "T[]", "[...items]"],
          extra: ["T extends string", "string", "any[]", "items"],
        },
        hints: [
          "어떤 타입의 목록이 올지 모르니 타입 매개변수 T를 받고, items를 T[]로 적으세요.",
          "key가 T에 실제로 있는 이름만 되게 하려면 keyof T를 쓰세요.",
          "sort는 원본을 바꿔요. [...items]로 복사한 다음 정렬하세요.",
        ],
        answer: `function sortBy<T>(items: T[], key: keyof T): T[] {
  return [...items].sort((a, b) => {
    if (a[key] === b[key]) return 0;
    return a[key] < b[key] ? -1 : 1;
  });
}
`,
      },
      {
        say: '좋아요! 두 가지만 더 부탁드려요. 이름 길이처럼 표에 없는 값으로도 정렬하고 싶어요. 항목 이름 대신 "하나를 받아 글자나 숫자를 돌려주는 함수"도 넘길 수 있게 해 주세요. 그리고 세 번째 값으로 "asc"(작은 것부터)나 "desc"(큰 것부터)를 고르게 해 주세요. 안 넣으면 "asc"예요.',
        sample: 'sortBy(products, "price", "desc");\nsortBy(products, (p) => p.name.length);',
        tests: [
          t("큰 것부터 정렬하기", [cups, "price", "desc"], ["머그컵", "접시", "원두"], '"price", "desc"로 정렬'),
          t("함수로 정렬하기", [[{ name: "큰접시" }, { name: "컵" }, { name: "원두" }], "이름 길이"], ["컵", "원두", "큰접시"], "큰접시, 컵, 원두를 이름 길이로 정렬"),
          t("함수와 방향 함께 쓰기", [[{ name: "컵" }, { name: "큰접시" }, { name: "원두" }], "이름 길이", "desc"], ["큰접시", "원두", "컵"], '컵, 큰접시, 원두를 이름 길이, "desc"로 정렬'),
          typed("넘긴 함수에서 타입을 적지 않아도 되기", `${CUPS}sortBy(items, (i) => i.name.length, "desc");`),
          rejects("정해진 방향이 아니면 타입 오류", 'sortBy([{ price: 9000 }], "price", "down");'),
          rejects("비교할 수 없는 값을 돌려주는 함수는 타입 오류", "sortBy([{ price: 9000 }], (i) => [i.price]);"),
        ],
        blocks: {
          code: 'function sortBy<T>(items: T[], by: keyof T | (@@0@@), order: @@1@@ = "asc"): T[] {\n  const valueOf = (item: T) => (@@2@@ ? by(item) : item[by]);\n  const sign = @@3@@;\n\n  return [...items].sort((a, b) => {\n    const [x, y] = [valueOf(a), valueOf(b)];\n    if (x === y) return 0;\n    return x < y ? -sign : sign;\n  });\n}\n',
          answers: ["(item: T) => string | number", '"asc" | "desc"', 'typeof by === "function"', 'order === "asc" ? 1 : -1'],
          extra: ["(item: string) => T", "string", 'typeof by === "string"', 'order === "desc" ? 1 : -1'],
        },
        hints: [
          "두 가지를 다 받으려면 유니언을 쓰세요: keyof T | ((item: T) => string | number)",
          '방향은 string이 아니라 "asc" | "desc"로 적어야 다른 글자를 막을 수 있어요.',
          'typeof by === "function"으로 나누면, 그 안에서는 by를 함수로 부를 수 있어요.',
        ],
        answer: `function sortBy<T>(
  items: T[],
  by: keyof T | ((item: T) => string | number),
  order: "asc" | "desc" = "asc",
): T[] {
  const valueOf = (item: T) => (typeof by === "function" ? by(item) : item[by]);
  const sign = order === "asc" ? 1 : -1;

  return [...items].sort((a, b) => {
    const [x, y] = [valueOf(a), valueOf(b)];
    if (x === y) return 0;
    return x < y ? -sign : sign;
  });
}
`,
      },
      // 직접 쓸 때만 나오는 요구
      {
        say: "마지막이에요. 할인가가 없는 상품은 값이 null이거나 undefined예요. 이런 상품은 방향과 상관없이 맨 뒤로 보내 주세요. 넘기는 함수도 null이나 undefined를 돌려줄 수 있어요. 그리고 readonly 배열도 받을 수 있게 해 주세요.",
        sample: 'sortBy(products, (p) => p.sale, "desc"); // sale이 없으면 맨 뒤로',
        tests: [
          t("값이 없으면 맨 뒤로", [[{ name: "접시", sale: null }, { name: "컵", sale: 3000 }, { name: "원두", sale: 1000 }], "sale"], ["원두", "컵", "접시"], '접시 null, 컵 3000, 원두 1000을 "sale"로 정렬'),
          t("큰 것부터여도 맨 뒤로", [[{ name: "접시", sale: null }, { name: "컵", sale: 1000 }, { name: "원두", sale: 3000 }], "sale", "desc"], ["원두", "컵", "접시"], '접시 null, 컵 1000, 원두 3000을 "sale", "desc"로 정렬'),
          t("함수가 undefined를 돌려줘도 맨 뒤로", [[{ name: "접시" }, { name: "컵", sale: 0 }, { name: "원두", sale: 1000 }], "할인가", "desc"], ["원두", "컵", "접시"], '접시(할인가 없음), 컵 0, 원두 1000을 함수와 "desc"로 정렬'),
          typed("null을 돌려주는 함수도 받기", "const list = [{ sale: 1000 as number | null | undefined }];\nsortBy(list, (i) => i.sale);"),
          typed("readonly 배열도 받기", 'const list: readonly { price: number }[] = [{ price: 1 }];\nsortBy(list, "price");'),
        ],
        hints: [
          "readonly 배열은 T[]에 넣을 수 없어요. 매개변수를 readonly T[]로 바꾸면 두 가지를 다 받아요.",
          "값이 없는지는 방향(sign)을 곱하기 전에 먼저 확인해야 항상 맨 뒤로 가요.",
          "x == null은 null과 undefined를 함께 찾아요. 0은 값이 있는 것이니 !x를 쓰면 안 돼요.",
        ],
        answer: `type Value = string | number | null | undefined;

function sortBy<T>(
  items: readonly T[],
  by: keyof T | ((item: T) => Value),
  order: "asc" | "desc" = "asc",
): T[] {
  const valueOf = (item: T) => (typeof by === "function" ? by(item) : item[by]);
  const sign = order === "asc" ? 1 : -1;

  return [...items].sort((a, b) => {
    const [x, y] = [valueOf(a), valueOf(b)];
    if (x == null || y == null) return Number(x == null) - Number(y == null);
    if (x === y) return 0;
    return x < y ? -sign : sign;
  });
}
`,
      },
    ],
    outro: "표마다 따로 만들던 정렬 코드를 다 지웠어요. 이름을 잘못 써도 바로 알려 주니 편하네요!",
    review: [
      ["제네릭으로 타입 이어 주기", "any를 쓰면 무엇이든 받지만 결과의 타입도 사라집니다. T를 쓰면 넣은 타입이 그대로 나옵니다."],
      ["쓸 수 있는 값만 받기", 'keyof T와 "asc" | "desc"는 잘못 쓴 이름을 실행하기 전에 찾아 줍니다.'],
      ["typeof로 나눠 쓰기", "유니언으로 받은 값은 typeof로 확인한 다음부터 알맞은 타입으로 쓸 수 있습니다."],
    ],
  },
  // 4단계 유틸리티 타입
  {
    title: "입력칸 검사하기",
    fn: "validate",
    unit: "",
    check: `(values, kind, only) => {
      const email = (v) => (v.includes("@") ? null : "이메일을 확인해 주세요");
      const age = (v) => (v >= 14 ? null : "14살부터 가입할 수 있어요");
      const rules = {
        "가입": { email, age },
        "이메일만": { email },
        "비밀번호 확인": { again: (v, all) => (v === all.password ? null : "비밀번호가 달라요") },
        "규칙 여러 개": {
          password: [(v) => (v ? null : "비밀번호를 써 주세요"), (v) => (v.length >= 8 ? null : "8자 이상 써 주세요")],
          email,
        },
      }[kind];
      return only ? validate(values, rules, only) : validate(values, rules);
    }`,
    sample: 'validate(\n  { email: "abc", age: 20 },\n  { email: (v) => (v.includes("@") ? null : "이메일을 확인해 주세요") },\n);\n// { email: "이메일을 확인해 주세요" }',
    starter: "function validate(values, rules) {\n  \n}\n",
    stages: [
      {
        say: "가입 화면, 주문 화면에서 입력칸을 검사하는 함수가 필요해요. 첫 번째 값은 입력한 내용, 두 번째 값은 칸마다 정한 규칙이에요. 규칙은 그 칸의 값을 받아서, 괜찮으면 null을, 잘못됐으면 보여 줄 글을 돌려줘요. 잘못된 칸의 이름과 글만 담은 객체를 돌려주세요. 규칙이 없는 칸은 검사하지 않고, 없는 칸의 규칙을 쓰면 타입 오류가 나야 해요.",
        tests: [
          t("잘못된 칸만 담기", [{ email: "abc", age: 20 }, "가입"], { email: "이메일을 확인해 주세요" }, "이메일 abc, 나이 20"),
          t("여러 칸이 잘못되면 모두 담기", [{ email: "abc", age: 10 }, "가입"], { email: "이메일을 확인해 주세요", age: "14살부터 가입할 수 있어요" }, "이메일 abc, 나이 10"),
          t("모두 괜찮으면 빈 객체", [{ email: "a@b.kr", age: 20 }, "가입"], {}, "이메일 a@b.kr, 나이 20"),
          t("규칙이 없는 칸은 넘어가기", [{ email: "a@b.kr", age: 10 }, "이메일만"], {}, "나이 10, 이메일 규칙만 있음"),
          typed("규칙이 받는 값의 타입을 알아내기", `${FORM}validate(form, { email: (v) => v.trim() || null, age: (v) => v.toFixed() });`),
          rejects("없는 칸의 규칙은 타입 오류", "validate({ age: 20 }, { phone: () => null });"),
          rejects("오류 글이 없을 수도 있다고 알려 주기", "validate({ age: 20 }, {}).age.length;"),
        ],
        blocks: {
          code: "type Rules<T> = { [K in keyof T]?: (value: @@0@@) => string | null };\ntype Errors<T> = @@1@@;\n\nfunction validate<T extends object>(values: T, rules: Rules<T>): Errors<T> {\n  const errors: Errors<T> = {};\n  for (const key of Object.keys(rules) as @@2@@) {\n    const message = rules[key]?.(values[key]);\n    if (message) @@3@@;\n  }\n  return errors;\n}\n",
          answers: ["T[K]", "Partial<Record<keyof T, string>>", "(keyof T)[]", "errors[key] = message"],
          extra: ["T", "Record<keyof T, string>", "string[]", "errors[message] = key"],
        },
        hints: [
          "규칙의 타입은 매핑 타입으로 만들 수 있어요: { [K in keyof T]?: (value: T[K]) => string | null }",
          "결과에는 잘못된 칸만 있으니 모든 칸이 있을 수도, 없을 수도 있어요. Record에 Partial을 씌우세요.",
          "Object.keys는 string[]을 돌려줘요. as (keyof T)[]로 칸 이름이라고 알려 주세요.",
        ],
        answer: `type Rules<T> = { [K in keyof T]?: (value: T[K]) => string | null };
type Errors<T> = Partial<Record<keyof T, string>>;

function validate<T extends object>(values: T, rules: Rules<T>): Errors<T> {
  const errors: Errors<T> = {};
  for (const key of Object.keys(rules) as (keyof T)[]) {
    const message = rules[key]?.(values[key]);
    if (message) errors[key] = message;
  }
  return errors;
}
`,
      },
      {
        say: "비밀번호 확인 칸은 다른 칸과 비교해야 해요. 규칙의 두 번째 값으로 입력한 내용 전체를 넘겨 주세요. 규칙이 그 내용을 바꾸려고 하면 타입 오류가 나야 해요. 그리고 아직 쓰지 않은 칸까지 빨갛게 나와서 보기 안 좋아요. 세 번째 값으로 칸 이름 배열을 넘기면 그 칸만 검사해 주세요.",
        sample: 'validate(form, rules, ["email"]); // email만 검사',
        tests: [
          t("다른 칸과 비교하기", [{ password: "1234", again: "1235" }, "비밀번호 확인"], { again: "비밀번호가 달라요" }, "비밀번호 1234, 확인 1235"),
          t("고른 칸만 검사하기", [{ email: "abc", age: 10 }, "가입", ["age"]], { age: "14살부터 가입할 수 있어요" }, '이메일 abc, 나이 10, ["age"]만 검사'),
          t("빈 배열이면 아무것도 검사하지 않기", [{ email: "abc", age: 10 }, "가입", []], {}, "이메일 abc, 나이 10, []를 넘김"),
          t("고른 칸에 규칙이 없으면 넘어가기", [{ email: "abc", age: 10 }, "이메일만", ["age"]], {}, '이메일 규칙만 있고 ["age"]를 검사'),
          typed("규칙에서 다른 칸 읽기", `${FORM}validate(form, { email: (v, all) => (all.age.toFixed() ? null : v) }, ["email"]);`),
          rejects("규칙이 내용을 바꾸면 타입 오류", "validate({ age: 20 }, { age: (v, all) => ((all.age = 0), null) });"),
          rejects("없는 칸을 고르면 타입 오류", 'validate({ age: 20 }, {}, ["phone"]);'),
        ],
        blocks: {
          code: "type Rules<T> = {\n  [K in keyof T]?: (value: T[K], all: @@0@@) => string | null;\n};\ntype Errors<T> = Partial<Record<keyof T, string>>;\n\nfunction validate<T extends object>(values: T, rules: Rules<T>, only?: @@1@@): Errors<T> {\n  const errors: Errors<T> = {};\n  const keys = @@2@@ (Object.keys(rules) as (keyof T)[]);\n  for (const key of keys) {\n    const message = rules[key]?.(@@3@@);\n    if (message) errors[key] = message;\n  }\n  return errors;\n}\n",
          answers: ["Readonly<T>", "(keyof T)[]", "only ??", "values[key], values"],
          extra: ["T", "string[]", "only &&", "values, values[key]"],
        },
        hints: [
          "읽기만 하게 하려면 Readonly<T>를 쓰세요.",
          "세 번째 값의 타입은 칸 이름의 배열이에요: only?: (keyof T)[]",
          "only가 있으면 only를, 없으면 규칙이 있는 모든 칸을 돌면 돼요. ??를 쓰면 빈 배열도 그대로 지켜져요.",
        ],
        answer: `type Rules<T> = {
  [K in keyof T]?: (value: T[K], all: Readonly<T>) => string | null;
};
type Errors<T> = Partial<Record<keyof T, string>>;

function validate<T extends object>(values: T, rules: Rules<T>, only?: (keyof T)[]): Errors<T> {
  const errors: Errors<T> = {};
  const keys = only ?? (Object.keys(rules) as (keyof T)[]);
  for (const key of keys) {
    const message = rules[key]?.(values[key], values);
    if (message) errors[key] = message;
  }
  return errors;
}
`,
      },
      // 직접 쓸 때만 나오는 요구
      {
        say: "비밀번호는 규칙이 여러 개예요. 한 칸에 규칙 하나를 넘겨도 되고, 규칙 배열을 넘겨도 되게 해 주세요. 배열이면 앞에서부터 보다가 처음 걸린 글 하나만 담아 주세요.",
        sample: "validate(form, {\n  password: [notEmpty, atLeast8],\n  email: hasAt,\n});",
        tests: [
          t("처음 걸린 글만 담기", [{ password: "", email: "a@b.kr" }, "규칙 여러 개"], { password: "비밀번호를 써 주세요" }, "비밀번호 빈칸, 규칙 2개"),
          t("앞 규칙이 괜찮으면 다음 규칙 보기", [{ password: "1234", email: "a@b.kr" }, "규칙 여러 개"], { password: "8자 이상 써 주세요" }, "비밀번호 1234, 규칙 2개"),
          t("규칙 하나와 배열 함께 쓰기", [{ password: "12345678", email: "abc" }, "규칙 여러 개"], { email: "이메일을 확인해 주세요" }, "비밀번호 12345678, 이메일 abc"),
          typed("배열 안에서도 값의 타입 알아내기", `${FORM}validate(form, { age: [(v) => v.toFixed(), (v, all) => all.email] });`),
          rejects("배열 안의 규칙도 타입 맞추기", "validate({ age: 20 }, { age: [() => null, () => 1] });"),
        ],
        hints: [
          "규칙 하나의 타입에 이름을 붙이면 읽기 쉬워요: type Rule<T, K extends keyof T> = …",
          "규칙 칸의 타입은 Rule<T, K> | Rule<T, K>[]가 돼요.",
          "Array.isArray(rule) ? rule : [rule]로 항상 배열로 만든 다음, 처음 걸리면 break로 멈추세요.",
        ],
        answer: `type Rule<T, K extends keyof T> = (value: T[K], all: Readonly<T>) => string | null;
type Rules<T> = { [K in keyof T]?: Rule<T, K> | Rule<T, K>[] };
type Errors<T> = Partial<Record<keyof T, string>>;

function validate<T extends object>(values: T, rules: Rules<T>, only?: (keyof T)[]): Errors<T> {
  const errors: Errors<T> = {};
  const keys = only ?? (Object.keys(rules) as (keyof T)[]);

  for (const key of keys) {
    const rule = rules[key];
    if (!rule) continue;

    for (const check of Array.isArray(rule) ? rule : [rule]) {
      const message = check(values[key], values);
      if (message) {
        errors[key] = message;
        break;
      }
    }
  }
  return errors;
}
`,
      },
    ],
    outro: "가입 화면과 주문 화면에 같은 함수를 쓰게 됐어요. 칸 이름이 바뀌어도 바로 알 수 있네요. 고맙습니다!",
    review: [
      ["타입에서 타입 만들기", "입력 내용의 타입 T 하나로 규칙과 결과의 타입을 모두 만듭니다. 칸이 늘어나도 타입을 따로 고치지 않습니다."],
      ["없을 수 있는 것은 Partial로", "잘못된 칸만 담기므로 결과를 읽을 때 값이 없는 경우를 꼭 확인하게 됩니다."],
      ["약속을 타입으로 적기", "Readonly<T>를 쓰면 규칙이 입력 내용을 바꾸는 실수를 실행하기 전에 막습니다."],
    ],
  },
  // 5단계 실전 패턴
  {
    title: "배송 상태 안내",
    fn: "describe",
    unit: "",
    check: `(order) => {
      try { return describe(order); } catch (e) { return "오류: " + e.message; }
    }`,
    sample: 'describe({ status: "shipping", company: "빠른택배" });\n// "빠른택배에서 배송하고 있어요"',
    starter: "function describe(order) {\n  \n}\n",
    stages: [
      {
        say: "주문 상태를 손님에게 글로 보여 주고 싶어요. ready면 \"상품을 준비하고 있어요\", shipping이면 택배사 이름(company)을 넣어 \"빠른택배에서 배송하고 있어요\", done이면 지난 날수(days)를 넣어 \"2일 전에 도착했어요\"예요. 배송 중인데 택배사가 없는 주문은 타입 오류가 나야 해요. 모르는 상태가 들어오면 \"모르는 상태예요\"라는 오류를 던져 주세요.",
        tests: [
          status("준비 중", { status: "ready" }, "상품을 준비하고 있어요"),
          status("배송 중이면 택배사 넣기", { status: "shipping", company: "빠른택배" }, "빠른택배에서 배송하고 있어요"),
          status("도착했으면 날수 넣기", { status: "done", days: 2 }, "2일 전에 도착했어요"),
          status("모르는 상태면 오류 던지기", { status: "lost" }, "오류: 모르는 상태예요"),
          typed("날수는 숫자로 받기", 'describe({ status: "done", days: 2 });'),
          rejects("배송 중인데 택배사가 없으면 타입 오류", 'describe({ status: "shipping" });'),
          rejects("없는 상태는 타입 오류", 'describe({ status: "lost" });'),
        ],
        blocks: {
          code: 'type Order =\n  | { status: "ready" }\n  | { status: "shipping"; @@0@@ }\n  | { status: "done"; @@1@@ };\n\nfunction unknownStatus(order: never): never {\n  throw new Error("모르는 상태예요");\n}\n\nfunction describe(order: Order): string {\n  switch (@@2@@) {\n    case "ready":\n      return "상품을 준비하고 있어요";\n    case "shipping":\n      return @@3@@;\n    case "done":\n      return `${order.days}일 전에 도착했어요`;\n    default:\n      return unknownStatus(order);\n  }\n}\n',
          answers: ["company: string", "days: number", "order.status", "`${order.company}에서 배송하고 있어요`"],
          extra: ["company?: string", "days: string", "order", '"${order.company}에서 배송하고 있어요"'],
        },
        hints: [
          "상태마다 필요한 값이 달라요. 상태별 객체 타입을 | 로 이은 유니언을 만드세요.",
          "switch (order.status)로 나누면, 각 case 안에서는 그 상태에 있는 값만 읽을 수 있어요.",
          "모든 상태를 다뤘다면 default에 남는 타입은 never예요. never를 받는 함수로 오류를 던지면, 상태를 빠뜨렸을 때 타입 오류로 알려 줘요.",
        ],
        answer: `type Order =
  | { status: "ready" }
  | { status: "shipping"; company: string }
  | { status: "done"; days: number };

function unknownStatus(order: never): never {
  throw new Error("모르는 상태예요");
}

function describe(order: Order): string {
  switch (order.status) {
    case "ready":
      return "상품을 준비하고 있어요";
    case "shipping":
      return \`\${order.company}에서 배송하고 있어요\`;
    case "done":
      return \`\${order.days}일 전에 도착했어요\`;
    default:
      return unknownStatus(order);
  }
}
`,
      },
      {
        say: "취소된 주문도 보여 주세요. status는 canceled이고 이유(reason)가 함께 와요. soldOut이면 \"품절이라 취소됐어요\", customer면 \"요청하신 대로 취소했어요\"예요. 이유는 이 둘뿐이라 다른 값을 쓰면 타입 오류가 나야 해요.",
        sample: 'describe({ status: "canceled", reason: "soldOut" });\n// "품절이라 취소됐어요"',
        tests: [
          status("품절로 취소", { status: "canceled", reason: "soldOut" }, "품절이라 취소됐어요"),
          status("손님이 취소", { status: "canceled", reason: "customer" }, "요청하신 대로 취소했어요"),
          rejects("정해지지 않은 이유는 타입 오류", 'describe({ status: "canceled", reason: "bored" });'),
          rejects("취소인데 이유가 없으면 타입 오류", 'describe({ status: "canceled" });'),
        ],
        blocks: {
          code: 'const REASONS = {\n  soldOut: "품절이라 취소됐어요",\n  customer: "요청하신 대로 취소했어요",\n} as const;\n\ntype Order =\n  | { status: "ready" }\n  | { status: "shipping"; company: string }\n  | { status: "done"; days: number }\n  | { status: "canceled"; reason: @@0@@ };\n\nfunction unknownStatus(order: never): never {\n  throw new Error("모르는 상태예요");\n}\n\nfunction describe(order: Order): string {\n  switch (order.status) {\n    case "ready":\n      return "상품을 준비하고 있어요";\n    case "shipping":\n      return `${order.company}에서 배송하고 있어요`;\n    case "done":\n      return `${order.days}일 전에 도착했어요`;\n    case @@1@@:\n      return @@2@@;\n    default:\n      return unknownStatus(@@3@@);\n  }\n}\n',
          answers: ["keyof typeof REASONS", '"canceled"', "REASONS[order.reason]", "order"],
          extra: ["string", "typeof REASONS", "REASONS.reason", "order.reason"],
        },
        hints: [
          "이유와 글을 짝지은 객체를 만들어 두면 if를 여러 번 쓰지 않아도 돼요.",
          "keyof typeof REASONS는 객체에 적힌 이름만 허락하는 타입이에요.",
          "Order에 canceled를 넣고 case를 빠뜨리면 default에서 타입 오류가 나요. 그 오류를 따라 case를 추가하세요.",
        ],
        answer: `const REASONS = {
  soldOut: "품절이라 취소됐어요",
  customer: "요청하신 대로 취소했어요",
} as const;

type Order =
  | { status: "ready" }
  | { status: "shipping"; company: string }
  | { status: "done"; days: number }
  | { status: "canceled"; reason: keyof typeof REASONS };

function unknownStatus(order: never): never {
  throw new Error("모르는 상태예요");
}

function describe(order: Order): string {
  switch (order.status) {
    case "ready":
      return "상품을 준비하고 있어요";
    case "shipping":
      return \`\${order.company}에서 배송하고 있어요\`;
    case "done":
      return \`\${order.days}일 전에 도착했어요\`;
    case "canceled":
      return REASONS[order.reason];
    default:
      return unknownStatus(order);
  }
}
`,
      },
    ],
    outro: "상담 전화가 줄었어요. 상태가 늘어도 빠뜨린 곳을 바로 알려 준다니 든든하네요!",
    review: [
      ["있을 수 없는 값을 막기", "company를 선택 속성으로 두면 택배사 없는 배송도 만들 수 있습니다. 상태마다 타입을 나누면 그런 주문은 만들 수 없습니다."],
      ["빠뜨린 상태를 찾기", "default에서 never를 받는 함수를 부르면, 상태를 추가하고 case를 잊었을 때 타입 오류가 납니다."],
      ["값에서 타입 뽑기", "이유를 REASONS에만 적으면 타입은 저절로 따라옵니다. 같은 목록을 두 번 적지 않습니다."],
    ],
  },
];

/** 직접 쓰기 전용 요청. 블록으로 먼저 풀지 않고, 그 단계에서 배운 것으로 처음부터 쓴다 */
export const typescriptSolos: (ClientRequest | undefined)[] = [
  undefined,
  undefined,
  undefined,
  // 4단계 유틸리티 타입
  {
    title: "상품 등록과 수정",
    fn: "createProducts",
    unit: "",
    // 차례대로 불러 보고 돌려준 값을 모은다. 나중에 바뀌지 않게 바로 복사한다
    check: `(steps) => {
      const products = createProducts();
      return steps.map(([method, ...args]) => JSON.parse(JSON.stringify(products[method](...args) ?? null)));
    }`,
    sample: 'const products = createProducts();\nproducts.add({ name: "머그컵", price: 12000, stock: 3 });\n// { id: 1, name: "머그컵", price: 12000, stock: 3 }\nproducts.list(); // 등록한 상품 배열',
    starter: "type Product = {\n  id: number;\n  name: string;\n  price: number;\n  stock: number;\n};\n\nfunction createProducts() {\n  \n}\n",
    stages: [
      {
        say: "상품을 등록하고 보는 기능이 필요해요. createProducts()가 add와 list를 가진 객체를 돌려주면 돼요. add는 id를 뺀 상품을 받아서 1부터 차례로 id를 붙여 저장하고, 저장한 상품을 돌려줘요. list는 등록한 순서대로 배열을 돌려줘요. 등록할 때 id를 직접 넣거나 빠뜨린 칸이 있으면 타입 오류가 나야 해요.",
        tests: [
          t("등록하면 id 붙이기", [[["add", { name: "머그컵", price: 12000, stock: 3 }]]], [{ id: 1, name: "머그컵", price: 12000, stock: 3 }], "머그컵 등록"),
          t(
            "등록한 순서대로 보여 주기",
            [[["add", { name: "머그컵", price: 12000, stock: 3 }], ["add", { name: "원두", price: 7000, stock: 5 }], ["list"]]],
            [
              { id: 1, name: "머그컵", price: 12000, stock: 3 },
              { id: 2, name: "원두", price: 7000, stock: 5 },
              [
                { id: 1, name: "머그컵", price: 12000, stock: 3 },
                { id: 2, name: "원두", price: 7000, stock: 5 },
              ],
            ],
            "머그컵 등록 → 원두 등록 → list()",
          ),
          t("등록한 상품이 없으면 빈 배열", [[["list"]]], [[]], "바로 list()"),
          typed("돌려준 상품의 타입 알려 주기", 'const id: number = createProducts().add({ name: "컵", price: 1, stock: 1 }).id;\nconst name: string = createProducts().list()[0].name;'),
          rejects("id를 직접 넣으면 타입 오류", 'createProducts().add({ id: 7, name: "컵", price: 1, stock: 1 });'),
          rejects("빠뜨린 칸이 있으면 타입 오류", 'createProducts().add({ name: "컵", price: 1 });'),
        ],
        hints: [
          'id만 뺀 타입은 Omit<Product, "id">로 만들 수 있어요.',
          "함수 안에 상품 배열을 두고, add와 list가 그 배열을 함께 쓰게 하세요.",
          "배열의 타입을 const items: Product[] = []로 적어야 list가 돌려주는 타입도 정해져요.",
        ],
        answer: `type Product = {
  id: number;
  name: string;
  price: number;
  stock: number;
};

function createProducts() {
  const items: Product[] = [];

  return {
    add(input: Omit<Product, "id">): Product {
      const product = { ...input, id: items.length + 1 };
      items.push(product);
      return product;
    },
    list(): Product[] {
      return items;
    },
  };
}
`,
      },
      {
        say: "가격과 재고를 고치는 update를 추가해 주세요. 첫 번째 값은 id, 두 번째 값은 바꿀 칸만 담은 객체예요. 고친 상품을 돌려주고, 그 id가 없으면 undefined를 돌려주세요. id는 바꿀 수 없어야 해요. 그리고 누가 list로 받은 상품을 직접 고쳐서 문제가 됐어요. 그렇게 하면 타입 오류가 나게 해 주세요.",
        sample: "products.update(1, { price: 10000 });",
        tests: [
          t("바꿀 칸만 고치기", [[["add", { name: "머그컵", price: 12000, stock: 3 }], ["update", 1, { price: 10000 }]]], [{ id: 1, name: "머그컵", price: 12000, stock: 3 }, { id: 1, name: "머그컵", price: 10000, stock: 3 }], "머그컵(12000원)을 등록하고 가격을 10000으로 고침"),
          t(
            "고친 내용이 list에도 나오기",
            [[["add", { name: "머그컵", price: 12000, stock: 3 }], ["add", { name: "원두", price: 7000, stock: 5 }], ["update", 2, { stock: 0 }], ["list"]]],
            [
              { id: 1, name: "머그컵", price: 12000, stock: 3 },
              { id: 2, name: "원두", price: 7000, stock: 5 },
              { id: 2, name: "원두", price: 7000, stock: 0 },
              [
                { id: 1, name: "머그컵", price: 12000, stock: 3 },
                { id: 2, name: "원두", price: 7000, stock: 0 },
              ],
            ],
            "머그컵, 원두 등록 → 원두 재고를 0으로 고침 → list()",
          ),
          t("없는 id는 undefined", [[["update", 9, { price: 1 }]]], [null], "상품이 없는데 update(9, …)"),
          rejects("id를 바꾸면 타입 오류", "createProducts().update(1, { id: 2 });"),
          rejects("없을 수 있다고 알려 주기", "createProducts().update(1, { price: 1 }).name;"),
          rejects("list로 받은 상품을 고치면 타입 오류", "createProducts().list()[0].price = 0;"),
        ],
        hints: [
          'id를 뺀 다음 모두 선택으로 만드세요: Partial<Omit<Product, "id">>',
          "find로 상품을 찾고, 없으면 바로 return하세요. 찾았으면 Object.assign(찾은 상품, 바꿀 내용)으로 고칠 수 있어요.",
          "list가 돌려주는 타입을 Readonly<Product>[]로 적으면, 받은 쪽에서 값을 바꿀 수 없어요.",
        ],
        answer: `type Product = {
  id: number;
  name: string;
  price: number;
  stock: number;
};
type NewProduct = Omit<Product, "id">;

function createProducts() {
  const items: Product[] = [];

  return {
    add(input: NewProduct): Product {
      const product = { ...input, id: items.length + 1 };
      items.push(product);
      return product;
    },
    list(): Readonly<Product>[] {
      return items;
    },
    update(id: number, changes: Partial<NewProduct>): Product | undefined {
      const product = items.find((item) => item.id === id);
      return product && Object.assign(product, changes);
    },
  };
}
`,
      },
      {
        say: "화면마다 필요한 칸이 달라요. 칸 이름 배열을 넘기면 그 칸만 담은 상품 목록을 돌려주는 pick을 추가해 주세요. 고르지 않은 칸을 읽으면 타입 오류가 나야 해요.",
        sample: 'products.pick(["name", "price"]);\n// [{ name: "머그컵", price: 12000 }]',
        tests: [
          t(
            "고른 칸만 담기",
            [[["add", { name: "머그컵", price: 12000, stock: 3 }], ["add", { name: "원두", price: 7000, stock: 5 }], ["pick", ["name", "price"]]]],
            [
              { id: 1, name: "머그컵", price: 12000, stock: 3 },
              { id: 2, name: "원두", price: 7000, stock: 5 },
              [
                { name: "머그컵", price: 12000 },
                { name: "원두", price: 7000 },
              ],
            ],
            '머그컵, 원두 등록 → pick(["name", "price"])',
          ),
          t("상품이 없으면 빈 배열", [[["pick", ["name"]]]], [[]], '상품이 없는데 pick(["name"])'),
          typed("고른 칸의 타입 유지하기", 'const price: number = createProducts().pick(["name", "price"])[0].price;'),
          rejects("고르지 않은 칸을 읽으면 타입 오류", 'createProducts().pick(["name"])[0].price;'),
          rejects("없는 칸을 고르면 타입 오류", 'createProducts().pick(["color"]);'),
        ],
        hints: [
          "어떤 칸을 골랐는지 기억하려면 타입 매개변수가 필요해요: pick<K extends keyof Product>(keys: K[])",
          "돌려주는 타입은 Pick<Product, K>[]예요.",
          "빈 객체에 하나씩 담을 때는 const row = {} as Pick<Product, K>로 시작한 뒤 row[key] = item[key]로 채우세요.",
        ],
        answer: `type Product = {
  id: number;
  name: string;
  price: number;
  stock: number;
};
type NewProduct = Omit<Product, "id">;

function createProducts() {
  const items: Product[] = [];

  return {
    add(input: NewProduct): Product {
      const product = { ...input, id: items.length + 1 };
      items.push(product);
      return product;
    },
    list(): Readonly<Product>[] {
      return items;
    },
    update(id: number, changes: Partial<NewProduct>): Product | undefined {
      const product = items.find((item) => item.id === id);
      return product && Object.assign(product, changes);
    },
    pick<K extends keyof Product>(keys: K[]): Pick<Product, K>[] {
      return items.map((item) => {
        const row = {} as Pick<Product, K>;
        for (const key of keys) row[key] = item[key];
        return row;
      });
    },
  };
}
`,
      },
    ],
    outro: "등록, 수정, 목록 화면을 모두 이걸로 바꿨어요. 실수할 틈이 없네요. 고맙습니다!",
    review: [
      ["타입 하나에서 갈라 쓰기", "등록용과 수정용 타입을 Product에서 만들어 냅니다. 상품에 칸이 늘어도 한 곳만 고치면 됩니다."],
      ["바꿀 수 없다고 알려 주기", "Readonly는 실행할 때 막아 주지는 않지만, 실수로 고치는 코드를 쓰는 순간 알려 줍니다."],
      ["고른 만큼만 돌려주기", "K를 받아 Pick<Product, K>를 돌려주면, 화면에서 쓸 수 있는 칸이 타입에 그대로 드러납니다."],
    ],
  },
  // 5단계 실전 패턴
  {
    title: "환경 변수 읽기",
    fn: "readConfig",
    unit: "",
    // 요구가 늘면 config에 칸이 생기므로, 검사마다 봐야 할 칸만 비교한다
    check: `(env, keys) => {
      const result = readConfig(env);
      if (!result.ok) return result;
      return { ok: result.ok, config: Object.fromEntries(keys.map((k) => [k, result.config[k]])) };
    }`,
    sample: 'readConfig({ API_URL: "https://api.shop.kr", PORT: "8080" });\n// { ok: true, config: { apiUrl: "https://api.shop.kr", port: 8080 } }\nreadConfig({});\n// { ok: false, errors: ["API_URL이 없어요"] }',
    starter: "type Env = Record<string, string | undefined>;\n\nfunction readConfig(env: Env) {\n  \n}\n",
    stages: [
      {
        say: "서버를 켤 때 설정이 잘못되면 한참 뒤에야 알게 돼요. 환경 변수를 먼저 검사해 주세요. PORT는 숫자로 바꾸고, 없으면 3000을 써요. 숫자가 아니면 \"PORT는 숫자여야 해요\"예요. API_URL은 꼭 있어야 하고, 없으면 \"API_URL이 없어요\"예요. 빈 글자도 없는 것으로 봐 주세요. 다 괜찮으면 ok가 true이고 config에 port와 apiUrl을 담아요. 아니면 ok가 false이고 errors에 PORT, API_URL 순서로 모두 담아요.",
        tests: [
          config("모두 있으면 설정 돌려주기", { API_URL: "https://api.shop.kr", PORT: "8080" }, { ok: true, config: { port: 8080, apiUrl: "https://api.shop.kr" } }),
          config("PORT가 없으면 3000", { API_URL: "https://api.shop.kr" }, { ok: true, config: { port: 3000, apiUrl: "https://api.shop.kr" } }),
          config("PORT가 빈 글자여도 3000", { API_URL: "https://api.shop.kr", PORT: "" }, { ok: true, config: { port: 3000, apiUrl: "https://api.shop.kr" } }),
          config("API_URL이 없으면 오류", { PORT: "8080" }, { ok: false, errors: ["API_URL이 없어요"] }),
          config("오류를 모두 모으기", { PORT: "팔천", API_URL: "" }, { ok: false, errors: ["PORT는 숫자여야 해요", "API_URL이 없어요"] }),
          typed("ok를 확인하면 config 읽기", "const r = readConfig({});\nif (r.ok) r.config.port.toFixed() + r.config.apiUrl.trim();\nelse r.errors[0].trim();"),
          rejects("ok를 확인하지 않으면 타입 오류", "readConfig({}).config.port;"),
        ],
        hints: [
          "결과를 두 가지로 나눈 타입을 먼저 쓰세요: { ok: true; config: Config } | { ok: false; errors: string[] }",
          "env.PORT || \"3000\"은 undefined와 빈 글자를 함께 처리해요. Number로 바꾼 뒤 Number.isNaN으로 확인하세요.",
          "apiUrl이 있는지 if로 확인해야 string으로 좁혀져요. 마지막에 if (!apiUrl || errors.length > 0)로 실패를 먼저 돌려보내세요.",
        ],
        answer: `type Env = Record<string, string | undefined>;
type Config = { port: number; apiUrl: string };
type Result = { ok: true; config: Config } | { ok: false; errors: string[] };

function readConfig(env: Env): Result {
  const errors: string[] = [];

  const port = Number(env.PORT || "3000");
  if (Number.isNaN(port)) errors.push("PORT는 숫자여야 해요");

  const apiUrl = env.API_URL;
  if (!apiUrl) errors.push("API_URL이 없어요");

  if (!apiUrl || errors.length > 0) return { ok: false, errors };
  return { ok: true, config: { port, apiUrl } };
}
`,
      },
      {
        say: "MODE도 읽어서 config.mode에 담아 주세요. dev, test, prod 중 하나이고, 없으면 dev예요. 다른 값이면 \"MODE는 dev, test, prod 중 하나여야 해요\"를 errors 맨 뒤에 담아 주세요. config.mode를 production처럼 없는 값과 비교하면 타입 오류가 나야 해요.",
        tests: [
          config("MODE 읽기", { API_URL: "https://api.shop.kr", MODE: "prod" }, { ok: true, config: { port: 3000, apiUrl: "https://api.shop.kr", mode: "prod" } }),
          config("정해지지 않은 MODE는 오류", { API_URL: "https://api.shop.kr", MODE: "production" }, { ok: false, errors: ["MODE는 dev, test, prod 중 하나여야 해요"] }),
          config("MODE 오류는 맨 뒤에", { MODE: "real" }, { ok: false, errors: ["API_URL이 없어요", "MODE는 dev, test, prod 중 하나여야 해요"] }),
          typed("mode의 타입을 세 값으로 정하기", 'const r = readConfig({});\nif (r.ok) { const mode: "dev" | "test" | "prod" = r.config.mode; }'),
          rejects("없는 값과 비교하면 타입 오류", 'const r = readConfig({}); if (r.ok && r.config.mode === "production") {}'),
        ],
        hints: [
          'const MODES = ["dev", "test", "prod"] as const로 적으면, (typeof MODES)[number]로 타입을 뽑을 수 있어요.',
          "MODES.find((m) => m === 값)은 찾으면 그 값을 정확한 타입으로, 못 찾으면 undefined를 돌려줘요.",
          "성공을 돌려주기 전에 mode가 undefined가 아닌지도 확인해야 타입이 좁혀져요.",
        ],
        answer: `const MODES = ["dev", "test", "prod"] as const;

type Env = Record<string, string | undefined>;
type Config = { port: number; apiUrl: string; mode: (typeof MODES)[number] };
type Result = { ok: true; config: Config } | { ok: false; errors: string[] };

function readConfig(env: Env): Result {
  const errors: string[] = [];

  const port = Number(env.PORT || "3000");
  if (Number.isNaN(port)) errors.push("PORT는 숫자여야 해요");

  const apiUrl = env.API_URL;
  if (!apiUrl) errors.push("API_URL이 없어요");

  const mode = MODES.find((m) => m === (env.MODE || "dev"));
  if (!mode) errors.push("MODE는 dev, test, prod 중 하나여야 해요");

  if (!apiUrl || !mode || errors.length > 0) return { ok: false, errors };
  return { ok: true, config: { port, apiUrl, mode } };
}
`,
      },
      {
        say: "마지막으로 FEATURES예요. {\"chat\":true}처럼 이름마다 true나 false가 든 객체를 JSON 글자로 적어 둬요. 읽어서 config.features에 담고, 없으면 빈 객체를 써 주세요. JSON이 깨졌거나, 객체가 아니거나, true와 false가 아닌 값이 있으면 \"FEATURES를 읽을 수 없어요\"를 errors 맨 뒤에 담아 주세요.",
        sample: 'readConfig({ API_URL: "…", FEATURES: \'{"chat":true}\' });',
        tests: [
          config("FEATURES 읽기", { API_URL: "https://api.shop.kr", FEATURES: '{"chat":true,"gift":false}' }, { ok: true, config: { port: 3000, apiUrl: "https://api.shop.kr", mode: "dev", features: { chat: true, gift: false } } }),
          config("깨진 JSON은 오류", { API_URL: "https://api.shop.kr", FEATURES: "{chat" }, { ok: false, errors: ["FEATURES를 읽을 수 없어요"] }),
          config("true, false가 아닌 값은 오류", { API_URL: "https://api.shop.kr", FEATURES: '{"chat":"yes"}' }, { ok: false, errors: ["FEATURES를 읽을 수 없어요"] }),
          config("null은 객체가 아니라서 오류", { API_URL: "https://api.shop.kr", FEATURES: "null" }, { ok: false, errors: ["FEATURES를 읽을 수 없어요"] }),
          config("배열도 오류", { API_URL: "https://api.shop.kr", FEATURES: "[true]" }, { ok: false, errors: ["FEATURES를 읽을 수 없어요"] }),
          typed("features의 타입 알려 주기", "const r = readConfig({});\nif (r.ok) { const chat: boolean = r.config.features.chat; }"),
          rejects("true, false가 아닌 타입으로 쓰면 타입 오류", "const r = readConfig({}); if (r.ok) r.config.features.chat.trim();"),
        ],
        hints: [
          "JSON.parse의 결과를 unknown으로 받으면, 확인하지 않고 쓰는 실수를 타입이 막아 줘요.",
          "typeof null도 \"object\"예요. null과 배열(Array.isArray)을 따로 걸러야 해요.",
          "value is Record<string, boolean>을 돌려주는 확인 함수를 만들고, Object.values(값).every로 모든 값이 boolean인지 보세요.",
        ],
        answer: `const MODES = ["dev", "test", "prod"] as const;

type Env = Record<string, string | undefined>;
type Features = Record<string, boolean>;
type Config = { port: number; apiUrl: string; mode: (typeof MODES)[number]; features: Features };
type Result = { ok: true; config: Config } | { ok: false; errors: string[] };

function isFeatures(value: unknown): value is Features {
  if (typeof value !== "object" || value === null || Array.isArray(value)) return false;
  return Object.values(value).every((v) => typeof v === "boolean");
}

function readFeatures(text: string): Features | null {
  try {
    const value: unknown = JSON.parse(text);
    return isFeatures(value) ? value : null;
  } catch {
    return null;
  }
}

function readConfig(env: Env): Result {
  const errors: string[] = [];

  const port = Number(env.PORT || "3000");
  if (Number.isNaN(port)) errors.push("PORT는 숫자여야 해요");

  const apiUrl = env.API_URL;
  if (!apiUrl) errors.push("API_URL이 없어요");

  const mode = MODES.find((m) => m === (env.MODE || "dev"));
  if (!mode) errors.push("MODE는 dev, test, prod 중 하나여야 해요");

  const features = readFeatures(env.FEATURES || "{}");
  if (!features) errors.push("FEATURES를 읽을 수 없어요");

  if (!apiUrl || !mode || !features || errors.length > 0) return { ok: false, errors };
  return { ok: true, config: { port, apiUrl, mode, features } };
}
`,
      },
    ],
    outro: "이제 설정이 틀리면 서버를 켜자마자 알 수 있어요. 새로 온 동료들도 금방 고치네요!",
    review: [
      ["성공과 실패를 타입으로 나누기", "ok를 확인해야만 config를 읽을 수 있어서, 실패한 경우를 빼먹을 수 없습니다."],
      ["바깥 데이터는 unknown으로", "JSON.parse의 결과를 as로 단언하면 타입만 맞고 실제 값은 틀릴 수 있습니다. unknown으로 받고 직접 확인합니다."],
      ["오류를 한꺼번에 알려 주기", "하나 고치고 다시 켜 보는 일을 반복하지 않게, 잘못된 설정을 모두 모아 돌려줍니다."],
    ],
  },
];
