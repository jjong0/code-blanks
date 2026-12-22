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
      units: [
        ["기본 타입", "숫자, 문자열, 참·거짓"],
        ["배열과 객체 타입", "여러 값의 모양 적기"],
        ["함수 타입", "받는 값과 돌려주는 값"],
        ["특별한 타입", "any, unknown, never, 리터럴"],
      ],
      questions: [
        // 기본 타입
        q("age에 number 타입을 붙이세요", "let age@@0@@ number = 20;", [":"], [":", "=", "as", "->"], "변수 이름 뒤에 : 타입 을 씁니다."),
        q("문자열 타입을 붙이세요", "let title: @@0@@ = \"안녕\";", ["string"], ["string","str","text","char"], "기본 타입 이름은 소문자 string, number, boolean입니다."),
        q("참/거짓 값에 타입을 붙이세요", "let isDone: @@0@@ = false;", ["boolean"], ["boolean","bool","bit","true"], "참/거짓 타입은 boolean입니다. bool은 TypeScript에 없습니다."),
        q("아주 큰 정수 타입을 붙이세요", "const big: @@0@@ = 9007199254740993n;", ["bigint"], ["bigint","number","long","BigNumber"], "숫자 뒤에 n이 붙은 값은 bigint 타입입니다."),
        q("아직 정하지 않았을 수도 있는 별명", "let nickname: string | @@0@@;", ["undefined"], ["undefined","void","never","none"], "값이 없을 수 있으면 string | undefined 로 적습니다."),
        // 배열과 객체 타입
        q("문자열 배열 타입을 지정하세요", 'const names: @@0@@[] = ["민수", "지아"];', ["string"], ["string", "str", "text", "char"], "TypeScript의 문자열 타입은 소문자 string 입니다."),
        q("[숫자, 문자열] 순서가 정해진 튜플", 'const point: [number, @@0@@] = [10, "A"];', ["string"], ["string", "number", "any", "char"], "튜플은 자리마다 타입이 정해진 배열입니다."),
        q("x, y 숫자를 가진 객체 타입을 바로 적으세요", "let point: @@0@@ x: number; y: number @@1@@;", ["{","}"], ["{","}","(",")","["], "객체 타입은 중괄호 안에 속성: 타입 을 적습니다."),
        q("name을 가진 객체들의 배열 타입", "const users: { name: string }@@0@@ = [];", ["[]"], ["[]","<>","()","{}"], "어떤 타입이든 뒤에 [] 를 붙이면 그 타입의 배열이 됩니다."),
        q("요일 배열을 읽기 전용으로 만드세요", "const days: @@0@@ string[] = [\"월\", \"화\"];", ["readonly"], ["readonly","const","final","immutable"], "readonly 배열에는 push 같은 변경 메서드를 쓸 수 없습니다."),
        // 함수 타입
        q("매개변수 n이 숫자라고 적으세요", "function double(n@@0@@ number) {\n  return n * 2;\n}", [":"], [":","=","as","->"], "변수와 매개변수의 타입은 이름 뒤에 콜론(:)을 붙여 적습니다."),
        q("함수가 number를 돌려준다고 적으세요", "function add(a: number, b: number)@@0@@ number {\n  return a + b;\n}", [":"], [":", "=>", "->", "as"], "반환 타입은 매개변수 괄호 뒤에 : 타입 으로 씁니다."),
        q("아무것도 돌려주지 않는 함수", "function log(msg: string): @@0@@ {\n  console.log(msg);\n}", ["void"], ["void", "null", "never", "undefined"], "돌려주는 값이 없는 함수의 반환 타입은 void 입니다."),
        q("name을 넘기지 않아도 되게 하세요", "function greet(name@@0@@: string) {\n  return `안녕, ${name ?? \"손님\"}`;\n}", ["?"], ["?","!","*","|"], "매개변수 이름 뒤의 ? 는 선택 매개변수입니다. 값이 없으면 undefined가 됩니다."),
        q("exp를 넘기지 않으면 2를 쓰세요", "function pow(base: number, exp: number @@0@@ 2) {\n  return base ** exp;\n}", ["="], ["=",":","??","|"], "타입 뒤에 = 기본값 을 쓰면 됩니다. 기본값이 있으면 자동으로 선택 매개변수가 됩니다."),
        // 특별한 타입
        q("타입 검사를 꺼 버리는 타입 (되도록 피하세요)", "let data: @@0@@;", ["any"], ["any","unknown","object","all"], "any는 검사를 끕니다. 모르는 값이면 검사를 강제하는 unknown이 더 안전합니다."),
        q("어떤 값인지 모르지만 검사 없이 쓰지 못하게 하세요", "let data: @@0@@ = JSON.parse(text);", ["unknown"], ["unknown", "any", "object", "never"], "unknown은 쓰기 전에 타입을 확인하게 강제합니다. any는 검사를 아예 끕니다."),
        q("unknown 값이 문자열일 때만 대문자로 바꾸세요", "function show(v: unknown) {\n  if (@@0@@ v === \"string\") {\n    console.log(v.toUpperCase());\n  }\n}", ["typeof"], ["typeof","instanceof","is","keyof"], "typeof 검사를 통과한 블록 안에서는 v가 string으로 좁혀집니다."),
        q("\"left\"나 \"right\"만 들어가게 하세요", "let dir: \"left\" @@0@@ \"right\";", ["|"], ["|","&","||","or"], "| 로 이은 유니언 타입은 그중 하나의 값만 허용합니다."),
        q("항상 오류를 던져 끝나지 않는 함수", "function fail(msg: string): @@0@@ {\n  throw new Error(msg);\n}", ["never"], ["never","void","undefined","null"], "never는 절대 정상적으로 끝나지 않는 함수의 반환 타입입니다. void는 '돌려주는 값 없음'."),
      ],
    },
    {
      title: "객체와 유니언",
      units: [
        ["객체 모양 정하기", "interface와 선택 속성"],
        ["유니언과 열거형", "정해진 값 중 하나"],
        ["타입 좁히기", "확인한 뒤 안전하게 쓰기"],
        ["타입 합치고 꺼내기", "물려받기, &, keyof"],
      ],
      questions: [
        // 객체 모양 정하기
        q("User 인터페이스를 선언하세요", "@@0@@ User {\n  id: number;\n  name: string;\n}", ["interface"], ["interface","class","struct","record"], "interface로 객체 모양에 이름을 붙입니다. type User = { ... } 로도 쓸 수 있습니다."),
        q("name은 필수, age는 선택 속성으로 만드세요", "interface User {\n  name@@0@@ string;\n  age@@1@@ number;\n}", [":", "?:"], [":", "?:", "=", "!:"], "속성 이름 뒤에 ? 를 붙이면 선택 속성이 됩니다."),
        q("apiUrl을 만든 뒤에는 바꾸지 못하게 하세요", "interface Config {\n  @@0@@ apiUrl: string;\n}", ["readonly"], ["readonly", "const", "final", "static"], "속성 앞의 readonly는 다시 할당하지 못하게 합니다."),
        q("인자 없이 아무것도 돌려주지 않는 메서드", "interface Counter {\n  count: number;\n  increment@@0@@: void;\n}", ["()"], ["()","[]","=>","{}"], "메서드는 이름(매개변수): 반환타입 으로 적습니다."),
        q("구조 분해한 매개변수에 Point 타입을 붙이세요", "function draw({ x, y }@@0@@ Point) {\n  ctx.moveTo(x, y);\n}", [":"], [":","as","=","is"], "구조 분해 패턴 전체 뒤에 : 타입 을 붙입니다."),
        // 유니언과 열거형
        q("문자열이나 숫자인 ID 타입에 이름을 붙이세요", "@@0@@ ID = string | number;", ["type"], ["type", "interface", "let", "alias"], "type 별칭은 유니언처럼 어떤 타입에도 이름을 붙일 수 있습니다."),
        q('Status는 "on" 또는 "off"만 될 수 있어요', 'type Status = "on" @@0@@ "off";', ["|"], ["|", "&", "||", "or"], "| 는 유니언 타입, & 는 교차 타입입니다."),
        q("상태를 \"idle\", \"loading\", \"done\" 중 하나로", "type Status = \"idle\" | \"loading\" @@0@@ \"done\";", ["|"], ["|","&",",","or"], "문자열 리터럴을 | 로 이으면 허용할 값을 정확히 정할 수 있습니다."),
        q("Red, Green 두 값을 가진 열거형", "@@0@@ Color {\n  Red,\n  Green,\n}", ["enum"], ["enum", "type", "const", "union"], "enum은 이름 붙은 상수 묶음을 만듭니다."),
        q("Up이 1부터 시작하는 열거형", "enum Direction {\n  Up @@0@@ 1,\n  Down,\n}", ["="], ["=",":","=>","as"], "열거형 값은 = 로 정합니다. 다음 값은 1씩 늘어납니다 (Down = 2)."),
        // 타입 좁히기
        q("pet에 bark가 있으면 짖게 하세요", "if (\"bark\" @@0@@ pet) {\n  pet.bark();\n}", ["in"], ["in","of","has","instanceof"], "\"키\" in 객체 검사로 유니언 타입을 좁힐 수 있습니다."),
        q("err가 Error 객체일 때만 message를 읽으세요", "if (err @@0@@ Error) {\n  console.log(err.message);\n}", ["instanceof"], ["instanceof","typeof","is","in"], "instanceof는 클래스로 만든 객체인지 검사하고, 타입도 좁혀 줍니다."),
        q("user가 null이 아닐 때만 이름을 읽으세요", "if (user @@0@@ null) {\n  console.log(user.name);\n}", ["!=="], ["!==","===","is","!"], "null이 아님을 확인하면 그 블록 안에서 user는 null이 빠진 타입이 됩니다."),
        q("배열로 왔을 때만 개수를 돌려주세요", "function count(x: string | string[]) {\n  if (Array.@@0@@(x)) return x.length;\n  return 1;\n}", ["isArray"], ["isArray", "typeof", "from", "of"], 'typeof 배열은 "object"라서 배열인지는 Array.isArray로 확인합니다.'),
        q("이름이 없으면 먼저 돌려보내세요", 'function hello(name?: string) {\n  if (@@0@@) return "손님";\n  return name.toUpperCase();\n}', [["!name", "name === undefined"]], ["!name", "name", "name?", "!!name"], "없는 경우를 먼저 돌려보내면 그 아래에서 name은 string으로 좁혀집니다."),
        // 타입 합치고 꺼내기
        q("User의 속성에 role까지 모두 가진 타입", 'type Admin = User @@0@@ { role: "admin" };', ["&"], ["&", "|", "+", "extends"], "& (교차 타입)은 두 타입의 속성을 모두 가집니다."),
        q("Admin이 User의 속성을 물려받게 하세요", "interface Admin @@0@@ User {\n  level: number;\n}", ["extends"], ["extends","implements","&","with"], "인터페이스끼리는 extends로 확장합니다."),
        q("User의 name 속성 타입만 꺼내세요", "type Name = User@@0@@\"name\"@@1@@;", ["[","]"], ["[","]","(",")","."], "타입[\"키\"] 로 그 속성의 타입을 꺼냅니다. 인덱스 접근 타입이라고 합니다."),
        q("User의 키 이름들(\"id\" | \"name\")을 타입으로", "type UserKey = @@0@@ User;", ["keyof"], ["keyof","typeof","keys","in"], "keyof는 객체 타입의 키들을 유니언 타입으로 만듭니다."),
        q("어떤 이름이든 키로 받고 값은 숫자인 객체", "type Scores = { @@0@@name: string@@1@@: number };", ["[","]"], ["[","]","{","}","<"], "[키이름: 키타입]: 값타입 을 인덱스 시그니처라고 합니다."),
      ],
    },
    {
      title: "제네릭과 함수 타입",
      units: [
        ["제네릭 함수", "타입을 받아 그대로 돌려주기"],
        ["제네릭 타입과 제약", "담는 타입 정하고 제한하기"],
        ["콜백 타입", "함수를 주고받을 때"],
        ["단언과 타입 계산", "as, infer, 매핑 타입"],
      ],
      questions: [
        // 제네릭 함수
        q("어떤 타입의 배열이든 첫 요소를 돌려주는 함수", "function first<@@0@@>(arr: T[]): T {\n  return arr[0];\n}", ["T"], ["T", "any", "U", "unknown"], "제네릭 타입 매개변수 T를 선언해야 arr: T[] 에서 쓸 수 있습니다."),
        q("배열의 마지막 요소를 돌려주는 제네릭 함수", "function last<T>(arr: @@0@@): T | undefined {\n  return arr[arr.length - 1];\n}", ["T[]"], ["T[]","T","Array","any[]"], "T의 배열은 T[] 로 적습니다. 반환 타입도 같은 T를 씁니다."),
        q("숫자 배열을 제네릭 문법으로 쓰세요", "const ids: @@0@@<number> = [1, 2, 3];", ["Array"], ["Array", "List", "Set", "Tuple"], "Array<number> 는 number[] 와 같은 뜻입니다."),
        q("타입 매개변수를 하나 더 받으세요", "function pair<A, @@0@@>(a: A, b: B): [A, B] {\n  return [a, b];\n}", ["B"], ["B","A","T","any"], "타입 매개변수는 쉼표로 여러 개 받을 수 있습니다."),
        q("배열이면 그대로, 아니면 배열로 감싸세요", "function toArray<T>(v: T | T[]): T[] {\n  return Array.@@0@@(v) ? v : [v];\n}", ["isArray"], ["isArray","is","of","from"], "Array.isArray 검사는 타입 가드라서 v가 T[] 로 좁혀집니다."),
        // 제네릭 타입과 제약
        q("무엇이든 담는 Box의 value 타입", "interface Box<T> {\n  value: @@0@@;\n}", ["T"], ["T","any","Box","unknown"], "타입 매개변수 T를 속성 타입으로 쓰면 Box<string>, Box<number> 처럼 바꿔 쓸 수 있습니다."),
        q("타입을 안 넘기면 string을 쓰게 하세요", "type Res<T @@0@@ string> = { data: T };", ["="], ["=",":","extends","as"], "타입 매개변수에도 = 로 기본 타입을 줄 수 있습니다."),
        q("length 속성이 있는 타입만 받게 제한하세요", "function len<T @@0@@ { length: number }>(x: T) {\n  return x.length;\n}", ["extends"], ["extends", "implements", "is", ":"], "제네릭 제약은 T extends 조건 으로 씁니다."),
        q("key는 obj에 실제로 있는 키만 되게 하세요", "function get<T, K extends @@0@@ T>(obj: T, key: K) {\n  return obj[key];\n}", ["keyof"], ["keyof", "typeof", "in", "of"], 'keyof T 는 T의 키 이름들의 유니언("name" | "age" …)입니다.'),
        q("어떤 타입이든 쌓는 Stack 클래스", "class Stack@@0@@T@@1@@ {\n  items: T[] = [];\n}", ["<",">"], ["<",">","(",")","["], "클래스도 이름 뒤 <T> 로 타입 매개변수를 받습니다."),
        // 콜백 타입
        q("문자열을 받고 아무것도 돌려주지 않는 콜백", "function onDone(cb: (result: string) @@0@@ void) {\n  cb(\"끝\");\n}", ["=>"], ["=>",":","->","returns"], "함수 타입은 (매개변수) => 반환타입 으로 적습니다."),
        q("Event를 받아 아무것도 돌려주지 않는 함수 타입", "type Handler = (e: Event) @@0@@ void;", ["=>"], ["=>", ":", "->", "returns"], "함수 타입은 (매개변수) => 반환타입 으로 씁니다."),
        q("onChange가 있을 때만 부르세요", "function update(value: string, onChange?: (v: string) => void) {\n  onChange@@0@@(value);\n}", ["?."], ["?.","!.","?","&."], "선택 함수는 ?.() 로 부르면 undefined일 때 그냥 넘어갑니다."),
        q("진행률 콜백을 선택으로 받으세요", "function fetchAll(onProgress@@0@@: (n: number) => void) {\n  onProgress?.(100);\n}", ["?"], ["?","!","*","="], "콜백도 일반 매개변수처럼 ? 를 붙이면 선택이 됩니다."),
        q("몇 개든 숫자를 받는 나머지 매개변수", "function sum(...nums: @@0@@) {\n  return nums.reduce((a, b) => a + b, 0);\n}", ["number[]"], ["number[]","number","...number","Array"], "나머지 매개변수는 배열이므로 number[] 로 적습니다."),
        // 단언과 타입 계산
        q("input을 number 타입으로 단언하세요", "const n = input @@0@@ number;", ["as"], ["as", "is", "to", "<>"], '타입 단언은 "값 as 타입"으로 씁니다.'),
        q("찾은 요소가 input이라고 제네릭으로 알려 주세요", "const input = document.querySelector@@0@@HTMLInputElement@@1@@(\"#name\");", ["<",">"], ["<",">","(",")","as"], "querySelector<HTMLInputElement> 처럼 제네릭으로 넘기면 as 단언 없이 input 타입이 됩니다."),
        q("함수 타입에서 반환 타입을 뽑아내세요", "type Ret<T> = T extends (...a: any[]) => @@0@@ R ? R : never;", ["infer"], ["infer","typeof","keyof","extends"], "infer R은 조건부 타입 안에서 그 자리의 타입을 R이라는 이름으로 잡습니다."),
        q("T의 모든 키를 boolean 값으로 바꾼 타입", "type Flags<T> = { [K @@0@@ keyof T]: boolean };", ["in"], ["in","of","extends",":"], "매핑 타입은 [K in 키들]: 타입 으로 키마다 새 속성을 만듭니다."),
        q("T가 string이면 true, 아니면 false 타입", "type IsString<T> = T extends string @@0@@ true @@1@@ false;", ["?",":"], ["?",":","=>","|","else"], "조건부 타입은 삼항 연산자처럼 A extends B ? X : Y 로 씁니다."),
      ],
    },
    {
      title: "유틸리티 타입",
      units: [
        ["선택, 필수, 읽기 전용", "Partial, Required, Readonly"],
        ["골라내고 빼기", "Pick, Omit, Exclude"],
        ["키와 값으로 만들기", "Record, typeof, keyof"],
        ["함수와 글자에서 뽑기", "ReturnType, 템플릿 타입"],
      ],
      questions: [
        // 선택, 필수, 읽기 전용
        q("User의 속성을 일부만 받아도 되게 하세요", "function update(user: @@0@@<User>) {}", ["Partial"], ["Partial", "Required", "Pick", "Readonly"], "Partial<T> 는 모든 속성을 선택 속성으로 바꿉니다."),
        q("모든 속성을 필수로 바꾸세요", "type Full = @@0@@<Partial<User>>;", ["Required"], ["Required","Full","Complete","NonNullable"], "Required는 Partial의 반대입니다. 모든 ? 를 없앱니다."),
        q("모든 속성을 읽기 전용으로 만드세요", "const frozen: @@0@@<User> = user;", ["Readonly"], ["Readonly","Const","Frozen","Final"], "Readonly<T>는 모든 속성에 readonly를 붙입니다."),
        q("null과 undefined를 빼세요", "type Name = @@0@@<string | null | undefined>; // string", ["NonNullable"], ["NonNullable","Required","NotNull","Exclude"], "NonNullable은 유니언에서 null과 undefined를 뺍니다."),
        q("name, age만 골라서 모두 선택으로 만드세요", "type Patch = Partial<@@0@@<User, \"name\" | \"age\">>;", ["Pick"], ["Pick","Omit","Extract","Record"], "유틸리티 타입은 겹쳐 쓸 수 있습니다. Pick으로 고른 뒤 Partial로 선택으로 만듭니다."),
        // 골라내고 빼기
        q("Post에서 title과 date만 골라 쓰세요", 'type Preview = @@0@@<Post, "title" | "date">;', ["Pick"], ["Pick", "Omit", "Partial", "Record"], "Pick<T, 키> 는 고른 속성만 남깁니다."),
        q("새 사용자에는 id가 없게 하세요", 'type NewUser = @@0@@<User, "id">;', ["Omit"], ["Omit", "Pick", "Exclude", "Partial"], "Omit<T, 키> 는 그 속성을 뺀 타입입니다."),
        q("password와 email 두 속성을 빼세요", "type Public = Omit<User, \"password\" @@0@@ \"email\">;", ["|"], ["|",",","&","+"], "여러 키를 뺄 때는 키를 유니언으로 넘깁니다."),
        q("유니언에서 \"left\"를 빼세요", "type Dir = @@0@@<\"up\" | \"down\" | \"left\", \"left\">;", ["Exclude"], ["Exclude","Omit","Remove","Extract"], "Exclude는 유니언 타입에서 지정한 것을 뺍니다. Omit은 객체의 속성을 뺍니다."),
        q("유니언에서 number만 남기세요", "type Num = @@0@@<string | number | boolean, number>;", ["Extract"], ["Extract","Exclude","Pick","Filter"], "Extract는 Exclude의 반대로, 조건에 맞는 것만 남깁니다."),
        // 키와 값으로 만들기
        q("문자열 키, 숫자 값을 가진 객체 타입", "const scores: @@0@@<string, number> = {};", ["Record"], ["Record", "Map", "Object", "Dict"], "Record<키, 값> 은 키와 값 타입이 정해진 객체입니다."),
        q("언어 코드마다 문자열 값을 가진 객체", "const labels: Record<\"ko\" | \"en\", @@0@@> = { ko: \"안녕\", en: \"Hi\" };", ["string"], ["string","number","Record","object"], "Record<키, 값> 에서 키를 유니언으로 주면 그 키가 모두 있어야 합니다."),
        q("config 값에서 타입을 그대로 뽑으세요", "const config = { port: 3000 };\ntype Config = @@0@@ config;", ["typeof"], ["typeof", "keyof", "type", "infer"], "타입 자리의 typeof는 값의 타입을 가져옵니다."),
        q("colors 객체의 키 이름들을 타입으로 뽑으세요", "const colors = { red: \"#f00\", blue: \"#00f\" };\ntype ColorKey = @@0@@ @@1@@ colors;", ["keyof","typeof"], ["keyof","typeof","in","extends","as"], "값에서 타입을 얻는 typeof, 그 타입의 키를 얻는 keyof를 이어 씁니다."),
        q("sizes 배열에 든 값들을 타입으로 뽑으세요", 'const sizes = ["s", "m"] as const;\ntype Size = (typeof sizes)[@@0@@];', ["number"], ["number", "string", "0", "keyof"], '배열 타입에 [number]를 붙이면 요소의 타입이 나옵니다. 여기서는 "s" | "m"이에요.'),
        // 함수와 글자에서 뽑기
        q("getUser 함수가 돌려주는 타입을 뽑으세요", "type R = @@0@@<typeof getUser>;", ["ReturnType"], ["ReturnType","Returns","ResultType","Awaited"], "ReturnType은 함수 타입의 반환 타입을 꺼냅니다. 값에서 타입을 얻으려고 typeof를 함께 씁니다."),
        q("login 함수의 매개변수 타입들을 튜플로 뽑으세요", "type Args = @@0@@<typeof login>;", ["Parameters"], ["Parameters","Arguments","Params","Inputs"], "Parameters는 함수의 매개변수 타입을 튜플로 돌려줍니다."),
        q("Promise를 벗긴 결과 타입을 구하세요", "type Data = @@0@@<ReturnType<typeof load>>;", ["Awaited"], ["Awaited","Unwrap","Resolved","Promise"], "Awaited는 await 했을 때 얻는 타입을 계산합니다."),
        q("문자열 타입을 모두 대문자로", "type Loud = @@0@@<\"hi\">; // \"HI\"", ["Uppercase"], ["Uppercase","Capitalize","ToUpper","Upper"], "Uppercase는 전부, Capitalize는 첫 글자만 대문자로 바꿉니다."),
        q("\"name\"을 \"Name\"으로 바꿔 getName을 만드세요", "type Getter = `get${@@0@@<\"name\">}`; // \"getName\"", ["Capitalize"], ["Capitalize","Uppercase","Title","Upper"], "Capitalize는 첫 글자만 대문자로 바꿉니다. 템플릿 리터럴 타입과 자주 씁니다."),
      ],
    },
    {
      title: "실전 패턴",
      units: [
        ["값 고정하고 약속 지키기", "as const, satisfies, implements"],
        ["판별 유니언", "kind로 나누고 빠짐없이 다루기"],
        ["화면 코드의 타입", "props, 이벤트, 상태"],
        ["비동기와 바깥 데이터", "응답, 환경 변수, 모듈"],
      ],
      questions: [
        // 값 고정하고 약속 지키기
        q('배열을 "s" | "m" | "l" 그대로의 읽기 전용 값으로', 'const sizes = ["s", "m", "l"] as @@0@@;', ["const"], ["const", "readonly", "final", "enum"], "as const는 값을 가장 좁은 리터럴 타입으로, 읽기 전용으로 고정합니다."),
        q("타입은 검사하되 추론된 값 타입은 유지하세요", 'const routes = { home: "/" } @@0@@ Record<string, string>;', ["satisfies"], ["satisfies", "as", "is", "extends"], "satisfies는 조건에 맞는지만 검사하고, as처럼 타입을 덮어쓰지 않습니다."),
        q("문자열 키, 숫자 값을 가진 Map 타입", "const counts: @@0@@<string, number> = new Map();", ["Map"], ["Map","Record","Object","Dict"], "Map<키, 값> 은 키를 자주 넣고 뺄 때 일반 객체보다 알맞습니다."),
        q("직접 객체로 만들 수 없는 기본 클래스", "@@0@@ class Shape {\n  abstract area(): number;\n}", ["abstract"], ["abstract","interface","virtual","base"], "abstract 클래스는 new로 만들 수 없고, 자식 클래스가 abstract 메서드를 채워야 합니다."),
        q("Circle이 Drawable 약속을 지키게 하세요", "class Circle @@0@@ Drawable {\n  draw() {}\n}", ["implements"], ["implements","extends","uses",":"], "클래스가 인터페이스를 따를 때는 implements, 클래스를 물려받을 때는 extends."),
        // 판별 유니언
        q("kind로 어떤 도형인지 좁히세요", 'type Shape =\n  | { kind: "circle"; r: number }\n  | { kind: "square"; size: number };\n\nif (shape.@@0@@ === "circle") {\n  area = Math.PI * shape.r ** 2;\n}', ["kind"], ["kind", "type", "r", "shape"], "공통 속성(kind)으로 유니언을 구분하는 것을 판별 유니언이라 합니다."),
        q("실패한 결과의 ok 값을 정하세요", "type Result<T> =\n  | { ok: true; value: T }\n  | { ok: @@0@@; error: string };", ["false"], ["false","true","never","null"], "ok가 true/false로 갈리면 if (r.ok) 만으로 어느 쪽인지 좁혀집니다."),
        q("성공했을 때만 value를 읽으세요", "if (result.@@0@@) {\n  console.log(result.value);\n}", ["ok"], ["ok","value","error","true"], "공통 속성 ok를 검사하면 그 블록 안에서 result는 성공 타입이 됩니다."),
        q("모든 도형을 처리했는지 컴파일러가 검사하게 하세요", "switch (shape.kind) {\n  case \"circle\": return 1;\n  case \"square\": return 2;\n  default:\n    const rest: @@0@@ = shape;\n}", ["never"], ["never","void","unknown","any"], "남은 경우가 없으면 shape는 never입니다. 새 도형을 추가하고 빼먹으면 여기서 오류가 납니다."),
        q("이벤트 종류에 따라 나눠 처리하세요", 'switch (event.@@0@@) {\n  @@1@@ "click": return event.x;\n  case "key": return event.code;\n}', ["type", "case"], ["type", "case", "typeof", "if"], "type 값으로 나누면 case 안에서는 그 이벤트에 있는 속성만 쓸 수 있습니다."),
        // 화면 코드의 타입
        q("Button의 props 타입을 바로 적으세요", "function Button({ label }: @@0@@ label: string @@1@@) {\n  return label;\n}", ["{", "}"], ["{", "}", "(", ")"], "객체 타입은 { 속성: 타입 } 으로 씁니다."),
        q("JSX 무엇이든 받는 children 타입", "type Props = { children: React.@@0@@ };", ["ReactNode"], ["ReactNode","Element","Children","JSX"], "ReactNode는 글자, 숫자, 요소, null 등 화면에 그릴 수 있는 모든 것입니다."),
        q("input의 change 이벤트 타입을 적으세요", "function onChange(e: React.ChangeEvent<@@0@@>) {\n  setName(e.target.value);\n}", ["HTMLInputElement"], ["HTMLInputElement","Input","InputEvent","Element"], "이벤트 타입에 요소 타입을 넘기면 e.target.value를 타입 안전하게 쓸 수 있습니다."),
        q("처음엔 null이고 나중에 User가 들어올 상태", "const [user, setUser] = useState@@0@@User | null@@1@@(null);", ["<",">"], ["<",">","(",")",":"], "초기값만으로 추론이 부족하면 useState<타입> 으로 직접 알려 줍니다."),
        q("이 요소가 절대 null이 아니라고 알려 주세요", 'const el = document.getElementById("app")@@0@@;', ["!"], ["!", "?", "?.", "as"], "끝의 ! 는 null이 아니라고 단언합니다. 확실할 때만 쓰세요."),
        // 비동기와 바깥 데이터
        q("사용자 배열을 비동기로 돌려주는 함수", "async function load(): @@0@@<User[]> {\n  const res = await fetch(\"/api/users\");\n  return res.json();\n}", ["Promise"], ["Promise", "Async", "Future", "Array"], "async 함수의 반환 타입은 항상 Promise<T> 입니다."),
        q("타입만 가져와서 실행 코드에 남지 않게 하세요", "import @@0@@ { User } from \"./types\";", ["type"], ["type","interface","typeof","only"], "import type은 빌드 결과에서 완전히 지워집니다."),
        q("환경 변수가 없으면 로컬 주소를 쓰세요", "const url = process.env.API_URL @@0@@ \"http://localhost:3000\";", ["??"], ["??","||","?:","!"], "process.env 값은 string | undefined 입니다. ?? 로 기본값을 주면 string이 됩니다."),
        q("JSON 응답을 User 배열로 다루세요", "const data = (await res.json()) @@0@@ User[];", ["as"], ["as","is",":","satisfies"], "res.json()은 any를 돌려줍니다. 서버를 믿는다면 as로 타입을 붙입니다. 확실히 하려면 검증 라이브러리를 씁니다."),
        q("svg 파일을 import할 수 있게 타입을 알려 주세요", "@@0@@ module \"*.svg\" {\n  const src: string;\n  export default src;\n}", ["declare"], ["declare","export","global","module"], "declare module은 TypeScript가 모르는 모듈의 타입을 직접 알려 줍니다."),
      ],
    },
  ],
};
