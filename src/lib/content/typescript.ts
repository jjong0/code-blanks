import { q, type Language } from "./q";

export const typescript: Language = {
  name: "TypeScript",
  ext: "ts",
  file: "types.ts",
  color: "#2f6fc2",
  topics: "기본 타입부터 유틸리티 타입까지",
  tiers: [
    {
      title: "기본 타입",
      questions: [
        q("age에 number 타입을 붙이세요", "let age@@0@@ number = 20;", [":"], [":", "=", "as", "->"], "변수 이름 뒤에 : 타입 을 씁니다."),
        q("문자열 배열 타입을 지정하세요", 'const names: @@0@@[] = ["민수", "지아"];', ["string"], ["string", "str", "text", "char"], "TypeScript의 문자열 타입은 소문자 string 입니다."),
        q("함수가 number를 돌려준다고 적으세요", "function add(a: number, b: number)@@0@@ number {\n  return a + b;\n}", [":"], [":", "=>", "->", "as"], "반환 타입은 매개변수 괄호 뒤에 : 타입 으로 씁니다."),
        q("아무것도 돌려주지 않는 함수", "function log(msg: string): @@0@@ {\n  console.log(msg);\n}", ["void"], ["void", "null", "never", "undefined"], "돌려주는 값이 없는 함수의 반환 타입은 void 입니다."),
        q("어떤 값인지 모르지만 검사 없이 쓰지 못하게 하세요", "let data: @@0@@ = JSON.parse(text);", ["unknown"], ["unknown", "any", "object", "never"], "unknown은 쓰기 전에 타입을 확인하게 강제합니다. any는 검사를 아예 끕니다."),
        q("[숫자, 문자열] 순서가 정해진 튜플", 'const point: [number, @@0@@] = [10, "A"];', ["string"], ["string", "number", "any", "char"], "튜플은 자리마다 타입이 정해진 배열입니다."),
      ],
    },
    {
      title: "객체와 유니언",
      questions: [
        q("name은 필수, age는 선택 속성으로 만드세요", "interface User {\n  name@@0@@ string;\n  age@@1@@ number;\n}", [":", "?:"], [":", "?:", "=", "!:"], "속성 이름 뒤에 ? 를 붙이면 선택 속성이 됩니다."),
        q('Status는 "on" 또는 "off"만 될 수 있어요', 'type Status = "on" @@0@@ "off";', ["|"], ["|", "&", "||", "or"], "| 는 유니언 타입, & 는 교차 타입입니다."),
        q("문자열이나 숫자인 ID 타입에 이름을 붙이세요", "@@0@@ ID = string | number;", ["type"], ["type", "interface", "let", "alias"], "type 별칭은 유니언처럼 어떤 타입에도 이름을 붙일 수 있습니다."),
        q("apiUrl을 만든 뒤에는 바꾸지 못하게 하세요", "interface Config {\n  @@0@@ apiUrl: string;\n}", ["readonly"], ["readonly", "const", "final", "static"], "속성 앞의 readonly는 다시 할당하지 못하게 합니다."),
        q("Red, Green 두 값을 가진 열거형", "@@0@@ Color {\n  Red,\n  Green,\n}", ["enum"], ["enum", "type", "const", "union"], "enum은 이름 붙은 상수 묶음을 만듭니다."),
        q("User의 속성에 role까지 모두 가진 타입", 'type Admin = User @@0@@ { role: "admin" };', ["&"], ["&", "|", "+", "extends"], "& (교차 타입)은 두 타입의 속성을 모두 가집니다."),
      ],
    },
    {
      title: "제네릭과 함수 타입",
      questions: [
        q("어떤 타입의 배열이든 첫 요소를 돌려주는 함수", "function first<@@0@@>(arr: T[]): T {\n  return arr[0];\n}", ["T"], ["T", "any", "U", "unknown"], "제네릭 타입 매개변수 T를 선언해야 arr: T[] 에서 쓸 수 있습니다."),
        q("숫자 배열을 제네릭 문법으로 쓰세요", "const ids: @@0@@<number> = [1, 2, 3];", ["Array"], ["Array", "List", "Set", "Tuple"], "Array<number> 는 number[] 와 같은 뜻입니다."),
        q("Event를 받아 아무것도 돌려주지 않는 함수 타입", "type Handler = (e: Event) @@0@@ void;", ["=>"], ["=>", ":", "->", "returns"], "함수 타입은 (매개변수) => 반환타입 으로 씁니다."),
        q("length 속성이 있는 타입만 받게 제한하세요", "function len<T @@0@@ { length: number }>(x: T) {\n  return x.length;\n}", ["extends"], ["extends", "implements", "is", ":"], "제네릭 제약은 T extends 조건 으로 씁니다."),
        q("input을 number 타입으로 단언하세요", "const n = input @@0@@ number;", ["as"], ["as", "is", "to", "<>"], '타입 단언은 "값 as 타입"으로 씁니다.'),
        q("key는 obj에 실제로 있는 키만 되게 하세요", "function get<T, K extends @@0@@ T>(obj: T, key: K) {\n  return obj[key];\n}", ["keyof"], ["keyof", "typeof", "in", "of"], 'keyof T 는 T의 키 이름들의 유니언("name" | "age" …)입니다.'),
      ],
    },
    {
      title: "유틸리티 타입",
      questions: [
        q("User의 속성을 일부만 받아도 되게 하세요", "function update(user: @@0@@<User>) {}", ["Partial"], ["Partial", "Required", "Pick", "Readonly"], "Partial<T> 는 모든 속성을 선택 속성으로 바꿉니다."),
        q("Post에서 title과 date만 골라 쓰세요", 'type Preview = @@0@@<Post, "title" | "date">;', ["Pick"], ["Pick", "Omit", "Partial", "Record"], "Pick<T, 키> 는 고른 속성만 남깁니다."),
        q("새 사용자에는 id가 없게 하세요", 'type NewUser = @@0@@<User, "id">;', ["Omit"], ["Omit", "Pick", "Exclude", "Partial"], "Omit<T, 키> 는 그 속성을 뺀 타입입니다."),
        q("문자열 키, 숫자 값을 가진 객체 타입", "const scores: @@0@@<string, number> = {};", ["Record"], ["Record", "Map", "Object", "Dict"], "Record<키, 값> 은 키와 값 타입이 정해진 객체입니다."),
        q("config 값에서 타입을 그대로 뽑으세요", "const config = { port: 3000 };\ntype Config = @@0@@ config;", ["typeof"], ["typeof", "keyof", "type", "infer"], "타입 자리의 typeof는 값의 타입을 가져옵니다."),
        q("이 함수가 참이면 x가 string이라고 알려 주세요", 'function isString(x: unknown): x @@0@@ string {\n  return typeof x === "string";\n}', ["is"], ["is", "as", "extends", "==="], "x is string 같은 반환 타입을 타입 가드라고 합니다."),
      ],
    },
    {
      title: "실전 패턴",
      questions: [
        q("사용자 배열을 비동기로 돌려주는 함수", "async function load(): @@0@@<User[]> {\n  const res = await fetch(\"/api/users\");\n  return res.json();\n}", ["Promise"], ["Promise", "Async", "Future", "Array"], "async 함수의 반환 타입은 항상 Promise<T> 입니다."),
        q("Button의 props 타입을 바로 적으세요", "function Button({ label }: @@0@@ label: string @@1@@) {\n  return label;\n}", ["{", "}"], ["{", "}", "(", ")"], "객체 타입은 { 속성: 타입 } 으로 씁니다."),
        q("타입은 검사하되 추론된 값 타입은 유지하세요", 'const routes = { home: "/" } @@0@@ Record<string, string>;', ["satisfies"], ["satisfies", "as", "is", "extends"], "satisfies는 조건에 맞는지만 검사하고, as처럼 타입을 덮어쓰지 않습니다."),
        q('배열을 "s" | "m" | "l" 그대로의 읽기 전용 값으로', 'const sizes = ["s", "m", "l"] as @@0@@;', ["const"], ["const", "readonly", "final", "enum"], "as const는 값을 가장 좁은 리터럴 타입으로, 읽기 전용으로 고정합니다."),
        q("kind로 어떤 도형인지 좁히세요", 'type Shape =\n  | { kind: "circle"; r: number }\n  | { kind: "square"; size: number };\n\nif (shape.@@0@@ === "circle") {\n  area = Math.PI * shape.r ** 2;\n}', ["kind"], ["kind", "type", "r", "shape"], "공통 속성(kind)으로 유니언을 구분하는 것을 판별 유니언이라 합니다."),
        q("이 요소가 절대 null이 아니라고 알려 주세요", 'const el = document.getElementById("app")@@0@@;', ["!"], ["!", "?", "?.", "as"], "끝의 ! 는 null이 아니라고 단언합니다. 확실할 때만 쓰세요."),
      ],
    },
  ],
};
