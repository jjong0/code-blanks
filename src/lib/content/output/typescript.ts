import { o, type Output } from "../q";

/** 단계마다 4개 (레슨마다 하나씩, 빈칸 문제 뒤에 나온다) */
export const typescriptOutputs: Output[][] = [
  // 1단계 기본 타입
  [
    o("타입을 붙여도 계산은 그대로일까요?", "const price: number = 1000;\nconst qty: number = 3;\nconsole.log(price * qty);", "3000", ["1000 3", "number", "10003"], "타입은 검사용일 뿐 실행 결과를 바꾸지 않습니다."),
    o("문자열 배열을 이으면 무엇이 나올까요?", 'const tags: string[] = ["ts", "js"];\nconsole.log(tags.join("/"));', "ts/js", ["ts,js", "[ts, js]", "tsjs"], "join(\"/\")은 요소 사이에 / 를 넣어 하나로 잇습니다."),
    o("void 함수의 반환값은 무엇일까요?", 'function log(msg: string): void {\n  console.log(msg);\n}\nconst r = log("hi");\nconsole.log(r);', "hi\nundefined", ["hi\nvoid", "hi", "hi\nnull"], "아무것도 돌려주지 않는 함수를 부르면 undefined가 나옵니다."),
    o("튜플에서 값을 꺼내면 무엇이 나올까요?", 'const pair: [string, number] = ["민지", 20];\nconsole.log(pair[1] + 1);', "21", ["201", "민지1", "undefined"], "pair[1]은 number 20이라서 1을 더하면 21입니다."),
  ],
  // 2단계 객체와 유니언
  [
    o("선택 속성을 읽으면 무엇이 나올까요?", 'type User = { name: string; email?: string };\nconst u: User = { name: "민지" };\nconsole.log(u.email ?? "이메일 없음");', "이메일 없음", ["undefined", "\"\"", "null"], "넣지 않은 선택 속성은 undefined라서 ?? 의 오른쪽 값이 쓰입니다."),
    o("유니언 값을 좁히면 무엇이 나올까요?", 'function show(id: string | number) {\n  return typeof id === "string" ? id.toUpperCase() : id * 2;\n}\nconsole.log(show("ab"), show(5));', "AB 10", ["ab 10", "AB 5", "AB 55"], "문자열이면 대문자로, 숫자면 두 배로 바꿉니다."),
    o("리터럴 유니언으로 분기하면 무엇이 나올까요?", 'type Theme = "light" | "dark";\nconst t: Theme = "dark";\nconsole.log(t === "dark" ? "어두움" : "밝음");', "어두움", ["밝음", "dark", "true"], "t는 \"dark\"이므로 첫 번째 값이 나옵니다."),
    o("in 으로 좁히면 무엇이 나올까요?", 'type Cat = { meow: () => string };\ntype Dog = { bark: () => string };\nconst speak = (pet: Cat | Dog) => ("bark" in pet ? pet.bark() : pet.meow());\nconsole.log(speak({ bark: () => "멍" }));', "멍", ["야옹", "true", "undefined"], "\"bark\" in pet 이 참이면 Dog로 좁혀져 bark()를 부릅니다."),
  ],
  // 3단계 제네릭과 함수 타입
  [
    o("제네릭 함수는 무엇을 돌려줄까요?", "function first<T>(items: T[]): T | undefined {\n  return items[0];\n}\nconsole.log(first([7, 8, 9]));\nconsole.log(first([]));", "7\nundefined", ["7\nnull", "[7]\nundefined", "9\nundefined"], "빈 배열의 [0]은 undefined입니다. 그래서 반환 타입에 | undefined 를 붙였어요."),
    o("함수를 인자로 넘기면 무엇이 나올까요?", "const apply = (n: number, f: (x: number) => number) => f(n);\nconsole.log(apply(3, x => x * x));", "9", ["6", "3", "x * x"], "apply는 받은 함수 f에 3을 넣어 부릅니다. 3 * 3 = 9예요."),
    o("Record 객체를 돌면 무엇이 나올까요?", 'const scores: Record<string, number> = { a: 1, b: 2 };\nconsole.log(Object.keys(scores).length, scores.b);', "2 2", ["2 1", "1 2", "a b"], "키가 a, b 두 개이고 scores.b 는 2입니다."),
    o("제네릭 클래스에 넣고 꺼내면 무엇이 나올까요?", "class Box<T> {\n  constructor(public value: T) {}\n}\nconst box = new Box(\"선물\");\nconsole.log(box.value.length);", "2", ["1", "6", "undefined"], "public 매개변수는 같은 이름의 속성이 됩니다. \"선물\"은 글자 2개예요."),
  ],
  // 4단계 유틸리티 타입
  [
    o("Partial 객체를 합치면 무엇이 나올까요?", 'type User = { name: string; age: number };\nconst base: User = { name: "민지", age: 20 };\nconst patch: Partial<User> = { age: 21 };\nconsole.log({ ...base, ...patch }.age);', "21", ["20", "undefined", "2021"], "patch의 age가 base의 age를 덮어씁니다."),
    o("Omit 해도 실제 값은 어떻게 될까요?", 'type User = { name: string; pw: string };\nconst u: User = { name: "민지", pw: "1234" };\nconst safe: Omit<User, "pw"> = u;\nconsole.log(Object.keys(safe).length);', "2", ["1", "0", "TypeError"], "Omit은 타입만 바꿉니다. 같은 객체라서 실행하면 키가 그대로 2개예요."),
    o("Readonly 배열에서 새 배열을 만들면 무엇이 나올까요?", "const nums: readonly number[] = [3, 1, 2];\nconst sorted = [...nums].sort();\nconsole.log(sorted.join(\",\"), nums.join(\",\"));", "1,2,3 3,1,2", ["1,2,3 1,2,3", "3,1,2 3,1,2", "TypeError"], "복사본을 정렬했으므로 원래 배열은 그대로입니다."),
    o("keyof로 받은 키로 값을 꺼내면 무엇이 나올까요?", 'const user = { name: "민지", age: 20 };\nfunction get<K extends keyof typeof user>(k: K) {\n  return user[k];\n}\nconsole.log(get("age") + 1);', "21", ["201", "age1", "undefined"], "get(\"age\")는 숫자 20을 돌려주므로 1을 더하면 21입니다."),
  ],
  // 5단계 실전 패턴
  [
    o("as const 객체는 어떻게 출력될까요?", 'const config = { mode: "dark", size: 2 } as const;\nconsole.log(config.mode, config.size * 2);', "dark 4", ["\"dark\" 4", "dark 2", "mode 4"], "as const는 타입만 좁힙니다. 실행 결과는 보통 객체와 같아요."),
    o("타입 가드 함수로 거르면 무엇이 남을까요?", 'const isText = (x: unknown): x is string => typeof x === "string";\nconst mixed = [1, "a", 2, "b"];\nconsole.log(mixed.filter(isText).join(""));', "ab", ["12", "1a2b", "a"], "isText가 true인 문자열만 남겨 이으면 \"ab\"입니다."),
    o("판별 유니언을 switch로 처리하면 무엇이 나올까요?", 'type Shape = { kind: "circle"; r: number } | { kind: "square"; size: number };\nfunction area(s: Shape) {\n  switch (s.kind) {\n    case "circle": return 3 * s.r * s.r;\n    case "square": return s.size * s.size;\n  }\n}\nconsole.log(area({ kind: "square", size: 4 }));', "16", ["48", "8", "undefined"], "kind가 \"square\"이므로 size * size = 16입니다."),
    o("enum 값은 무엇으로 출력될까요?", "enum Level {\n  Low,\n  Mid,\n  High,\n}\nconsole.log(Level.High, Level[1]);", "2 Mid", ["High Mid", "3 Mid", "2 1"], "숫자 enum은 0부터 번호가 매겨지고, 번호로 이름을 거꾸로 찾을 수 있습니다."),
  ],
];
