import { x, type Bug } from "../q";

/** 단계마다 4개 (레슨마다 하나씩, 출력 맞히기 뒤에 나온다). 틀린 줄 맨 앞에 ¦ */
export const typescriptBugs: Bug[][] = [
  // 1단계 기본 타입
  [
    x("나이를 숫자로 담아야 하는데 타입 오류가 나요", 'const name: string = "민지";\n¦const age: string = 20;\nconsole.log(name, age + 1);', "const age: number = 20;", "20은 숫자이므로 타입도 number여야 합니다."),
    x("점수 배열에 70점을 넣는데 타입 오류가 나요", 'const scores: number[] = [90, 80];\n¦scores.push("70");\nconsole.log(scores.length);', "scores.push(70);", 'number[]에는 숫자만 넣을 수 있습니다. "70"은 문자열이에요.'),
    x("인사말을 돌려줘야 하는데 타입 오류가 나요", 'function greet(name: string): string {\n¦  return name.length;\n}\nconsole.log(greet("민지"));', "return `안녕, ${name}`;", "반환 타입이 string인데 숫자를 돌려주고 있습니다."),
    x("HI가 나와야 하는데 value가 unknown이라는 타입 오류가 나요", 'const value: unknown = "hi";\nconst label = "인사";\nconsole.log(label);\n¦console.log(value.toUpperCase());', 'if (typeof value === "string") console.log(value.toUpperCase());', "unknown은 무엇인지 확인하기 전에는 쓸 수 없습니다. any로 바꾸지 말고 확인하세요."),
  ],
  // 2단계 객체와 유니언
  [
    x("User에는 나이가 꼭 있어야 해서 타입 오류가 나요", 'type User = { name: string; age: number };\n¦const user: User = { name: "민지" };\nconsole.log(user.name, user.age);', 'const user: User = { name: "민지", age: 20 };', "age는 선택 속성(?)이 아니라서 빠뜨리면 오류입니다."),
    x("S, M, L만 쓸 수 있는데 타입 오류가 나요", 'type Size = "S" | "M" | "L";\nconst top: Size = "M";\n¦const pants: Size = "XL";\nconsole.log(top, pants);', 'const pants: Size = "L";', '"XL"은 Size 유니언에 없는 값입니다.'),
    x("문자열이면 글자 수를 돌려줘야 하는데 타입 오류가 나요", 'function size(v: string | number): number {\n¦  if (typeof v === "number") {\n    return v.length;\n  }\n  return v;\n}\nconsole.log(size("abc"));', 'if (typeof v === "string") {', "length는 문자열에만 있습니다. string으로 좁혀야 해요."),
    x("관리자를 만드는데 name이 없다는 타입 오류가 나요", 'interface User { name: string }\ninterface Admin extends User { role: string }\n\n¦const a: Admin = { role: "편집" };\nconsole.log(a.role);', 'const a: Admin = { name: "민지", role: "편집" };', "extends로 물려받은 속성도 모두 채워야 합니다."),
  ],
  // 3단계 제네릭과 함수 타입
  [
    x("마지막 값 3이 나와야 하는데 1이 나와요", "function last<T>(items: T[]): T {\n¦  return items[0];\n}\nconsole.log(last([1, 2, 3]));", "return items[items.length - 1];", "items[0]은 첫 번째 값입니다. 타입은 맞아도 동작이 틀릴 수 있어요."),
    x("length가 있는 값만 받아야 하는데 타입 오류가 나요", '¦function size<T>(value: T) {\n  return value.length;\n}\nconsole.log(size("abc"));', "function size<T extends { length: number }>(value: T) {", "T에 아무 조건이 없으면 length가 있는지 알 수 없습니다. extends로 제한하세요."),
    x("숫자를 돌려주는 함수를 넘겨야 하는데 타입 오류가 나요", "const run = (fn: (n: number) => number) => fn(3);\n¦const result = run((n) => String(n));\nconsole.log(result);", "const result = run((n) => n * 2);", "run은 숫자를 돌려주는 함수를 받는데 문자열을 돌려주고 있습니다."),
    x("켜고 끄는 값을 담아야 하는데 타입 오류가 나요", "type User = { name: string; age: number };\n¦type Flags = { [K in keyof User]: string };\n\nconst flags: Flags = { name: true, age: false };\nconsole.log(flags.name);", "type Flags = { [K in keyof User]: boolean };", "[K in keyof User]는 User의 키를 그대로 쓰고, 뒤에 적은 타입이 값의 타입이 됩니다."),
  ],
  // 4단계 유틸리티 타입
  [
    x("바꿀 값만 담으려는데 name이 없다는 타입 오류가 나요", 'type User = { name: string; age: number };\n¦const patch: User = { age: 21 };\nconst next = { name: "민지", ...patch };\nconsole.log(next.age);', "const patch: Partial<User> = { age: 21 };", "Partial은 모든 속성을 선택으로 바꿔서 일부만 담을 수 있게 합니다."),
    x("비밀번호만 뺀 타입이어야 하는데 타입 오류가 나요", 'type User = { id: number; name: string; pw: string };\n¦type SafeUser = Pick<User, "pw">;\nconst user: SafeUser = { id: 1, name: "민지" };\nconsole.log(user.name);', 'type SafeUser = Omit<User, "pw">;', "Pick은 고른 것만 남기고, Omit은 고른 것을 뺍니다."),
    x("단계마다 한글 이름을 붙이는데 타입 오류가 나요", 'type Level = "low" | "high";\n¦const label: Record<Level, number> = {\n  low: "낮음",\n  high: "높음",\n};\nconsole.log(label.low);', "const label: Record<Level, string> = {", "Record의 두 번째 타입은 값의 타입입니다. 값이 문자열이므로 string이에요."),
    x("함수가 돌려주는 타입을 뽑는데 타입 오류가 나요", 'function getUser() {\n  return { name: "민지", age: 20 };\n}\n\n¦type User = ReturnType<getUser>;\nconst u: User = getUser();\nconsole.log(u.name);', "type User = ReturnType<typeof getUser>;", "getUser는 값이라서 타입 자리에 바로 쓸 수 없습니다. typeof로 타입을 꺼내세요."),
  ],
  // 5단계 실전 패턴
  [
    x("역할이 admin과 user로 좁혀져야 하는데 string이 돼서 오류가 나요", '¦const roles = ["admin", "user"];\ntype Role = (typeof roles)[number];\nconst enter = (role: "admin" | "user") => role;\nconst me: Role = roles[1];\nconsole.log(enter(me));', 'const roles = ["admin", "user"] as const;', "as const가 없으면 배열의 타입은 string[]입니다."),
    x("원이면 반지름으로 계산해야 하는데 타입 오류가 나요", 'type Circle = { kind: "circle"; r: number };\ntype Square = { kind: "square"; size: number };\nfunction area(s: Circle | Square) {\n¦  if (s.kind === "square") return 3 * s.r * s.r;\n  return s.size * s.size;\n}\nconsole.log(area({ kind: "circle", r: 2 }));', 'if (s.kind === "circle") return 3 * s.r * s.r;', 'r은 Circle에만 있습니다. kind가 "circle"일 때로 좁혀야 해요.'),
    x("입력칸의 값을 읽는데 value가 없다는 타입 오류가 나요", '¦const input = document.querySelector("#email");\n\nif (input) {\n  console.log(input.value);\n}', 'const input = document.querySelector<HTMLInputElement>("#email");', "querySelector는 어떤 요소인지 몰라 Element로 봅니다. 입력칸이라고 알려 주세요."),
    x("잡은 에러의 메시지를 읽는데 타입 오류가 나요", 'try {\n  throw new Error("실패");\n} catch (e) {\n¦  console.log(e.message);\n}', "console.log(e instanceof Error ? e.message : e);", "strict 모드에서 catch의 e는 unknown입니다. instanceof로 확인한 뒤 읽으세요."),
  ],
];
