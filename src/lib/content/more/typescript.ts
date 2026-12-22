import { b, o, q, x, type LessonItem } from "../q";

/** 유닛마다 두 번째 레슨: [단계][유닛][문제]. 빈칸 5개 + 출력 맞히기, 버그 찾기, 코드 만들기 하나씩 */
export const typescriptMore: LessonItem[][][] = [
  // 1단계 기본 타입
  [
    // 기본 타입
    [
      q("변수 이름과 타입 사이를 채우세요", "let count@@0@@ number = 0;", [":"], [":", "=", "->", "as"], "이름 뒤에 콜론을 쓰고 타입을 적습니다."),
      q("소수도 담을 수 있는 가격 타입을 적으세요", "const price: @@0@@ = 3.5;", ["number"], ["number", "float", "double", "int"], "TypeScript에는 정수와 소수의 구분이 없고 모두 number입니다."),
      q("비어 있음을 뜻하는 값의 타입을 적으세요", "let picked: string | @@0@@ = null;", ["null"], ["null", "empty", "void", "none"], "값이 없을 수 있다면 | null을 함께 적습니다."),
      q("로그인 여부를 담는 변수에 타입을 붙이세요", "let loggedIn: @@0@@ = false;", ["boolean"], ["boolean", "bool", "Boolean", "true"], "소문자 boolean을 씁니다. bool이라는 타입은 없습니다."),
      q("값으로 타입을 알아서 정하게 하세요", 'let city @@0@@ "서울";\n// city는 string', ["="], ["=", ":", "=>", "as"], "처음 넣은 값으로 타입을 추론하므로 뻔한 타입은 적지 않아도 됩니다."),
      o("타입을 적은 템플릿 문자열은 무엇을 출력할까요?", 'const name: string = "민지";\nconst age: number = 20;\nconsole.log(`${name}: ${age + 1}`);', "민지: 21", ["민지: 201", "string: number", "민지: 20"], "타입은 실행할 때 사라지고, age는 숫자라서 계산됩니다."),
      x("참/거짓을 담아야 하는데 타입 오류가 나요", 'const title: string = "공지";\n¦const isOpen: string = true;\nconsole.log(title, isOpen);', "const isOpen: boolean = true;", "true와 false의 타입은 boolean입니다."),
      b("문자열 타입 변수 city를 만들고 \"서울\"을 넣으세요", 'const city¦:¦ string¦ =¦ "서울"¦;', ["String()", "=>", "text"], "이름: 타입 = 값 순서로 씁니다."),
    ],
    // 배열과 객체 타입
    [
      q("숫자 배열 타입을 제네릭 모양으로 적으세요", "const scores: @@0@@<number> = [90, 80];", ["Array"], ["Array", "List", "Tuple", "number"], "Array<number>와 number[]는 같은 뜻입니다."),
      q("있어도 되고 없어도 되는 속성으로 만드세요", "const user: { name: string; age@@0@@ number } = {\n  name: \"민지\",\n};", ["?:"], ["?:", ":", "!:", "??"], "이름 뒤에 ?를 붙이면 생략할 수 있습니다."),
      q("문자열이나 숫자가 섞인 배열 타입을 적으세요", 'const mixed: (string @@0@@ number)[] = ["a", 1];', ["|"], ["|", "&", ",", "or"], "괄호로 묶지 않으면 string 또는 number[]라는 뜻이 됩니다."),
      q("2차원 숫자 배열 타입을 적으세요", "const grid: @@0@@ = [[1, 2], [3, 4]];", ["number[][]"], ["number[][]", "number[]", "[number]", "number[2]"], "숫자 배열이 담긴 배열입니다."),
      q("객체 타입의 속성을 읽기 전용으로 만드세요", "const point: { @@0@@ x: number } = { x: 1 };", ["readonly"], ["readonly", "const", "final", "static"], "readonly 속성에 다시 값을 넣으면 타입 오류가 납니다."),
      o("튜플을 구조 분해하면 무엇이 나올까요?", 'const pair: [string, number] = ["민지", 90];\nconst [name, score] = pair;\nconsole.log(score, name);', "90 민지", ["민지 90", "민지,90", "undefined 민지"], "순서대로 name에 '민지', score에 90이 담기고 score를 먼저 출력합니다."),
      x("이름과 점수 순서로 담아야 하는데 타입 오류가 나요", '¦const row: [string, number] = [90, "민지"];\nconst name = row[0];\nconsole.log(name);', 'const row: [string, number] = ["민지", 90];', "튜플은 자리마다 타입이 정해져 있어 순서가 맞아야 합니다."),
      b("title과 price를 가진 객체 배열 타입을 완성하세요", "const items¦:¦ {¦ title: string;¦ price: number¦ }¦[]¦ = [];", ["price: int", "=>", "()"], "객체 타입 뒤에 []를 붙이면 그 객체들의 배열입니다."),
    ],
    // 함수 타입
    [
      q("화살표 함수의 반환 타입을 적으세요", "const double = (n: number)@@0@@ number => n * 2;", [":"], [":", "->", "=>", "as"], "괄호 뒤 콜론에 돌려주는 타입을 적습니다."),
      q("몇 개든 숫자를 받아 더하는 함수의 타입을 적으세요", "function sum(...nums: @@0@@) {\n  return nums.reduce((a, b) => a + b, 0);\n}", ["number[]"], ["number[]", "number", "...number", "[number]"], "나머지 매개변수는 배열이라 타입도 배열로 적습니다."),
      q("숫자나 문자열을 받게 하세요", "function show(id: number @@0@@ string) {\n  console.log(id);\n}", ["|"], ["|", "&", ",", "or"], "여러 타입 중 하나는 |로 적습니다."),
      q("비동기 함수가 돌려주는 타입을 적으세요", "async function count(): @@0@@<number> {\n  return 3;\n}", ["Promise"], ["Promise", "Async", "Await", "Future"], "async 함수는 늘 Promise를 돌려줍니다."),
      q("함수를 값으로 받는 타입을 적으세요", "function run(job: () @@0@@ void) {\n  job();\n}", ["=>"], ["=>", ":", "->", "="], "함수 타입에서는 반환 타입 앞에 =>를 씁니다."),
      o("선택 매개변수를 안 넘기면 무엇이 나올까요?", 'function hi(name: string, title?: string) {\n  return title ? `${title} ${name}` : name;\n}\nconsole.log(hi("민지"));\nconsole.log(hi("준호", "팀장"));', "민지\n팀장 준호", ["undefined 민지\n팀장 준호", "민지\n준호 팀장", "민지\n준호"], "넘기지 않은 title은 undefined라 거짓으로 봅니다."),
      x("두 값을 더해야 하는데 인자가 부족하다는 타입 오류가 나요", "function add(a: number, b: number) {\n  return a + b;\n}\n¦console.log(add(3));", "console.log(add(3, 4));", "필수 매개변수는 모두 넘겨야 합니다."),
      b("문자열을 받아 글자 수를 돌려주는 화살표 함수를 만드세요", "const size¦ =¦ (text: string)¦: number¦ =>¦ text.length¦;", [": string", "(string text)", "->"], "매개변수 타입은 이름 뒤에, 반환 타입은 괄호 뒤에 적습니다."),
    ],
    // 특별한 타입
    [
      q("1, 2, 3만 들어가는 타입을 만드세요", "type Level = 1 @@0@@ 2 | 3;", ["|"], ["|", "&", ",", ".."], "숫자도 정해진 값만 받는 리터럴 타입으로 쓸 수 있습니다."),
      q("const로 만든 값의 타입은 무엇이 될까요?", 'const mode = "dark";\ntype Mode = typeof mode; // @@0@@', ['"dark"'], ['"dark"', "string", "any", "const"], "const는 바뀔 수 없어서 string보다 좁은 \"dark\"로 추론합니다."),
      q("어떤 값이든 받되, 안에서 확인하게 하세요", "function print(value: @@0@@) {\n  if (typeof value === \"number\") console.log(value + 1);\n}", ["unknown"], ["unknown", "any", "never", "void"], "any와 달리 확인하지 않고 쓰면 오류로 알려 줍니다."),
      q("null이 아니라고 단언하세요", 'const el = document.querySelector("#app")@@0@@;', ["!"], ["!", "?", "??", "as"], "!는 검사를 건너뛰는 표시입니다. 정말 있을 때만 쓰세요."),
      q("이 줄의 타입 오류를 예상한 오류로 표시하세요", '// @ts-@@0@@\nconst n: number = "3";', ["expect-error"], ["expect-error", "skip", "off", "error"], "오류가 사라지면 이 표시가 필요 없다고 알려 줘서 ts-ignore보다 안전합니다."),
      o("any로 받은 값은 실행할 때 어떻게 될까요?", 'const v: any = "5";\nconst n: number = v;\nconsole.log(n + 1);', "51", ["6", "NaN", "undefined"], "any는 검사를 끌 뿐 값을 바꾸지 않습니다. n에는 문자열이 들어 있어요."),
      x("정해진 크기만 되는데 타입 오류가 나요", 'type Size = "s" | "m" | "l";\n\n¦const size: Size = "M";\nconsole.log(size);', 'const size: Size = "m";', "리터럴 타입은 대소문자까지 정확히 같아야 합니다."),
      b("unknown 값이 숫자일 때만 1을 더해 출력하세요", 'if (¦typeof value¦ ===¦ "number"¦)¦ console.log(value + 1);', ["value is", "number", "=>"], 'typeof는 글자를 돌려주므로 "number"처럼 따옴표로 비교합니다.'),
    ],
  ],
  // 2단계 객체와 유니언
  [
    // 객체 모양 정하기
    [
      q("객체 모양에 이름을 붙이세요 (type 사용)", "@@0@@ Point = { x: number; y: number };", ["type"], ["type", "interface", "class", "let"], "type은 = 를 쓰고, interface는 = 없이 바로 { }를 씁니다."),
      q("객체 안에 객체가 든 모양을 적으세요", "interface User {\n  address: @@0@@ city: string };\n}", ["{"], ["{", "[", "(", "<"], "객체 타입 안에 또 객체 타입을 적을 수 있습니다."),
      q("이름을 받아 문자열을 돌려주는 메서드를 적으세요", "interface Greeter {\n  greet(name: string)@@0@@ string;\n}", [":"], [":", "=>", "->", "="], "메서드 모양으로 쓸 때는 콜론 뒤에 반환 타입을 적습니다."),
      q("태그 배열을 가진 글 타입을 완성하세요", "interface Post {\n  title: string;\n  tags: string@@0@@;\n}", ["[]"], ["[]", "{}", "()", "<>"], "string[]은 문자열 배열입니다."),
      q("다른 파일에서 쓸 수 있게 타입을 내보내세요", "@@0@@ interface Post {\n  title: string;\n}", ["export"], ["export", "public", "import", "declare"], "타입도 값처럼 export로 내보냅니다."),
      o("없는 속성을 옵션으로 읽으면 무엇이 나올까요?", 'interface User {\n  name: string;\n  address?: { city: string };\n}\nconst u: User = { name: "민지" };\nconsole.log(u.address?.city ?? "모름");', "모름", ["undefined", "민지", "null"], "address가 없으면 ?.이 undefined로 멈추고, ??가 대신할 값을 줍니다."),
      x("글을 만드는데 titel이라는 속성은 없다는 타입 오류가 나요", 'interface Post {\n  title: string;\n}\n\n¦const post: Post = { titel: "안녕" };\nconsole.log(post.title);', 'const post: Post = { title: "안녕" };', "타입에 없는 이름을 쓰면 오타까지 찾아 줍니다."),
      b("id는 읽기 전용 숫자, memo는 선택 문자열인 Item을 만드세요", "interface Item¦ {¦\n  readonly id: number;¦\n  memo?: string;¦\n}", ["const id: number;", "memo: string?;", "="], "readonly는 앞에, ?는 이름 뒤에 붙입니다."),
    ],
    // 유니언과 열거형
    [
      q("숫자 또는 null인 타입에 이름을 붙이세요", "type Score = number @@0@@ null;", ["|"], ["|", "&", "?", "or"], "유니언은 여러 타입 중 하나라는 뜻입니다."),
      q("열거형의 값을 꺼내 쓰세요", "enum Color { Red, Green }\nconst c = Color@@0@@Red;", ["."], [".", "::", "->", "#"], "열거형 이름 뒤에 점을 찍어 값을 고릅니다."),
      q("열거형의 값을 문자열로 정하세요", 'enum Role {\n  Admin @@0@@ "admin",\n}', ["="], ["=", ":", "=>", "as"], "문자열로 정해 두면 출력하거나 저장할 때 알아보기 쉽습니다."),
      q("네 방향 중 하나만 받는 매개변수를 만드세요", 'type Dir = "up" | "down" | "left" | "right";\nfunction move(to: @@0@@) {}', ["Dir"], ["Dir", "string", "dir", "Dir[]"], "만들어 둔 타입 이름을 그대로 씁니다."),
      q("객체 유니언에서 공통인 kind로 나누세요", 'type Msg =\n  | { kind: "text"; body: string }\n  | { @@0@@: "image"; url: string };', ["kind"], ["kind", "type", "image", "url"], "같은 이름의 속성에 서로 다른 값을 두면 구별할 수 있습니다."),
      o("숫자 열거형은 무엇을 출력할까요?", "enum Level { Low = 1, Mid, High }\nconsole.log(Level.High);\nconsole.log(Level[2]);", "3\nMid", ["High\nMid", "3\n2", "2\nHigh"], "1부터 1씩 늘어나 High는 3입니다. 숫자 열거형은 번호로 이름도 찾을 수 있어요."),
      x("배송 상태를 넣는데 타입 오류가 나요", 'type Status = "준비" | "배송" | "완료";\n\n¦const now: Status = "도착";\nconsole.log(now);', 'const now: Status = "완료";', "유니언에 적어 둔 값만 넣을 수 있습니다."),
      b("문자열이거나 문자열 배열인 타입 Tags를 만드세요", "type¦ Tags¦ =¦ string¦ |¦ string[]¦;", ["&", "interface", "[string]"], "하나만 받거나 여러 개를 받을 때 자주 씁니다."),
    ],
    // 타입 좁히기
    [
      q("숫자일 때만 소수 둘째 자리로 보여 주세요", 'if (@@0@@ v === "number") console.log(v.toFixed(2));', ["typeof"], ["typeof", "instanceof", "is", "keyof"], "이 조건 안에서 v는 number로 좁혀집니다."),
      q("값이 있을 때만 이어서 부르세요", "const upper = name@@0@@toUpperCase();", ["?."], ["?.", "!", "??", "."], "name이 undefined면 부르지 않고 undefined가 됩니다."),
      q("날짜 객체인지 확인하세요", "if (when @@0@@ Date) console.log(when.getFullYear());", ["instanceof"], ["instanceof", "typeof", "in", "is"], "클래스로 만든 값은 instanceof로 좁힙니다."),
      q("kind가 text일 때만 body를 읽으세요", 'if (msg.kind === @@0@@) console.log(msg.body);', [['"text"', "'text'"]], ['"text"', "text", "string", '"body"'], "구별용 속성을 비교하면 어떤 모양인지 좁혀집니다."),
      q("문자열인지 알려 주는 함수의 반환 타입을 적으세요", 'function isText(v: unknown): v @@0@@ string {\n  return typeof v === "string";\n}', ["is"], ["is", "as", "in", "="], "v is string이라고 적으면 이 함수를 쓴 if 안에서도 좁혀집니다."),
      o("??는 어떤 값을 비었다고 볼까요?", 'function show(n: number | null) {\n  return n ?? "없음";\n}\nconsole.log(show(0));\nconsole.log(show(null));', "0\n없음", ["없음\n없음", "0\nnull", "없음\nnull"], "??는 null과 undefined만 비었다고 봅니다. 0은 값이에요."),
      x("이름이 없을 수도 있어서 타입 오류가 나요", 'function size(name?: string) {\n¦  return name.length;\n}\nconsole.log(size("민지"), size());', "  return name?.length ?? 0;", "없을 수 있는 값은 확인하거나 ?.으로 읽어야 합니다."),
      b("pet에 fly가 있으면 날게 하세요", 'if (¦"fly"¦ in¦ pet¦)¦ pet.fly();', ["fly", "of", "typeof"], "in 앞에는 속성 이름을 문자열로 적습니다."),
    ],
    // 타입 합치고 꺼내기
    [
      q("두 타입의 속성을 모두 가진 타입을 만드세요", "type Member = User @@0@@ { point: number };", ["&"], ["&", "|", "+", "extends"], "&로 합친 타입은 양쪽 속성이 모두 있어야 합니다."),
      q("두 인터페이스를 함께 물려받으세요", "interface C extends A@@0@@ B {}", [","], [",", "&", "|", "+"], "쉼표로 여러 개를 물려받을 수 있습니다."),
      q("tags 배열에 든 값 하나의 타입을 꺼내세요", 'type Post = { tags: string[] };\ntype Tag = Post["tags"][@@0@@];', ["number"], ["number", "0", "string", "tags"], "배열 타입에 [number]를 붙이면 요소의 타입이 나옵니다."),
      q("키 이름만 받는 매개변수를 만드세요", "function read(user: User, key: @@0@@ User) {\n  return user[key];\n}", ["keyof"], ["keyof", "typeof", "in", "key"], "User에 없는 이름을 넘기면 오류가 납니다."),
      q("정해지지 않은 이름의 문자열 값을 받게 하세요", "interface Labels {\n  [key: @@0@@]: string;\n}", ["string"], ["string", "any", "key", "keyof"], "인덱스 시그니처라고 하며, 어떤 이름의 키든 받습니다."),
      o("물려받은 타입의 객체를 합치면 무엇이 나올까요?", 'interface Base { id: number }\ninterface Item extends Base { name: string }\nconst base: Base = { id: 7 };\nconst item: Item = { ...base, name: "펜" };\nconsole.log(item.id + item.name);', "7펜", ["undefined펜", "펜", "7"], "펼친 base의 id와 새로 적은 name이 모두 들어 있습니다."),
      x("User의 name 타입을 꺼내야 하는데 타입 오류가 나요", 'type User = { name: string };\n¦type Name = User.name;\nconst n: Name = "민지";\nconsole.log(n);', 'type Name = User["name"];', "타입에서 속성을 꺼낼 때는 점이 아니라 대괄호를 씁니다."),
      b("User의 키 이름을 모은 타입 UserKey를 만드세요", "type¦ UserKey¦ =¦ keyof¦ User¦;", ["typeof", "Object.keys(", ": "], "keyof는 타입의 키 이름들을 유니언으로 만듭니다."),
    ],
  ],
  // 3단계 제네릭
  [
    // 제네릭 함수
    [
      q("받은 타입 그대로 배열에 담아 돌려주세요", "function wrap<T>(value: T): @@0@@ {\n  return [value];\n}", ["T[]"], ["T[]", "T", "any[]", "[]"], "T를 쓰면 넘긴 값의 타입이 결과에도 이어집니다."),
      q("부를 때 타입을 직접 정하세요", 'const box = wrap@@0@@string@@1@@("a");', ["<", ">"], ["<", ">", "(", "["], "추론이 안 되거나 더 넓은 타입을 원할 때 직접 적습니다."),
      q("화살표 함수에 타입 매개변수를 붙이세요", "const same = @@0@@(v: T): T => v;", ["<T>"], ["<T>", "T", "(T)", "[T]"], "화살표 함수는 괄호 앞에 <T>를 씁니다."),
      q("두 값의 자리를 바꾼 튜플을 돌려주세요", "function swap<A, B>(a: A, b: B): [@@0@@, @@1@@] {\n  return [b, a];\n}", ["B", "A"], ["B", "A", "T", "any"], "타입도 값과 같은 순서로 바뀝니다."),
      q("배열을 받아 조건에 맞는 것만 돌려주세요", "function pick<T>(list: T[], ok: (item: @@0@@) => boolean): T[] {\n  return list.filter(ok);\n}", ["T"], ["T", "T[]", "any", "item"], "조건 함수는 배열의 값 하나를 받습니다."),
      o("제네릭으로 감싼 값은 무엇이 나올까요?", 'const pair = <A, B>(a: A, b: B) => ({ a, b });\nconst p = pair("민지", 3);\nconsole.log(p.a.length + p.b);', "5", ["민지3", "23", "NaN"], "a는 문자열, b는 숫자로 기억하므로 글자 수 2에 3을 더합니다."),
      x("숫자 배열의 첫 값에 1을 더하는데 타입 오류가 나요", "¦function first(list: unknown[]) {\n  return list[0];\n}\nconst n = first([1, 2]);\nconsole.log(n + 1);", "function first<T>(list: T[]) {", "unknown으로 받으면 타입을 잊어버립니다. T로 받으면 숫자라는 것을 기억해요."),
      b("배열의 길이를 돌려주는 제네릭 함수의 첫 줄을 만드세요", "function size¦<T>¦(¦list: T[]¦)¦: number¦ {", ["(T)", "list: T", "=> number"], "이름 뒤에 <T>, 그다음 매개변수와 반환 타입 순서입니다."),
    ],
    // 제네릭 타입과 제약
    [
      q("성공 데이터의 타입을 바꿔 쓸 수 있는 응답 타입을 만드세요", "type Response<T> = { ok: boolean; data: @@0@@ };", ["T"], ["T", "any", "<T>", "data"], "Response<User>처럼 쓰면 data가 User가 됩니다."),
      q("Box에 숫자를 담는다고 적으세요", "interface Box<T> { value: T }\nconst b: Box@@0@@ = { value: 3 };", ["<number>"], ["<number>", "(number)", "[number]", ": number"], "제네릭 타입은 쓸 때 꺾쇠 안에 타입을 적습니다."),
      q("id가 있는 타입만 받게 하세요", "function find<T @@0@@ { id: number }>(list: T[], id: number) {\n  return list.find((x) => x.id === id);\n}", ["extends"], ["extends", "is", "implements", "="], "제약이 있어야 안에서 x.id를 읽을 수 있습니다."),
      q("객체에서 고른 키의 값 타입을 돌려주세요", "function get<T, K extends keyof T>(o: T, k: K): T@@0@@ {\n  return o[k];\n}", ["[K]"], ["[K]", ".K", "<K>", "(K)"], "T[K]는 T에서 K라는 키의 값 타입입니다."),
      q("클래스에 타입 매개변수를 붙이세요", "class Store@@0@@ {\n  items: T[] = [];\n}", ["<T>"], ["<T>", "(T)", "[T]", ": T"], "new Store<string>()처럼 만들 때 타입을 정합니다."),
      o("제약이 있는 함수에 여러 값을 넘기면 무엇이 나올까요?", 'function longer<T extends { length: number }>(a: T, b: T) {\n  return a.length >= b.length ? a : b;\n}\nconsole.log(longer("abc", "de"));\nconsole.log(longer([1], [2, 3]).length);', "abc\n2", ["3\n2", "abc\n1", "de\n2"], "문자열도 배열도 length가 있어 넘길 수 있습니다."),
      x("이름을 꺼내야 하는데 T에 name이 없다는 타입 오류가 나요", '¦function nameOf<T>(item: T) {\n  return item.name;\n}\nconsole.log(nameOf({ name: "펜" }));', "function nameOf<T extends { name: string }>(item: T) {", "아무 타입이나 올 수 있으면 name이 있다고 볼 수 없습니다. 제약을 적으세요."),
      b("값과 다음 상자를 가진 제네릭 타입 Node를 만드세요", "interface Node¦<T>¦ {¦\n  value: T;¦\n  next?: Node<T>;¦\n}", ["value: any;", "next: Node;", "= {"], "자기 자신을 다시 쓸 때도 <T>를 이어 적습니다."),
    ],
    // 콜백 타입
    [
      q("두 숫자를 받아 숫자를 돌려주는 함수 타입을 만드세요", "type Calc = (a: number, b: number) @@0@@ number;", ["=>"], ["=>", ":", "->", "="], "타입 별칭으로 함수 모양에 이름을 붙입니다."),
      q("만들어 둔 함수 타입을 변수에 붙이세요", "type Calc = (a: number, b: number) => number;\nconst add@@0@@ Calc = (a, b) => a + b;", [":"], [":", "=", "as", "=>"], "타입을 붙이면 a와 b의 타입은 다시 적지 않아도 됩니다."),
      q("콜백을 안 넘겨도 되게 하세요", "function save(onDone@@0@@ () => void) {\n  onDone?.();\n}", ["?:"], ["?:", ":", "=>", "??"], "선택 콜백은 부를 때 ?.()로 있는지 확인합니다."),
      q("콜백이 값과 번호를 받게 적으세요", "function each<T>(list: T[], fn: (item: T, i: @@0@@) => void) {\n  list.forEach(fn);\n}", ["number"], ["number", "T", "string", "index"], "번호는 늘 숫자입니다."),
      q("객체를 만드는 함수(클래스)를 받는 타입을 적으세요", "function make<T>(Type: { @@0@@ (): T }) {\n  return new Type();\n}", ["new"], ["new", "class", "create", "make"], "new (): T는 new로 부르면 T가 나온다는 뜻입니다."),
      o("콜백을 두 번 부르면 무엇이 나올까요?", 'const twice = (fn: (n: number) => number, n: number) => fn(fn(n));\nconsole.log(twice((x) => x * 3, 2));', "18", ["12", "6", "36"], "2에 3을 곱해 6, 다시 3을 곱해 18입니다."),
      x("문자열을 받는 함수를 넘겨야 하는데 타입 오류가 나요", 'function run(fn: (s: string) => void) {\n  fn("안녕");\n}\n\n¦run((n: number) => console.log(n));', "run((s: string) => console.log(s));", "넘기는 함수의 매개변수 타입이 약속한 타입과 맞아야 합니다."),
      b("문자열을 받아 참/거짓을 돌려주는 함수 타입 Check를 만드세요", "type Check¦ =¦ (text: string)¦ =>¦ boolean¦;", ["(text)", ": boolean", "true"], "검사 함수를 여러 개 만들 때 이런 타입을 하나 두면 편합니다."),
    ],
    // 단언과 타입 계산
    [
      q("객체 리터럴을 바꿀 수 없는 좁은 타입으로 만드세요", 'const size = { w: 10 } as @@0@@;', ["const"], ["const", "readonly", "number", "any"], "as const를 붙이면 속성이 모두 readonly가 됩니다."),
      q("배열이면 요소 타입을, 아니면 그대로 쓰세요", "type Item<T> = T extends (infer U)[] @@0@@ U : T;", ["?"], ["?", "=>", "then", "if"], "타입에서도 조건 ? 참 : 거짓을 쓸 수 있습니다."),
      q("모든 속성을 선택으로 바꾸는 타입을 직접 만드세요", "type MyPartial<T> = { [K in keyof T]@@0@@ T[K] };", ["?:"], ["?:", ":", "!:", "=>"], "Partial이 바로 이렇게 만들어져 있습니다."),
      q("배열에서 요소 타입을 뽑아내세요", "type ElementOf<T> = T extends (@@0@@ U)[] ? U : never;", ["infer"], ["infer", "typeof", "keyof", "extends"], "infer는 그 자리에 있는 타입에 이름을 붙여 꺼냅니다."),
      q("전혀 다른 타입으로 억지로 단언하세요 (되도록 피하세요)", 'const n = "3" as @@0@@ as number;', ["unknown"], ["unknown", "string", "never", "void"], "값은 여전히 문자열입니다. 바꾸려면 Number()를 쓰세요."),
      o("모든 키를 돌며 만든 객체는 무엇일까요?", 'type User = { name: string; age: number };\nconst errors: { [K in keyof User]?: string } = { age: "숫자만" };\nconsole.log(Object.keys(errors).join(), errors.name);', "age undefined", ["name,age undefined", "age 숫자만", "name,age 숫자만"], "?가 붙어 모든 키를 채우지 않아도 됩니다. 넣은 것은 age뿐이에요."),
      x("입력 요소로 다루려는데 타입 오류가 나요", "const el: unknown = { value: \"안녕\" };\n¦const input: { value: string } = el;\nconsole.log(input.value);", "const input = el as { value: string };", "unknown은 바로 넣을 수 없습니다. 무엇인지 확실할 때 as로 알려 주세요."),
      b("T의 모든 속성을 문자열로 바꾸는 타입 Texts를 만드세요", "type Texts<T>¦ = {¦ [K in¦ keyof T¦]:¦ string¦ };", ["[K of", "typeof T", "T[K]"], "키는 그대로 두고 값의 타입만 바꾸는 매핑 타입입니다."),
    ],
  ],
  // 4단계 유틸리티 타입
  [
    // 선택, 필수, 읽기 전용
    [
      q("고칠 값만 받는 함수를 만드세요", "function update(user: User, patch: @@0@@<User>) {\n  return { ...user, ...patch };\n}", ["Partial"], ["Partial", "Required", "Pick", "Optional"], "바꿀 속성만 넘겨도 되게 모두 선택으로 만듭니다."),
      q("바꿀 수 없는 숫자 배열 타입을 적으세요", "const days: @@0@@<number> = [1, 2];", ["ReadonlyArray"], ["ReadonlyArray", "Readonly", "ConstArray", "Array"], "push처럼 배열을 바꾸는 메서드를 쓰면 오류가 납니다."),
      q("undefined를 뺀 타입을 만드세요", "type Name = @@0@@<string | undefined>;", ["NonNullable"], ["NonNullable", "Required", "Exclude", "Defined"], "null과 undefined를 함께 뺍니다."),
      q("설정의 선택 속성을 모두 채운 타입을 적으세요", "type Options = { size?: number };\nconst full: @@0@@<Options> = { size: 10 };", ["Required"], ["Required", "Partial", "Readonly", "Full"], "기본값을 채운 뒤에는 모두 있다고 볼 수 있습니다."),
      q("매핑 타입에서 readonly를 떼세요", "type Mutable<T> = { @@0@@readonly [K in keyof T]: T[K] };", ["-"], ["-", "!", "no", "~"], "앞에 -를 붙이면 그 표시를 없앱니다."),
      o("Readonly 객체를 펼쳐 새로 만들면 어떻게 될까요?", 'const a: Readonly<{ n: number }> = { n: 1 };\nconst b = { ...a, n: 2 };\nconsole.log(a.n, b.n);', "1 2", ["2 2", "1 1", "TypeError"], "원본은 그대로 두고 새 객체를 만드는 것이라 괜찮습니다."),
      x("설정을 바꾸려는데 읽기 전용이라는 타입 오류가 나요", 'type Config = { size: number };\n\n¦const config: Readonly<Config> = { size: 10 };\nconfig.size = 20;\nconsole.log(config.size);', "const config: Config = { size: 10 };", "바꿔야 하는 값이라면 Readonly를 붙이지 않습니다."),
      b("User의 모든 속성을 읽기 전용으로 만든 타입 Frozen을 만드세요", "type Frozen¦ =¦ Readonly¦<¦User¦>¦;", ["readonly", "Object.freeze", "("], "유틸리티 타입은 대문자로 시작하고 꺾쇠에 타입을 넘깁니다."),
    ],
    // 골라내고 빼기
    [
      q("목록에 보여 줄 id와 name만 고르세요", 'type Row = @@0@@<User, "id" | "name">;', ["Pick"], ["Pick", "Omit", "Extract", "Select"], "Pick은 적은 속성만 남깁니다."),
      q("비밀번호를 뺀 공개용 타입을 만드세요", 'type Public = @@0@@<User, "password">;', ["Omit"], ["Omit", "Exclude", "Pick", "Without"], "객체에서 속성을 뺄 때는 Omit, 유니언에서 뺄 때는 Exclude입니다."),
      q("유니언에서 문자열만 남기세요", "type Text = @@0@@<string | number | null, string>;", ["Extract"], ["Extract", "Exclude", "Pick", "Filter"], "Extract는 맞는 것만 남깁니다."),
      q("id를 빼고 새로 문자열 id를 붙이세요", 'type Item = Omit<User, "id"> @@0@@ { id: string };', ["&"], ["&", "|", "+", ","], "속성의 타입을 바꾸고 싶을 때 쓰는 방법입니다."),
      q("관리자를 뺀 역할 타입을 만드세요", 'type Role = "admin" | "editor" | "guest";\ntype Normal = Exclude<Role, @@0@@>;', ['"admin"'], ['"admin"', "admin", "Role", '"guest"'], '"editor" | "guest"만 남습니다.'),
      o("Pick한 타입이어도 실제 값에는 무엇이 있을까요?", 'type User = { id: number; name: string };\nconst user: User = { id: 1, name: "민지" };\nconst row: Pick<User, "name"> = user;\nconsole.log(Object.keys(row).join());', "id,name", ["name", "id"], "타입은 볼 수 있는 범위만 줄입니다. 실제 객체의 속성은 그대로 남아 있어요."),
      x("새 글을 만드는데 id가 없다는 타입 오류가 나요", 'type Post = { id: number; title: string };\n\n¦function create(post: Post) {\n  return { id: 1, ...post };\n}\nconsole.log(create({ title: "안녕" }).title);', 'function create(post: Omit<Post, "id">) {', "id는 함수가 붙여 주므로 받을 때는 뺀 타입을 씁니다."),
      b("Post에서 title만 고른 타입 Preview를 만드세요", 'type Preview¦ =¦ Pick<¦Post¦, "title"¦>¦;', ["Omit<", ", title", "Post.title"], "속성 이름은 문자열로 적습니다."),
    ],
    // 키와 값으로 만들기
    [
      q("요일마다 숫자를 담는 타입을 만드세요", 'type Hours = @@0@@<"토" | "일", number>;', ["Record"], ["Record", "Map", "Pick", "Object"], "적은 키가 하나라도 빠지면 오류로 알려 줍니다."),
      q("값에서 타입을 뽑으세요", "const user = { name: \"민지\", age: 20 };\ntype User = @@0@@ user;", ["typeof"], ["typeof", "keyof", "as", "is"], "이미 있는 값을 기준으로 타입을 만들 때 씁니다."),
      q("상수 객체의 값들을 타입으로 뽑으세요", 'const LANG = { ko: "한국어", en: "영어" } as const;\ntype Label = (typeof LANG)[@@0@@ typeof LANG];', ["keyof"], ["keyof", "in", "typeof", "number"], '결과는 "한국어" | "영어"입니다.'),
      q("어떤 키는 없어도 되게 만드세요", 'type Memo = @@0@@<Record<"a" | "b", string>>;', ["Partial"], ["Partial", "Required", "Omit", "Pick"], "Record는 모든 키가 필요하므로 Partial로 감쌉니다."),
      q("Object.keys 결과를 객체의 키 타입으로 다루세요", "const keys = Object.keys(user) as (keyof typeof user)@@0@@;", ["[]"], ["[]", "{}", "<>", "()"], "Object.keys는 string[]을 돌려주므로 확실할 때 단언합니다."),
      o("Record에 담은 함수는 어떻게 부를까요?", 'const calc: Record<"add" | "sub", (a: number, b: number) => number> = {\n  add: (a, b) => a + b,\n  sub: (a, b) => a - b,\n};\nconsole.log(calc["sub"](5, 3));', "2", ["8", "sub", "-2"], "이름으로 함수를 골라 바로 부릅니다."),
      x("모든 역할에 색을 정해야 하는데 guest가 없다는 타입 오류가 나요", 'type Role = "admin" | "guest";\nconst color: Record<Role, string> = {\n  admin: "red",\n¦  gest: "gray",\n};\nconsole.log(color.guest);', '  guest: "gray",', "Record는 빠진 키와 잘못 쓴 키를 모두 찾아 줍니다."),
      b("theme 객체의 키 이름을 타입으로 뽑으세요", "type ThemeKey¦ =¦ keyof¦ typeof¦ theme¦;", ["Object.keys", "in", "Theme"], "값에서 타입을 뽑고(typeof), 그 키를 꺼냅니다(keyof)."),
    ],
    // 함수와 글자에서 뽑기
    [
      q("함수의 첫 번째 매개변수 타입만 꺼내세요", "type First = Parameters<typeof login>[@@0@@];", ["0"], ["0", "1", "first", "number"], "Parameters는 튜플이라 번호로 고릅니다."),
      q("비동기 함수의 결과 타입을 벗겨 내세요", "type User = @@0@@<ReturnType<typeof loadUser>>;", ["Awaited"], ["Awaited", "Promise", "Async", "Unwrap"], "ReturnType만 쓰면 Promise<User>가 나옵니다."),
      q("\"on\"으로 시작하는 이름 타입을 만드세요", "type Handler = `on${@@0@@}`;", ["string"], ["string", "any", "name", "..."], '"onClick", "onSave"처럼 on으로 시작하는 글자만 받습니다.'),
      q("첫 글자를 대문자로 바꾼 타입을 만드세요", 'type T = @@0@@<"click">; // "Click"', ["Capitalize"], ["Capitalize", "Uppercase", "Title", "First"], "Uppercase는 모두 대문자로 바꿉니다."),
      q("클래스로 만든 객체의 타입을 뽑으세요", "type Item = @@0@@<typeof Cart>;", ["InstanceType"], ["InstanceType", "ReturnType", "ClassType", "Awaited"], "클래스를 값으로 받았을 때 그 객체의 타입을 얻습니다."),
      o("템플릿 타입으로 만든 이름은 무엇을 출력할까요?", 'type Size = "s" | "m";\ntype Class = `btn-${Size}`;\nconst c: Class = "btn-m";\nconsole.log(c.split("-")[1]);', "m", ["btn", "Size", "s"], "타입은 btn-s와 btn-m만 허용하고, 값은 평범한 문자열입니다."),
      x("글을 불러와 제목을 읽는데 타입 오류가 나요", 'const load = async () => ({ title: "안녕" });\n¦type Post = ReturnType<typeof load>;\n\nconst post: Post = await load();\nconsole.log(post.title);', "type Post = Awaited<ReturnType<typeof load>>;", "async 함수의 ReturnType은 Promise입니다. Awaited로 벗겨 내세요."),
      b("함수 save의 매개변수 타입들을 Args로 뽑으세요", "type Args¦ =¦ Parameters<¦typeof¦ save¦>¦;", ["ReturnType<", "keyof", "save()"], "함수를 감싸는 함수를 만들 때 매개변수를 그대로 이어받을 수 있습니다."),
    ],
  ],
  // 5단계 실전
  [
    // 값 고정하고 약속 지키기
    [
      q("클래스가 여러 약속을 지키게 하세요", "class File implements Readable@@0@@ Closable {}", [","], [",", "&", "|", "+"], "implements 뒤에 쉼표로 여러 개를 적습니다."),
      q("클래스 밖에서 못 바꾸는 속성을 만드세요", "class User {\n  constructor(@@0@@ readonly id: number) {}\n}", ["public"], ["public", "const", "let", "static"], "생성자 매개변수에 public을 붙이면 속성 선언과 저장이 한 번에 됩니다."),
      q("자식 클래스에서만 쓸 수 있게 하세요", "class Base {\n  @@0@@ log(msg: string) {}\n}", ["protected"], ["protected", "private", "public", "internal"], "private은 자식 클래스에서도 쓸 수 없습니다."),
      q("부모의 메서드를 다시 정의한다고 표시하세요", "class Dog extends Animal {\n  @@0@@ sound() { return \"멍\"; }\n}", ["override"], ["override", "super", "abstract", "new"], "부모에 그런 메서드가 없으면 오류로 알려 줘 오타를 막습니다."),
      q("설정이 타입에 맞는지만 확인하세요", 'const routes = { home: "/" } @@0@@ Record<string, string>;', ["satisfies"], ["satisfies", "as", "implements", "is"], "as와 달리 틀리면 오류를 내고, home이라는 키도 기억합니다."),
      o("as const 배열은 어떻게 쓸 수 있을까요?", 'const steps = ["준비", "배송", "완료"] as const;\ntype Step = (typeof steps)[number];\nconst now: Step = "배송";\nconsole.log(steps.indexOf(now) + 1);', "2", ["1", "배송1", "3"], "배열 하나로 타입과 순서를 함께 관리할 수 있습니다."),
      x("약속한 메서드가 없다는 타입 오류가 나요", 'interface Shape { area(): number }\n\nclass Square implements Shape {\n  side = 3;\n¦  size() { return this.side ** 2; }\n}\nconsole.log(new Square().area());', "  area() { return this.side ** 2; }", "implements로 약속한 이름 그대로 구현해야 합니다."),
      b("정해진 색만 담은 읽기 전용 배열 COLORS를 만드세요", 'const COLORS¦ =¦ ["red", "blue"]¦ as¦ const¦;', ["readonly", "satisfies", '{"red", "blue"}'], "as const가 없으면 타입이 string[]이 됩니다."),
    ],
    // 판별 유니언
    [
      q("실패했을 때만 있는 속성을 적으세요", "type Result =\n  | { ok: true; data: string }\n  | { ok: false; @@0@@: string };", ["error"], ["error", "data", "ok", "true"], "상태마다 필요한 속성만 두면 잘못 꺼내는 일을 막습니다."),
      q("실패면 먼저 돌려보내 성공만 남기세요", "if (@@0@@result.ok) return showError(result.error);\nshow(result.data);", ["!"], ["!", "?", "!!", "not "], "먼저 돌려보내면 아래에서는 성공으로 좁혀집니다."),
      q("빠진 경우를 컴파일할 때 찾게 하세요", "default: {\n  const rest: @@0@@ = shape;\n  return rest;\n}", ["never"], ["never", "unknown", "any", "void"], "새 도형을 추가하고 처리를 빠뜨리면 여기서 오류가 납니다."),
      q("불러오기 상태를 나누는 타입을 완성하세요", 'type State =\n  | { status: "loading" }\n  | { status: @@0@@; data: string };', [['"done"', "'done'"]], ['"done"', "done", "string", "true"], "구별용 값은 문자열 리터럴로 적습니다."),
      q("특정 모양만 골라 타입을 만드세요", 'type Circle = @@0@@<Shape, { kind: "circle" }>;', ["Extract"], ["Extract", "Pick", "Omit", "Exclude"], "유니언에서 그 모양에 맞는 것만 남깁니다."),
      o("상태에 따라 무엇을 돌려줄까요?", 'type State = { s: "load" } | { s: "done"; n: number };\nconst text = (st: State) => (st.s === "done" ? `${st.n}개` : "로딩");\nconsole.log(text({ s: "load" }), text({ s: "done", n: 3 }));', "로딩 3개", ["undefined개 3개", "로딩 undefined개", "로딩 done"], "done일 때만 n이 있으므로 그때만 읽습니다."),
      x("성공했을 때 값을 출력하는데 타입 오류가 나요", 'type R = { ok: true; data: string } | { ok: false };\nconst get = (): R => ({ ok: true, data: "완료" });\nconst r = get();\n\n¦if (r) console.log(r.data);', "if (r.ok) console.log(r.data);", "객체는 늘 참이라 구별이 안 됩니다. 구별용 속성 ok를 확인하세요."),
      b("kind가 \"circle\"이고 반지름 r을 가진 도형 타입을 만드세요", 'type Circle¦ = {¦ kind: "circle"¦;¦ r: number¦ };', ["kind: string", 'r = number', "kind = circle"], "kind를 string으로 두면 다른 도형과 구별할 수 없습니다."),
    ],
    // 화면 코드의 타입
    [
      q("버튼의 기본 속성을 모두 받는 props를 만드세요", 'type Props = React.@@0@@<"button"> & { big?: boolean };', ["ComponentProps"], ["ComponentProps", "ButtonType", "Element", "PropsOf"], "disabled, onClick 같은 속성을 하나씩 적지 않아도 됩니다."),
      q("클릭 이벤트의 타입을 적으세요", "function onClick(e: React.@@0@@<HTMLButtonElement>) {}", ["MouseEvent"], ["MouseEvent", "ClickEvent", "Event", "Button"], "꺾쇠 안에는 이벤트가 붙은 요소를 적습니다."),
      q("입력칸을 가리킬 ref를 만드세요", "const ref = useRef<@@0@@>(null);", ["HTMLInputElement"], ["HTMLInputElement", "HTMLElement", "input", "InputRef"], "정확한 요소 타입을 적으면 value와 focus를 쓸 수 있습니다."),
      q("문자열 배열 상태를 빈 배열로 시작하세요", "const [tags, setTags] = useState@@0@@([]);", ["<string[]>"], ["<string[]>", "<string>", "(string[])", ": string[]"], "빈 배열만으로는 무엇이 담길지 몰라 never[]로 봅니다."),
      q("스타일 객체에 타입을 붙이세요", "const box: React.@@0@@ = { padding: 8 };", ["CSSProperties"], ["CSSProperties", "Style", "CSS", "StyleSheet"], "잘못 쓴 스타일 이름을 찾아 줍니다."),
      o("기본값을 준 props는 무엇이 될까요?", 'type Props = { size?: "s" | "m"; label: string };\nconst cls = ({ size = "m", label }: Props) => `${label}-${size}`;\nconsole.log(cls({ label: "btn" }), cls({ label: "tag", size: "s" }));', "btn-m tag-s", ["btn-undefined tag-s", "btn-m tag-m", "btn tag-s"], "넘기지 않은 size에는 기본값이 쓰입니다."),
      x("선택한 사용자를 담으려는데 타입 오류가 나요", 'type User = { name: string };\nconst state = <T,>(v: T) => ({ v });\n\n¦const picked = state(null);\npicked.v = { name: "민지" } as User;\nconsole.log(picked.v.name);', "const picked = state<User | null>(null);", "null만 보고는 나중에 무엇이 들어올지 모릅니다. useState도 이렇게 타입을 적어 주세요."),
      b("제목과 닫기 함수를 받는 Props 타입을 만드세요", "type Props¦ = {¦\n  title: string;¦\n  onClose: () => void;¦\n};", ["onClose: void;", "title = string;", "onClose();"], "값을 돌려주지 않는 콜백은 () => void로 적습니다."),
    ],
    // 비동기와 바깥 데이터
    [
      q("여러 요청의 결과를 함께 받으세요", "const [user, posts] = await @@0@@.all([getUser(), getPosts()]);", ["Promise"], ["Promise", "Async", "Await", "Array"], "user와 posts의 타입이 각각 따로 추론됩니다."),
      q("검사하지 않은 JSON을 안전하게 받으세요", "const data: @@0@@ = await res.json();", ["unknown"], ["unknown", "any", "object", "JSON"], "json()은 any라서 그대로 쓰면 틀린 데이터도 통과합니다."),
      q("없을 수 있는 환경 변수를 먼저 확인하세요", 'const key = process.env.KEY;\nif (@@0@@key) throw new Error("KEY가 없어요");', ["!"], ["!", "?", "!!", "??"], "확인한 뒤로는 key가 string으로 좁혀집니다."),
      q("잡은 오류가 Error인지 확인하세요", "catch (e) {\n  if (e @@0@@ Error) console.log(e.message);\n}", ["instanceof"], ["instanceof", "typeof", "is", "as"], "무엇이든 던질 수 있어서 e의 타입은 unknown입니다."),
      q("전역 window에 속성을 추가로 알려 주세요", "declare @@0@@ {\n  interface Window { appId: string }\n}", ["global"], ["global", "window", "module", "public"], "바깥 스크립트가 넣어 주는 값의 타입을 알려 줄 때 씁니다."),
      o("단언한 데이터가 실제와 다르면 어떻게 될까요?", 'type User = { name: string };\nconst user = JSON.parse(\'{"nick":"민지"}\') as User;\nconsole.log(user.name);', "undefined", ["민지", "TypeError", "nick"], "as는 실제 데이터를 검사하지 않습니다. 바깥에서 온 값은 직접 확인하세요."),
      x("기다린 결과의 길이를 읽는데 타입 오류가 나요", "async function load(): Promise<string[]> {\n  return [\"a\", \"b\"];\n}\n\n¦const list = load();\nconsole.log(list.length);", "const list = await load();", "Promise에는 length가 없습니다. await로 배열을 꺼내세요."),
      b("User 타입만 가져오세요", 'import¦ type¦ {¦ User¦ }¦ from¦ "./types"¦;', ["typeof", "require", "as"], "import type은 실행 코드에서 완전히 사라집니다."),
    ],
  ],
];
