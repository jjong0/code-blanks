import { q, type Language } from "./q";

export const javascript: Language = {
  name: "JavaScript",
  ext: "js",
  file: "index.js",
  color: "#c99400",
  topics: "변수부터 비동기, 실전 패턴까지",
  tiers: [
    {
      title: "변수와 출력",
      questions: [
        q("다시 바꾸지 않을 값 name을 선언하세요", '@@0@@ name = "코딩";', ["const"], ["const", "let", "var", "val"], "다시 할당하지 않을 값은 const로 선언합니다."),
        q("콘솔에 글자를 출력하세요", 'console.@@0@@("안녕");', ["log"], ["log", "print", "write", "echo"], "console.log는 개발자 도구 콘솔에 값을 출력합니다."),
        q("문자열 안에 name 값을 넣으세요", "const msg = `Hi, @@0@@name}`;", ["${"], ["${", "#{", "{{", "%{"], "백틱(`) 문자열 안에서는 ${ } 로 값을 끼워 넣습니다."),
        q('값의 타입을 문자열로 알아내세요 ("number")', "console.log(@@0@@ 42);", ["typeof"], ["typeof", "instanceof", "type", "typeOf"], 'typeof는 "number", "string" 같은 타입 이름을 돌려줍니다.'),
        q("n이 짝수인지 확인하세요", "const isEven = n @@0@@ 2 === 0;", ["%"], ["%", "/", "//", "mod"], "% 는 나머지 연산자입니다. 2로 나눈 나머지가 0이면 짝수입니다."),
        q("점수를 선언하고 10점 더하세요", "@@0@@ score = 0;\nscore @@1@@ 10;", ["let", "+="], ["let", "const", "+=", "=+", "++"], "값이 바뀌므로 let, 더해서 다시 넣을 땐 += 를 씁니다."),
      ],
    },
    {
      title: "조건과 반복",
      questions: [
        q("20살 이상이면 성인, 아니면 미성년을 출력하세요", '@@0@@ (age >= 20) {\n  console.log("성인");\n} @@1@@ {\n  console.log("미성년");\n}', ["if", "else"], ["if", "else", "elif", "then", "when"], "조건문은 if, 그 외의 경우는 else 블록에 씁니다."),
        q("값과 타입이 모두 같은지 비교하세요", 'if (a @@0@@ b) {\n  console.log("같아요");\n}', ["==="], ["===", "==", "=", "!=="], "=== 는 타입 변환 없이 비교하는 엄격한 비교입니다."),
        q("0부터 2까지 출력하는 반복문을 완성하세요", "for (@@0@@ i = 0; i < 3; i++) {\n  console.log(i);\n}", [["let", "var"]], ["let", "const", "int", "val"], "i는 계속 바뀌므로 const가 아닌 let을 씁니다."),
        q("n이 0보다 클 동안 1씩 줄이세요", "let n = 3;\n@@0@@ (n > 0) {\n  n@@1@@;\n}", ["while", "--"], ["while", "for", "--", "-=", "repeat"], "조건이 참인 동안 반복은 while, 1 줄이기는 -- 입니다."),
        q("60점 이상이면 합격, 아니면 불합격", 'const label = score >= 60 @@0@@ "합격" @@1@@ "불합격";', ["?", ":"], ["?", ":", "||", "&&", "??"], "삼항 연산자: 조건 ? 참일 때 : 거짓일 때"),
        q("로그인했고 관리자일 때만 실행하세요", "if (isLoggedIn @@0@@ isAdmin) {\n  showAdminMenu();\n}", ["&&"], ["&&", "||", "and", "&"], "&& 는 둘 다 참일 때만 참입니다. JavaScript에는 and 키워드가 없습니다."),
      ],
    },
    {
      title: "함수와 배열",
      questions: [
        q("배열의 모든 수를 두 배로 만드세요", "const doubled = nums.@@0@@((n) @@1@@ n * 2);", ["map", "=>"], ["map", "filter", "=>", "->", "forEach"], "map은 새 배열을 돌려주고, 화살표 함수는 => 로 씁니다."),
        q("20살 이상인 사용자만 남기세요", "const adults = users.@@0@@(u => u.age >= 20);", ["filter"], ["filter", "map", "find", "some"], "filter는 조건이 참인 요소만 모아 새 배열을 만듭니다."),
        q("배열의 합을 구하세요", "const sum = nums.@@0@@((acc, n) => acc + n, @@1@@);", ["reduce", "0"], ["reduce", "map", "0", "null", "[]"], "reduce는 누적값(acc)을 이어 가며 하나의 값으로 줄입니다. 시작값은 0."),
        q("user 객체에서 name과 age를 꺼내세요", "const @@0@@ name, age @@1@@ = user;", ["{", "}"], ["{", "}", "[", "]"], "객체 구조 분해는 중괄호 { } 를 씁니다. 배열은 대괄호 [ ]."),
        q("user를 복사하면서 age만 바꾸세요", "const copy = { @@0@@user, age: 30 };", ["..."], ["...", "*", "&", "@"], "전개 연산자 ... 는 객체의 속성을 펼쳐서 복사합니다."),
        q("이름이 없으면 '손님'을 쓰세요", "function greet(name @@0@@ \"손님\") {\n  return `안녕, ${name}`;\n}", ["="], ["=", ":", "??", "||"], "매개변수 뒤에 = 기본값 을 쓰면 값이 없을 때 그 값을 씁니다."),
      ],
    },
    {
      title: "객체와 비동기",
      questions: [
        q("데이터를 받아올 때까지 기다리세요", "@@0@@ function load(url) {\n  const res = @@1@@ fetch(url);\n  return res.json();\n}", ["async", "await"], ["async", "await", "yield", "defer"], "await은 async 함수 안에서만 쓸 수 있습니다."),
        q("JSON 파싱 실패를 잡아내세요", "@@0@@ {\n  JSON.parse(text);\n} @@1@@ (err) {\n  console.error(err);\n}", ["try", "catch"], ["try", "catch", "except", "finally", "error"], "오류가 날 수 있는 코드는 try에, 처리는 catch에 씁니다."),
        q("두 요청이 모두 끝날 때까지 기다리세요", "const [a, b] = await Promise.@@0@@([loadA(), loadB()]);", ["all"], ["all", "race", "any", "each"], "Promise.all은 모두 끝나면 결과를 배열로 돌려줍니다. race는 가장 먼저 끝난 하나만."),
        q("address가 없어도 오류 없이 city를 읽으세요", "const city = user.address@@0@@city;", ["?."], ["?.", ".", "?", "!."], "?. (옵셔널 체이닝)은 앞 값이 null/undefined면 멈추고 undefined를 돌려줍니다."),
        q("size가 null이나 undefined일 때만 10을 쓰세요", "const size = options.size @@0@@ 10;", ["??"], ["??", "||", "?:", "&&"], "?? 는 null/undefined일 때만 대체합니다. || 는 0이나 빈 문자열도 대체해 버립니다."),
        q("Dog가 Animal을 상속하고 부모 생성자를 부르세요", "class Dog @@0@@ Animal {\n  constructor(name) {\n    @@1@@(name);\n  }\n}", ["extends", "super"], ["extends", "implements", "super", "this", "parent"], "상속은 extends, 부모 생성자 호출은 super() 입니다."),
      ],
    },
    {
      title: "실전 패턴",
      questions: [
        q("응답을 JSON으로 읽으세요", 'const res = await fetch("/api/users");\nconst users = await res.@@0@@();', ["json"], ["json", "text", "data", "parse"], "res.json()은 응답 본문을 JSON으로 해석하는 Promise를 돌려줍니다."),
        q("태그 배열에서 중복을 없애세요", "const unique = [...new @@0@@(tags)];", ["Set"], ["Set", "Map", "Array", "List"], "Set은 같은 값을 한 번만 담습니다. 다시 펼쳐서 배열로 만듭니다."),
        q("객체의 키와 값을 함께 돌며 출력하세요", "for (const [key, value] of Object.@@0@@(obj)) {\n  console.log(key, value);\n}", ["entries"], ["entries", "keys", "values", "items"], "Object.entries는 [키, 값] 쌍의 배열을 돌려줍니다."),
        q("저장해 둔 할 일 목록을 다시 객체로 바꾸세요", 'const todos = JSON.@@0@@(localStorage.getItem("todos"));', ["parse"], ["parse", "stringify", "load", "decode"], "localStorage에는 문자열만 저장되므로 JSON.parse로 되돌립니다. 저장할 땐 stringify."),
        q("입력이 멈추고 0.3초 뒤에 검색하세요", "clearTimeout(timer);\ntimer = @@0@@(() => search(q), 300);", ["setTimeout"], ["setTimeout", "setInterval", "delay", "sleep"], "이전 타이머를 지우고 새로 거는 것이 디바운스입니다. 한 번 실행은 setTimeout."),
        q("이 파일의 기본 내보내기로 App을 지정하세요", "@@0@@ @@1@@ function App() {\n  return null;\n}", ["export", "default"], ["export", "default", "module", "public", "import"], "export default는 파일당 하나, import App from './App' 으로 가져옵니다."),
      ],
    },
  ],
};
