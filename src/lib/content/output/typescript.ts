import { o, type Output } from "../q";

/** 단계마다 4개 (레슨마다 하나씩, 빈칸 문제 뒤에 나온다) */
export const typescriptOutputs: Output[][] = [
  // 1단계 기본 타입
  [
    o("타입을 붙여도 계산은 그대로일까요?", "const price: number = 1000;\nconst qty: number = 3;\nconsole.log(price * qty);", "3000", ["1000 3", "number", "10003"], "타입은 검사용일 뿐 실행 결과를 바꾸지 않습니다."),
    o("문자열 배열을 이으면 무엇이 나올까요?", 'const tags: string[] = ["ts", "js"];\nconsole.log(tags.join("/"));', "ts/js", ["ts,js", "[ts, js]", "tsjs"], "join(\"/\")은 요소 사이에 / 를 넣어 하나로 잇습니다."),
    o("void 함수의 반환값은 무엇일까요?", 'function log(msg: string): void {\n  console.log(msg);\n}\nconst r = log("hi");\nconsole.log(r);', "hi\nundefined", ["hi\nvoid", "hi", "hi\nnull"], "아무것도 돌려주지 않는 함수를 부르면 undefined가 나옵니다."),
    o("unknown 값을 확인하고 쓰면 무엇이 나올까요?", 'const v: unknown = "42";\nif (typeof v === "string") {\n  console.log(v.length);\n} else {\n  console.log("문자열이 아님");\n}', "2", ["42", "문자열이 아님", "undefined"], 'v에는 문자열 "42"가 들어 있어 글자 수 2가 나옵니다. typeof로 확인한 안쪽에서는 문자열로 쓸 수 있습니다.'),
  ],
  // 2단계 객체와 유니언
  [
    o("선택 속성을 읽으면 무엇이 나올까요?", 'type User = { name: string; email?: string };\nconst u: User = { name: "민지" };\nconsole.log(u.email ?? "이메일 없음");', "이메일 없음", ["undefined", "\"\"", "null"], "넣지 않은 선택 속성은 undefined라서 ?? 의 오른쪽 값이 쓰입니다."),
    o("리터럴 유니언으로 분기하면 무엇이 나올까요?", 'type Theme = "light" | "dark";\nconst t: Theme = "dark";\nconsole.log(t === "dark" ? "어두움" : "밝음");', "어두움", ["밝음", "dark", "true"], "t는 \"dark\"이므로 첫 번째 값이 나옵니다."),
    o("유니언 값을 좁히면 무엇이 나올까요?", 'function show(id: string | number) {\n  return typeof id === "string" ? id.toUpperCase() : id * 2;\n}\nconsole.log(show("ab"), show(5));', "AB 10", ["ab 10", "AB 5", "AB 55"], "문자열이면 대문자로, 숫자면 두 배로 바꿉니다."),
    o("두 타입을 합친 객체에는 키가 몇 개일까요?", 'type User = { name: string };\ntype Staff = { role: string };\nconst me: User & Staff = { name: "민지", role: "편집" };\nconsole.log(Object.keys(me).length);', "2", ["1", "0", "4"], "&로 합친 타입은 양쪽 속성을 모두 가져야 합니다."),
  ],
  // 3단계 제네릭과 함수 타입
  [
    o("제네릭 함수는 무엇을 돌려줄까요?", "function first<T>(items: T[]): T | undefined {\n  return items[0];\n}\nconsole.log(first([7, 8, 9]));\nconsole.log(first([]));", "7\nundefined", ["7\nnull", "[7]\nundefined", "9\nundefined"], "빈 배열의 [0]은 undefined입니다. 그래서 반환 타입에 | undefined 를 붙였어요."),
    o("제네릭 클래스에 넣고 꺼내면 무엇이 나올까요?", "class Box<T> {\n  constructor(public value: T) {}\n}\nconst box = new Box(\"선물\");\nconsole.log(box.value.length);", "2", ["1", "6", "undefined"], "public 매개변수는 같은 이름의 속성이 됩니다. \"선물\"은 글자 2개예요."),
    o("함수를 인자로 넘기면 무엇이 나올까요?", "const apply = (n: number, f: (x: number) => number) => f(n);\nconsole.log(apply(3, x => x * x));", "9", ["6", "3", "x * x"], "apply는 받은 함수 f에 3을 넣어 부릅니다. 3 * 3 = 9예요."),
    o("as로 단언하면 실제 값의 타입도 바뀔까요?", 'const raw: unknown = "42";\nconst n = raw as number;\nconsole.log(typeof n);', "string", ["number", "unknown", "42"], "as는 컴파일러에게만 알려 줄 뿐 값을 바꾸지 않습니다. 숫자로 바꾸려면 Number()를 쓰세요."),
  ],
  // 4단계 유틸리티 타입
  [
    o("Partial 객체를 합치면 무엇이 나올까요?", 'type User = { name: string; age: number };\nconst base: User = { name: "민지", age: 20 };\nconst patch: Partial<User> = { age: 21 };\nconsole.log({ ...base, ...patch }.age);', "21", ["20", "undefined", "2021"], "patch의 age가 base의 age를 덮어씁니다."),
    o("Omit 해도 실제 값은 어떻게 될까요?", 'type User = { name: string; pw: string };\nconst u: User = { name: "민지", pw: "1234" };\nconst safe: Omit<User, "pw"> = u;\nconsole.log(Object.keys(safe).length);', "2", ["1", "0", "TypeError"], "Omit은 타입만 바꿉니다. 같은 객체라서 실행하면 키가 그대로 2개예요."),
    o("keyof로 받은 키로 값을 꺼내면 무엇이 나올까요?", 'const user = { name: "민지", age: 20 };\nfunction get<K extends keyof typeof user>(k: K) {\n  return user[k];\n}\nconsole.log(get("age") + 1);', "21", ["201", "age1", "undefined"], "get(\"age\")는 숫자 20을 돌려주므로 1을 더하면 21입니다."),
    o("ReturnType으로 만든 타입의 값은 무엇을 출력할까요?", 'function getUser() {\n  return { name: "민지", age: 20 };\n}\ntype User = ReturnType<typeof getUser>;\nconst u: User = { ...getUser(), age: 21 };\nconsole.log(u.name, u.age);', "민지 21", ["민지 20", "undefined 21", "User 21"], "ReturnType은 타입만 뽑을 뿐 값에는 영향이 없습니다. 뒤에 쓴 age가 앞의 값을 덮습니다."),
  ],
  // 5단계 실전 패턴
  [
    o("as const 객체는 어떻게 출력될까요?", 'const config = { mode: "dark", size: 2 } as const;\nconsole.log(config.mode, config.size * 2);', "dark 4", ["\"dark\" 4", "dark 2", "mode 4"], "as const는 타입만 좁힙니다. 실행 결과는 보통 객체와 같아요."),
    o("판별 유니언을 switch로 처리하면 무엇이 나올까요?", 'type Shape = { kind: "circle"; r: number } | { kind: "square"; size: number };\nfunction area(s: Shape) {\n  switch (s.kind) {\n    case "circle": return 3 * s.r * s.r;\n    case "square": return s.size * s.size;\n  }\n}\nconsole.log(area({ kind: "square", size: 4 }));', "16", ["48", "8", "undefined"], "kind가 \"square\"이므로 size * size = 16입니다."),
    o("선택 props를 안 넘기면 무엇이 나올까요?", 'type Props = { label: string; onClick?: () => void };\nconst Button = ({ label, onClick }: Props) =>\n  onClick ? label : label + " (꺼짐)";\nconsole.log(Button({ label: "저장" }));', "저장 (꺼짐)", ["저장", "undefined", "(꺼짐)"], "?가 붙은 onClick은 안 넘겨도 되고, 그러면 undefined라서 거짓입니다."),
    o("비동기 함수를 부르면 어떤 순서로 출력될까요?", 'async function load(): Promise<number[]> {\n  return [1, 2];\n}\nload().then((r) => console.log(r.length));\nconsole.log("요청함");', "요청함\n2", ["2\n요청함", "요청함\n[1, 2]", "요청함\nPromise"], "then에 넘긴 함수는 지금 하던 일이 끝난 뒤에 실행됩니다."),
  ],
];
