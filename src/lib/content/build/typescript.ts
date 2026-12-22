import { b, type Build } from "../q";

/** 단계마다 4개 (레슨마다 하나씩 마지막 문제로 나온다). 블록은 ¦ 로 나눈다 */
export const typescriptBuilds: Build[][] = [
  // 1단계 기본 타입
  [
    b("숫자 타입 변수 age를 만들고 20을 넣으세요", "let¦ age¦:¦ number¦ =¦ 20¦;", ["int", "Number", "=>"], "타입은 변수 이름 뒤에 : 타입 으로 붙입니다. 숫자는 소문자 number예요."),
    b("문자열 배열 names를 빈 배열로 만드세요", "const¦ names¦:¦ string[]¦ =¦ []¦;", ["String[]", "array<string>", "{}"], "문자열 배열 타입은 string[] 입니다. Array<string>으로도 쓸 수 있어요."),
    b("두 숫자를 받아 숫자를 돌려주는 함수 add를 만드세요", "function¦ add(¦a: number, b: number¦)¦:¦ number¦ {¦\n  return a + b;¦\n}", ["=> number", "void", "int"], "반환 타입은 매개변수 괄호 뒤에 : 타입 으로 적습니다."),
    b("아무것도 돌려주지 않는 함수 log를 만드세요", "function¦ log(msg: string)¦:¦ void¦ {¦\n  console.log(msg);¦\n}", ["null", "undefined", "never"], "돌려주는 값이 없는 함수의 반환 타입은 void입니다."),
  ],
  // 2단계 객체와 유니언
  [
    b("name과 age를 가진 User 타입을 만드세요", "type¦ User¦ =¦ {¦\n  name: string;¦\n  age: number¦\n};", ["interface User =", "class", "name = string;"], "type 이름 = { 속성: 타입 } 으로 객체 모양을 정합니다."),
    b("이메일이 있어도 되고 없어도 되는 Profile 인터페이스를 만드세요", "interface¦ Profile¦ {¦\n  email?: string;¦\n}", ["=", "email!: string;", "optional"], "속성 이름 뒤에 ? 를 붙이면 생략할 수 있습니다."),
    b("\"light\" 또는 \"dark\"만 되는 Theme 타입을 만드세요", 'type¦ Theme¦ =¦ "light"¦ |¦ "dark"¦;', ["&", "||", "or"], "| 는 유니언 타입입니다. 둘 중 하나의 값만 허용해요."),
    b("id가 문자열이면 대문자로 바꾸세요", 'if¦ (typeof id¦ ===¦ "string")¦ {¦\n  id = id.toUpperCase();¦\n}', ["instanceof", "(type id", "=="], "typeof 검사로 범위를 좁히면 그 안에서는 string으로 다룰 수 있습니다."),
  ],
  // 3단계 제네릭과 함수 타입
  [
    b("받은 값을 그대로 돌려주는 제네릭 함수 identity를 만드세요", "function¦ identity¦<T>¦(value: T)¦:¦ T¦ {¦\n  return value;¦\n}", ["<any>", "(T value)", "[T]"], "<T> 로 타입 매개변수를 받으면 넣은 값의 타입이 그대로 유지됩니다."),
    b("숫자를 받아 문자열을 돌려주는 함수 타입 Format을 만드세요", "type¦ Format¦ =¦ (n: number)¦ =>¦ string¦;", [":", "->", "function"], "함수 타입은 (매개변수) => 반환타입 으로 씁니다."),
    b("문자열 키와 숫자 값을 가진 Scores 타입을 만드세요", "type¦ Scores¦ =¦ Record¦<string, number>¦;", ["Map", "<number, string>", "Array"], "Record<키, 값>은 모든 키가 같은 타입의 값을 가지는 객체 타입입니다."),
    b("length 속성이 있는 값만 받는 제네릭 함수 size를 만드세요", "function¦ size¦<T extends { length: number }>¦(x: T)¦ {¦\n  return x.length;¦\n}", ["<T implements { length: number }>", "<T: length>", "(x: any)"], "extends로 제네릭이 갖춰야 할 모양을 제한합니다."),
  ],
  // 4단계 유틸리티 타입
  [
    b("User의 모든 속성을 생략할 수 있는 타입을 만드세요", "type¦ Draft¦ =¦ Partial¦<User>¦;", ["Required", "Readonly", "Optional"], "Partial<T>는 모든 속성을 선택(?)으로 바꿉니다."),
    b("User에서 name과 email만 골라 타입을 만드세요", 'type¦ Contact¦ =¦ Pick¦<User, "name" | "email">¦;', ["Omit", "Select", "<User, name, email>"], "Pick<T, 키>는 고른 속성만 남깁니다. Omit은 반대로 빼요."),
    b("User에서 password만 뺀 타입을 만드세요", 'type¦ SafeUser¦ =¦ Omit¦<User, "password">¦;', ["Pick", "Exclude", "Without"], "Omit<T, 키>는 그 속성만 빼고 나머지를 남깁니다."),
    b("함수 getUser가 돌려주는 타입을 꺼내세요", "type¦ U¦ =¦ ReturnType¦<typeof getUser>¦;", ["<getUser>", "Parameters", "keyof"], "ReturnType에는 함수의 타입을 넣어야 해서 typeof getUser 를 씁니다."),
  ],
  // 5단계 실전 패턴
  [
    b("값을 바꿀 수 없는 설정 객체를 만드세요", 'const¦ config¦ =¦ {¦\n  mode: "dark"¦\n}¦ as const¦;', ["as readonly", "readonly", ": const"], "as const를 붙이면 속성이 readonly가 되고 값이 리터럴 타입으로 고정됩니다."),
    b("타입 검사는 하되 추론된 타입은 그대로 두세요", 'const¦ routes¦ =¦ { home: "/" }¦ satisfies¦ Record<string, string>¦;', ["as", ":", "implements"], "satisfies는 모양만 검사하고, 변수의 타입은 좁게 추론된 그대로 둡니다."),
    b("unknown 값이 문자열인지 확인하는 타입 가드를 만드세요", 'function¦ isText(x: unknown)¦:¦ x is string¦ {¦\n  return typeof x === "string";¦\n}', ["boolean", "x as string", "string"], "반환 타입을 x is string 으로 쓰면 true일 때 x가 string으로 좁혀집니다."),
    b("찾은 요소를 입력창(HTMLInputElement)이라고 단언하세요", "const¦ input¦ =¦ el¦ as¦ HTMLInputElement¦;", ["is", ":", "satisfies"], "as 타입 은 \"이 값은 이 타입\"이라고 컴파일러에 알려 주는 타입 단언입니다. 실제 값을 바꾸지는 않아요."),
  ],
];
