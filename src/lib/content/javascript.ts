import { q, type Language } from "./q";

export const javascript: Language = {
  name: "JavaScript",
  ext: "js",
  file: "index.js",
  color: "#f0c02c",
  topics: "변수부터 비동기, 실전 패턴까지",
  tiers: [
    {
      title: "변수와 출력",
      units: [
        ["변수와 출력", "const와 let, 콘솔에 찍기"],
        ["문자열 다루기", "값을 끼워 넣고 다듬기"],
        ["숫자 계산", "나머지, 거듭제곱, 반올림"],
        ["자료형과 변환", "타입을 알아내고 바꾸기"],
      ],
      questions: [
        // 변수와 출력
        q("다시 바꾸지 않을 값 name을 선언하세요", '@@0@@ name = "코딩";', ["const"], ["const", "let", "var", "val"], "다시 할당하지 않을 값은 const로 선언합니다."),
        q("콘솔에 글자를 출력하세요", 'console.@@0@@("안녕");', ["log"], ["log", "print", "write", "echo"], "console.log는 개발자 도구 콘솔에 값을 출력합니다."),
        q("점수를 선언하고 10점 더하세요", "@@0@@ score = 0;\nscore @@1@@ 10;", ["let", "+="], ["let", "const", "+=", "=+", "++"], "값이 바뀌므로 let, 더해서 다시 넣을 땐 += 를 씁니다."),
        q("콘솔에 노란 경고를 출력하세요", "console.@@0@@(\"저장하지 않은 내용이 있어요\");", ["warn"], ["warn","alert","caution","notice"], "console.warn은 경고, console.error는 오류 모양으로 출력합니다."),
        q("아직 값이 없다는 뜻을 직접 넣으세요", "let user = @@0@@; // 아직 아무도 로그인하지 않음", ["null"], ["null","none","nil","empty"], "값이 '비어 있음'을 일부러 표시할 때는 null을 씁니다. Python의 None과 비슷합니다."),
        // 문자열 다루기
        q("문자열 안에 name 값을 넣으세요", "const msg = `Hi, @@0@@name}`;", ["${"], ["${", "#{", "{{", "%{"], "백틱(`) 문자열 안에서는 ${ } 로 값을 끼워 넣습니다."),
        q("단어의 글자 수를 구하세요", 'const word = "hello";\nconsole.log(word.@@0@@);', ["length"], ["length", "size", "count", "length()"], "length는 함수가 아니라 속성이라 괄호를 붙이지 않습니다."),
        q("문자열을 모두 대문자로 바꾸세요", "const loud = \"hi\".@@0@@();", ["toUpperCase"], ["toUpperCase","upper","toUpper","capitalize"], "toUpperCase()는 대문자로 바꾼 새 문자열을 돌려줍니다. 소문자는 toLowerCase()."),
        q("입력값 앞뒤의 공백을 없애세요", "const clean = input.@@0@@();", ["trim"], ["trim","strip","clean","chomp"], "trim()은 앞뒤 공백과 줄바꿈을 지운 새 문자열을 돌려줍니다. Python의 strip과 같습니다."),
        q("이메일에 @가 들어 있는지 확인하세요", "if (email.@@0@@(\"@\")) {\n  send(email);\n}", ["includes"], ["includes","contains","has","in"], "includes()는 문자열이나 배열에 그 값이 있으면 true를 돌려줍니다."),
        // 숫자 계산
        q("n이 짝수인지 확인하세요", "const isEven = n @@0@@ 2 === 0;", ["%"], ["%", "/", "//", "mod"], "% 는 나머지 연산자입니다. 2로 나눈 나머지가 0이면 짝수입니다."),
        q("2의 10제곱을 구하세요", "const big = 2 @@0@@ 10;", ["**"], ["**","^","pow","*"], "** 는 거듭제곱 연산자입니다. ^ 는 비트 XOR이라 전혀 다른 값이 나옵니다."),
        q("count를 1 늘리세요", "let count = 0;\ncount@@0@@;", ["++"], ["++","+1","=+","inc"], "++ 는 변수에 1을 더해 다시 넣습니다. count += 1 과 같습니다."),
        q("2.5를 반올림하세요", "const r = Math.@@0@@(2.5); // 3", ["round"], ["round","floor","trunc","fix"], "Math.round는 반올림, floor는 내림, ceil은 올림입니다."),
        q("소수 둘째 자리까지 보여 주세요", "const price = 3.14159;\nconsole.log(price.@@0@@(2));", ["toFixed"], ["toFixed", "round", "toString", "cut"], "toFixed(2)는 반올림해 소수 둘째 자리까지의 문자열로 만듭니다."),
        // 자료형과 변환
        q('값의 타입을 문자열로 알아내세요 ("number")', "console.log(@@0@@ 42);", ["typeof"], ["typeof", "instanceof", "type", "typeOf"], 'typeof는 "number", "string" 같은 타입 이름을 돌려줍니다.'),
        q("문자열 \"42\"를 숫자로 바꾸세요", "const n = @@0@@(\"42\");", [["Number","parseInt"]], ["Number","int","toNumber","Integer"], "Number()는 문자열 전체를 숫자로 바꿉니다. 바꿀 수 없으면 NaN이 됩니다."),
        q("\"3.14\"를 소수로 바꾸세요", "const price = @@0@@(\"3.14\");", [["parseFloat","Number"]], ["parseFloat","parseInt","toFloat","float"], "parseFloat는 소수점까지 읽습니다. parseInt는 3에서 멈춥니다."),
        q("숫자 42를 문자열로 바꾸세요", "const text = @@0@@(42);", ["String"], ["String", "Number", "text", "typeof"], 'String(42)는 "42"입니다.'),
        q("빈 문자열을 참/거짓으로 바꾸세요 (false)", 'console.log(@@0@@(""));', ["Boolean"], ["Boolean", "Number", "String", "typeof"], '"", 0, null, undefined, NaN은 거짓이고 나머지는 대부분 참입니다.'),
      ],
    },
    {
      title: "조건과 반복",
      units: [
        ["조건으로 나누기", "if와 switch로 갈라지기"],
        ["비교와 논리", "===, &&, ||, !"],
        ["for 반복", "횟수만큼, 요소마다 돌기"],
        ["while과 흐름 제어", "멈추고, 건너뛰고, 끝내기"],
      ],
      questions: [
        // 조건으로 나누기
        q("20살 이상이면 성인, 아니면 미성년을 출력하세요", '@@0@@ (age >= 20) {\n  console.log("성인");\n} @@1@@ {\n  console.log("미성년");\n}', ["if", "else"], ["if", "else", "elif", "then", "when"], "조건문은 if, 그 외의 경우는 else 블록에 씁니다."),
        q("90점 이상은 A, 80점 이상은 B", "if (score >= 90) {\n  grade = \"A\";\n} @@0@@ @@1@@ (score >= 80) {\n  grade = \"B\";\n}", ["else","if"], ["else","if","elif","elseif"], "조건을 이어서 검사할 때는 else if 두 단어를 씁니다. elif는 Python 문법입니다."),
        q("60점 이상이면 합격, 아니면 불합격", 'const label = score >= 60 @@0@@ "합격" @@1@@ "불합격";', ["?", ":"], ["?", ":", "||", "&&", "??"], "삼항 연산자: 조건 ? 참일 때 : 거짓일 때"),
        q("요일이 토요일이면 주말을 출력하세요", "@@0@@ (day) {\n  @@1@@ \"sat\":\n    console.log(\"주말\");\n    @@2@@;\n}", ["switch","case","break"], ["switch","case","break","when","stop","match"], "switch로 값을 비교하고, 각 경우는 case, 끝에는 break로 빠져나옵니다."),
        q("어느 case에도 맞지 않을 때를 처리하세요", "switch (day) {\n  case \"sat\":\n    console.log(\"주말\");\n    break;\n  @@0@@:\n    console.log(\"평일\");\n}", ["default"], ["default","else","otherwise","case"], "default는 맞는 case가 없을 때 실행됩니다."),
        // 비교와 논리
        q("20살 이상인지 확인하세요", "if (age @@0@@ 20) {\n  console.log(\"성인\");\n}", [">="], [">=","=>",">","≥"], ">= 는 크거나 같다는 뜻입니다. => 는 화살표 함수 기호입니다."),
        q("값과 타입이 모두 같은지 비교하세요", 'if (a @@0@@ b) {\n  console.log("같아요");\n}', ["==="], ["===", "==", "=", "!=="], "=== 는 타입 변환 없이 비교하는 엄격한 비교입니다."),
        q("로그인했고 관리자일 때만 실행하세요", "if (isLoggedIn @@0@@ isAdmin) {\n  showAdminMenu();\n}", ["&&"], ["&&", "||", "and", "&"], "&& 는 둘 다 참일 때만 참입니다. JavaScript에는 and 키워드가 없습니다."),
        q("관리자이거나 글쓴이면 수정을 허용하세요", "if (isAdmin @@0@@ isOwner) {\n  allowEdit();\n}", ["||"], ["||","&&","or","|"], "|| 는 둘 중 하나만 참이어도 참입니다."),
        q("로그인하지 않았을 때만 안내하세요", "if (@@0@@isLoggedIn) {\n  showLogin();\n}", ["!"], ["!","not","~","-"], "! 는 참과 거짓을 뒤집습니다. JavaScript에는 not 키워드가 없습니다."),
        // for 반복
        q("0부터 2까지 출력하는 반복문을 완성하세요", "for (@@0@@ i = 0; i < 3; i++) {\n  console.log(i);\n}", [["let", "var"]], ["let", "const", "int", "val"], "i는 계속 바뀌므로 const가 아닌 let을 씁니다."),
        q("3, 2, 1 순서로 출력하세요", "for (let i = 3; i > 0; i@@0@@) {\n  console.log(i);\n}", ["--"], ["--","++","-1","=-"], "-- 는 1씩 줄입니다. 거꾸로 셀 때 씁니다."),
        q("1부터 10까지 더하세요", "let sum = 0;\nfor (let i = 1; i @@0@@ 10; i++) {\n  sum @@1@@ i;\n}", ["<=","+="], ["<=","<","+=","=+","=="], "10까지 포함하려면 <=, 누적해서 더하기는 += 입니다."),
        q("배열의 값을 하나씩 꺼내 반복하세요", "for (const fruit @@0@@ fruits) {\n  console.log(fruit);\n}", ["of"], ["of","in","from","at"], "for...of는 배열의 값을 돌고, for...in은 객체의 키를 돕니다."),
        q("객체의 키를 하나씩 돌며 출력하세요", "for (const key @@0@@ user) {\n  console.log(key);\n}", ["in"], ["in","of","from","keys"], "for...in은 객체의 키 이름을 하나씩 꺼냅니다."),
        // while과 흐름 제어
        q("n이 0보다 클 동안 1씩 줄이세요", "let n = 3;\n@@0@@ (n > 0) {\n  n@@1@@;\n}", ["while", "--"], ["while", "for", "--", "-=", "repeat"], "조건이 참인 동안 반복은 while, 1 줄이기는 -- 입니다."),
        q("한 번은 실행하고, 3번 미만일 동안 다시 시도하세요", "let tries = 0;\n@@0@@ {\n  tries++;\n} @@1@@ (tries < 3);", ["do","while"], ["do","while","repeat","until","loop"], "do...while은 조건을 나중에 검사하므로 최소 한 번은 실행됩니다."),
        q("짝수는 건너뛰고 홀수만 출력하세요", "for (const n of nums) {\n  if (n % 2 === 0) @@0@@;\n  console.log(n);\n}", ["continue"], ["continue","break","skip","next"], "continue는 이번 반복의 나머지를 건너뛰고 다음 반복으로 갑니다."),
        q("음수를 만나면 반복을 멈추세요", "for (const n of nums) {\n  if (n < 0) @@0@@;\n  total += n;\n}", ["break"], ["break","continue","exit","stop"], "break는 반복문을 바로 끝냅니다."),
        q("사용자가 없으면 함수를 바로 끝내세요", "function pay(user) {\n  if (!user) @@0@@;\n  charge(user);\n}", ["return"], ["return","break","exit","continue"], "함수 안에서 return을 만나면 그 자리에서 끝납니다. 조건을 먼저 걸러 내는 이런 방식을 가드라고 합니다."),
      ],
    },
    {
      title: "함수와 배열",
      units: [
        ["함수 만들기", "값을 받고 돌려주기"],
        ["배열 넣고 빼기", "추가, 자르기, 정렬"],
        ["배열 바꾸고 모으기", "map, filter, reduce"],
        ["찾고 꺼내기", "find, some, 구조 분해"],
      ],
      questions: [
        // 함수 만들기
        q("두 수를 더해 돌려주는 함수를 만드세요", "@@0@@ add(a, b) {\n  @@1@@ a + b;\n}", ["function","return"], ["function","def","func","return","yield"], "함수는 function 키워드로 만들고, 결과는 return으로 돌려줍니다."),
        q("제곱을 구하는 화살표 함수를 만드세요", "const square = (n) @@0@@ n * n;", ["=>"], ["=>","->","==>",":"], "화살표 함수에서 중괄호를 생략하면 => 뒤의 값이 바로 반환됩니다."),
        q("이름이 없으면 '손님'을 쓰세요", "function greet(name @@0@@ \"손님\") {\n  return `안녕, ${name}`;\n}", ["="], ["=", ":", "??", "||"], "매개변수 뒤에 = 기본값 을 쓰면 값이 없을 때 그 값을 씁니다."),
        q("몇 개든 받아서 모두 더하는 함수", "function sum(@@0@@nums) {\n  return nums.reduce((a, b) => a + b, 0);\n}", ["..."], ["...","*","&","[]"], "매개변수 앞의 ... 는 나머지 인자를 배열로 모읍니다."),
        q("넘겨받은 함수 fn을 실행하세요", "function run(fn) {\n  @@0@@;\n}", ["fn()"], ["fn()", "fn", "run()", "new fn"], "함수도 값처럼 넘길 수 있습니다. 괄호를 붙이면 그때 실행됩니다."),
        // 배열 넣고 빼기
        q("할 일 목록 끝에 항목을 추가하세요", "todos.@@0@@(\"우유 사기\");", ["push"], ["push","add","append","insert"], "push는 배열 끝에 요소를 넣습니다. Python의 append와 같은 역할입니다."),
        q("배열의 마지막 요소를 꺼내고 지우세요", "const last = stack.@@0@@();", ["pop"], ["pop","shift","remove","last"], "pop은 마지막 요소를 빼서 돌려줍니다. 맨 앞을 빼려면 shift."),
        q("두 배열을 이어 붙이세요", "const all = a.@@0@@(b);", ["concat"], ["concat","merge","join","append"], "concat은 두 배열을 이은 새 배열을 돌려줍니다. [...a, ...b] 와 같습니다."),
        q("앞에서 3개만 잘라 새 배열을 만드세요", "const firstThree = items.@@0@@(0, 3);", ["slice"], ["slice","splice","cut","take"], "slice는 원본을 바꾸지 않습니다. splice는 원본에서 요소를 빼 버립니다."),
        q("숫자 배열을 작은 수부터 정렬하세요", "nums.sort((a, b) => a @@0@@ b);", ["-"], ["-","+","<",">"], "비교 함수가 음수를 돌려주면 a가 앞에 옵니다. a - b 는 오름차순입니다."),
        // 배열 바꾸고 모으기
        q("배열의 모든 수를 두 배로 만드세요", "const doubled = nums.@@0@@((n) @@1@@ n * 2);", ["map", "=>"], ["map", "filter", "=>", "->", "forEach"], "map은 새 배열을 돌려주고, 화살표 함수는 => 로 씁니다."),
        q("20살 이상인 사용자만 남기세요", "const adults = users.@@0@@(u => u.age >= 20);", ["filter"], ["filter", "map", "find", "some"], "filter는 조건이 참인 요소만 모아 새 배열을 만듭니다."),
        q("배열의 합을 구하세요", "const sum = nums.@@0@@((acc, n) => acc + n, @@1@@);", ["reduce", "0"], ["reduce", "map", "0", "null", "[]"], "reduce는 누적값(acc)을 이어 가며 하나의 값으로 줄입니다. 시작값은 0."),
        q("이름들을 쉼표로 이어 한 문자열로 만드세요", "const csv = names.@@0@@(\",\");", ["join"], ["join","concat","split","merge"], "join은 배열 요소 사이에 구분자를 넣어 문자열로 만듭니다."),
        q("공백을 기준으로 문장을 단어로 나누세요", "const words = \"나는 코드를 쓴다\".@@0@@(\" \");", ["split"], ["split","join","slice","cut"], "split은 문자열을 구분자로 잘라 배열로 만듭니다. join의 반대입니다."),
        // 찾고 꺼내기
        q("관리자인 첫 사용자를 찾으세요", "const admin = users.@@0@@((u) => u.role === \"admin\");", ["find"], ["find","filter","search","get"], "find는 조건에 맞는 첫 요소 하나를 돌려줍니다. 없으면 undefined."),
        q("미성년자가 한 명이라도 있는지 확인하세요", "const hasMinor = users.@@0@@((u) => u.age < 20);", ["some"], ["some","every","any","includes"], "some은 하나라도 조건에 맞으면 true입니다."),
        q("모든 점수가 60점 이상인지 확인하세요", "const allPassed = scores.@@0@@((s) => s >= 60);", ["every"], ["every","some","all","each"], "every는 모든 요소가 조건에 맞아야 true입니다."),
        q("배열에서 첫째와 둘째 값을 꺼내세요", "const @@0@@first, second@@1@@ = colors;", ["[","]"], ["[","]","{","}"], "배열 구조 분해는 대괄호, 객체 구조 분해는 중괄호를 씁니다."),
        q("user 객체에서 name과 age를 꺼내세요", "const @@0@@ name, age @@1@@ = user;", ["{", "}"], ["{", "}", "[", "]"], "객체 구조 분해는 중괄호 { } 를 씁니다. 배열은 대괄호 [ ]."),
      ],
    },
    {
      title: "객체와 비동기",
      units: [
        ["객체 다루기", "없는 값에 대비하고 꺼내기"],
        ["클래스", "객체를 찍어 내는 틀"],
        ["Promise와 타이머", "나중에 끝나는 일 이어 가기"],
        ["async와 에러 처리", "기다리고, 실패에 대비하기"],
      ],
      questions: [
        // 객체 다루기
        q("address가 없어도 오류 없이 city를 읽으세요", "const city = user.address@@0@@city;", ["?."], ["?.", ".", "?", "!."], "?. (옵셔널 체이닝)은 앞 값이 null/undefined면 멈추고 undefined를 돌려줍니다."),
        q("size가 null이나 undefined일 때만 10을 쓰세요", "const size = options.size @@0@@ 10;", ["??"], ["??", "||", "?:", "&&"], "?? 는 null/undefined일 때만 대체합니다. || 는 0이나 빈 문자열도 대체해 버립니다."),
        q("객체의 키 이름만 배열로 꺼내세요", "const keys = Object.@@0@@(user);", ["keys"], ["keys","entries","values","names"], "Object.keys는 키, values는 값, entries는 [키, 값] 쌍을 돌려줍니다."),
        q("user에 age라는 키가 있는지 확인하세요", 'if (@@0@@ in user) {\n  console.log(user.age);\n}', ['"age"'], ['"age"', "age", "user.age", "[age]"], "키 이름은 문자열로 씁니다. 따옴표가 없으면 age라는 변수를 찾습니다."),
        q("age가 없으면 20을 쓰며 꺼내세요", 'const user = { name: "민지" };\nconst { name, age @@0@@ 20 } = user;', ["="], ["=", ":", "??", "||"], "구조 분해에서 = 뒤의 값은 그 속성이 undefined일 때만 쓰입니다."),
        // 클래스
        q("생성자에서 이름을 저장하세요", "class User {\n  @@0@@(name) {\n    @@1@@.name = name;\n  }\n}", ["constructor","this"], ["constructor","init","this","self","__init__"], "클래스의 생성자 이름은 constructor이고, 만들어질 객체는 this로 가리킵니다."),
        q("User 클래스로 객체를 만드세요", "const u = @@0@@ User(\"민수\");", ["new"], ["new","create","make","init"], "클래스로 객체를 만들 때는 new를 붙입니다."),
        q("속성처럼 읽히는 fullName을 만드세요", "class User {\n  @@0@@ fullName() {\n    return this.first + \" \" + this.last;\n  }\n}\nuser.fullName; // 괄호 없이", ["get"], ["get","set","static","fn"], "get을 붙인 메서드는 괄호 없이 속성처럼 읽힙니다."),
        q("바깥에서 볼 수 없는 비공개 필드를 만드세요", "class Account {\n  @@0@@balance = 0;\n}", ["#"], ["#","_","private","$"], "# 으로 시작하는 필드는 클래스 밖에서 읽거나 바꿀 수 없습니다. _ 는 관례일 뿐 막지 못합니다."),
        q("Dog가 Animal을 상속하고 부모 생성자를 부르세요", "class Dog @@0@@ Animal {\n  constructor(name) {\n    @@1@@(name);\n  }\n}", ["extends", "super"], ["extends", "implements", "super", "this", "parent"], "상속은 extends, 부모 생성자 호출은 super() 입니다."),
        // Promise와 타이머
        q("ms 밀리초 뒤에 끝나는 Promise를 만드세요", "function wait(ms) {\n  return new @@0@@((resolve) => setTimeout(@@1@@, ms));\n}", ["Promise","resolve"], ["Promise","Future","resolve","reject","done"], "new Promise에 넘긴 함수의 resolve를 부르면 Promise가 성공으로 끝납니다."),
        q("응답이 오면 JSON으로 읽으세요 (then 사용)", "fetch(url).@@0@@((res) => res.json());", ["then"], ["then","next","after","done"], "then은 Promise가 성공하면 실행할 함수를 등록합니다."),
        q("실패하면 showError를 실행하세요", "loadUser()\n  .then(show)\n  .@@0@@(showError);", ["catch"], ["catch","error","fail","except"], ".catch는 Promise가 실패했을 때 실행됩니다. await에서는 try/catch를 씁니다."),
        q("1초 뒤에 한 번 실행하세요", "@@0@@(() => console.log(\"끝\"), 1000);", ["setTimeout"], ["setTimeout","setInterval","delay","sleep"], "setTimeout은 한 번, setInterval은 일정한 간격으로 계속 실행합니다."),
        q("둘 중 가장 먼저 끝난 결과만 쓰세요 (성공이든 실패든)", "const fastest = await Promise.@@0@@([a(), b()]);", ["race"], ["race","all","first","any"], "race는 가장 먼저 끝난 하나를 따릅니다. any는 가장 먼저 '성공한' 것만 봅니다."),
        // async와 에러 처리
        q("데이터를 받아올 때까지 기다리세요", "@@0@@ function load(url) {\n  const res = @@1@@ fetch(url);\n  return res.json();\n}", ["async", "await"], ["async", "await", "yield", "defer"], "await은 async 함수 안에서만 쓸 수 있습니다."),
        q("응답이 실패면 오류를 일으키세요", "if (!res.ok) @@0@@ new Error(\"요청 실패\");", ["throw"], ["throw","raise","return","error"], "throw로 오류를 던지면 가장 가까운 catch가 받습니다. raise는 Python입니다."),
        q("JSON 파싱 실패를 잡아내세요", "@@0@@ {\n  JSON.parse(text);\n} @@1@@ (err) {\n  console.error(err);\n}", ["try", "catch"], ["try", "catch", "except", "finally", "error"], "오류가 날 수 있는 코드는 try에, 처리는 catch에 씁니다."),
        q("성공하든 실패하든 마지막에 스피너를 숨기세요", "try {\n  await save();\n} catch (e) {\n  alert(\"실패\");\n} @@0@@ {\n  hideSpinner();\n}", ["finally"], ["finally","always","else","end"], "finally 블록은 오류가 나든 안 나든 마지막에 항상 실행됩니다."),
        q("두 요청이 모두 끝날 때까지 기다리세요", "const [a, b] = await Promise.@@0@@([loadA(), loadB()]);", ["all"], ["all", "race", "any", "each"], "Promise.all은 모두 끝나면 결과를 배열로 돌려줍니다. race는 가장 먼저 끝난 하나만."),
      ],
    },
    {
      title: "실전 패턴",
      units: [
        ["모듈과 저장", "내보내고 가져오고 저장하기"],
        ["서버와 통신", "fetch로 보내고 받기"],
        ["화면 다루기", "요소를 찾고 이벤트 달기"],
        ["데이터 정리와 기본값", "중복 없애기, 묶기, 복사하기"],
      ],
      questions: [
        // 모듈과 저장
        q("다른 파일에서 쓸 수 있게 함수를 내보내세요", "@@0@@ function add(a, b) {\n  return a + b;\n}", ["export"], ["export","module","public","exports"], "export를 붙이면 다른 파일에서 import로 가져올 수 있습니다."),
        q("math.js에서 add를 가져오세요", "@@0@@ { add } @@1@@ \"./math.js\";", ["import","from"], ["import","require","from","of","in"], "ES 모듈은 import { 이름 } from \"경로\" 로 가져옵니다."),
        q("파일의 대표 값으로 내보내세요", "export @@0@@ function App() {\n  return null;\n}", ["default"], ["default","main","module","only"], "export default는 파일당 하나이고, 가져올 때 중괄호 없이 이름을 정합니다."),
        q("할 일 배열을 문자열로 바꿔 저장하세요", "localStorage.setItem(\"todos\", JSON.@@0@@(todos));", ["stringify"], ["stringify","parse","encode","toString"], "JSON.stringify는 객체를 JSON 문자열로 바꿉니다. 되돌릴 땐 parse."),
        q("저장해 둔 할 일 목록을 다시 객체로 바꾸세요", 'const todos = JSON.@@0@@(localStorage.getItem("todos"));', ["parse"], ["parse", "stringify", "load", "decode"], "localStorage에는 문자열만 저장되므로 JSON.parse로 되돌립니다. 저장할 땐 stringify."),
        // 서버와 통신
        q("응답을 JSON으로 읽으세요", 'const res = await fetch("/api/users");\nconst users = await res.@@0@@();', ["json"], ["json", "text", "data", "parse"], "res.json()은 응답 본문을 JSON으로 해석하는 Promise를 돌려줍니다."),
        q("응답이 성공(200번대)이 아니면 오류로 처리하세요", "if (!res.@@0@@) throw new Error(res.statusText);", ["ok"], ["ok","success","status","done"], "fetch는 404, 500 에도 실패하지 않습니다. res.ok로 직접 확인해야 합니다."),
        q("POST 방식으로 요청을 보내세요", "await fetch(\"/api/todos\", {\n  @@0@@: \"POST\",\n  body: JSON.stringify(todo),\n});", ["method"], ["method","type","verb","action"], "fetch의 두 번째 인자에서 method로 요청 방식을 정합니다. 기본은 GET."),
        q("본문이 JSON이라고 서버에 알리세요", "headers: { \"Content-Type\": \"application/@@0@@\" }", ["json"], ["json","text","js","object"], "JSON을 보낼 때 Content-Type은 application/json 입니다."),
        q("주소의 ?q= 값을 읽으세요", "const params = new @@0@@(location.search);\nconst q = params.@@1@@(\"q\");", ["URLSearchParams","get"], ["URLSearchParams","URL","get","read","query"], "URLSearchParams는 ?a=1&b=2 같은 문자열을 다루고, get으로 값을 꺼냅니다."),
        // 화면 다루기
        q("id가 save인 요소를 찾으세요", "const btn = document.@@0@@(\"#save\");", ["querySelector"], ["querySelector","getElement","find","select"], "querySelector는 CSS 선택자로 첫 번째 요소를 찾습니다."),
        q("제목 요소의 글자를 바꾸세요", "title.@@0@@ = \"완료!\";", ["textContent"], ["textContent","text","value","content"], "textContent는 요소 안의 글자를 읽고 바꿉니다. HTML로 해석하지 않아 안전합니다."),
        q("버튼을 누르면 onClick을 실행하세요", "button.@@0@@(\"click\", onClick);", ["addEventListener"], ["addEventListener","on","listen","bind"], "addEventListener(이벤트 이름, 함수)로 이벤트를 연결합니다."),
        q("메뉴의 open 클래스를 켰다 껐다 하세요", "menu.classList.@@0@@(\"open\");", ["toggle"], ["toggle","switch","flip","change"], "classList.toggle은 클래스가 있으면 빼고, 없으면 넣습니다."),
        q("입력이 멈추고 0.3초 뒤에 검색하세요", "clearTimeout(timer);\ntimer = @@0@@(() => search(q), 300);", ["setTimeout"], ["setTimeout", "setInterval", "delay", "sleep"], "이전 타이머를 지우고 새로 거는 것이 디바운스입니다. 한 번 실행은 setTimeout."),
        // 데이터 정리와 기본값
        q("태그 배열에서 중복을 없애세요", "const unique = [...new @@0@@(tags)];", ["Set"], ["Set", "Map", "Array", "List"], "Set은 같은 값을 한 번만 담습니다. 다시 펼쳐서 배열로 만듭니다."),
        q("객체의 키와 값을 함께 돌며 출력하세요", "for (const [key, value] of Object.@@0@@(obj)) {\n  console.log(key, value);\n}", ["entries"], ["entries", "keys", "values", "items"], "Object.entries는 [키, 값] 쌍의 배열을 돌려줍니다."),
        q("중첩된 객체까지 통째로 복사하세요", "const copy = @@0@@(state);", ["structuredClone"], ["structuredClone","Object.assign","clone","copy"], "structuredClone은 깊은 복사를 합니다. 전개 연산자와 Object.assign은 한 단계만 복사합니다."),
        q("원본은 두고 정렬된 새 배열을 만드세요", "const sorted = prices.@@0@@((a, b) => a - b);", ["toSorted"], ["toSorted", "sort", "sorted", "order"], "sort는 원본을 바꾸고, toSorted는 정렬된 새 배열을 돌려줍니다."),
        q("사용자를 역할별로 묶으세요", "const byRole = Object.@@0@@(users, (u) => u.role);", ["groupBy"], ["groupBy","group","partition","entries"], "Object.groupBy는 함수가 돌려준 값을 키로 삼아 배열을 묶습니다."),
      ],
    },
  ],
};
