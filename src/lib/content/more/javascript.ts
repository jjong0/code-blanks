import { b, o, q, x, type LessonItem } from "../q";

/** 유닛마다 두 번째 레슨: [단계][유닛][문제]. 빈칸 5개 + 출력 맞히기, 버그 찾기, 코드 만들기 하나씩 */
export const javascriptMore: LessonItem[][][] = [
  // 1단계 변수와 출력
  [
    // 변수와 출력
    [
      q("나중에 바꿀 수 있는 변수 age를 만드세요", "@@0@@ age = 20;\nage = 21;", ["let"], ["let", "const", "int", "def"], "값을 바꿀 변수는 let, 바꾸지 않을 값은 const로 만듭니다."),
      q("이 줄을 주석으로 만드세요", "@@0@@ 나중에 고칠 것", ["//"], ["//", "#", "--", "<!--"], "// 뒤의 글은 실행되지 않습니다."),
      q("두 값을 한 줄에 띄어서 출력하세요", 'console.log("점수"@@0@@ 90);', [","], [",", "+", ";", "&"], "쉼표로 나눠 넣으면 빈칸을 하나씩 두고 출력합니다."),
      q("오류를 빨갛게 출력하세요", 'console.@@0@@("저장 실패");', ["error"], ["error", "red", "fail", "danger"], "error는 콘솔에 오류로 표시돼 찾기 쉽습니다."),
      q("객체 배열을 표로 출력하세요", 'console.@@0@@([{ name: "민지", age: 20 }]);', ["table"], ["table", "grid", "list", "rows"], "값이 많을 때 console.table이 보기 편합니다."),
      o("값을 넣지 않은 변수는 무엇일까요?", "let a;\nlet b = null;\nconsole.log(a);\nconsole.log(b);", "undefined\nnull", ["null\nnull", "undefined\nundefined", "0\nnull"], "아무것도 넣지 않으면 undefined입니다. null은 비어 있다고 직접 적은 값이에요."),
      x("준호가 나와야 하는데 이름을 이미 썼다는 에러가 나요", 'let name = "민지";\n¦let name = "준호";\nconsole.log(name);', 'name = "준호";', "let은 만들 때 한 번만 씁니다. 값을 바꿀 때는 이름만 적으세요."),
      b("price에 3000을 넣고 콘솔에 출력하세요", "const¦ price¦ =¦ 3000¦;¦\nconsole.log(¦price¦);", ["==", "print(", '"price"'], "따옴표로 감싼 \"price\"는 변수가 아니라 글자입니다."),
    ],
    // 문자열 다루기
    [
      q("두 문자열을 이어 붙이세요", 'const full = "김" @@0@@ "민지";', ["+"], ["+", "&", ".", ","], "문자열끼리 +를 쓰면 이어 붙습니다."),
      q("앞의 세 글자만 잘라내세요 (jav)", 'const word = "javascript";\nconsole.log(word.slice(@@0@@, 3));', ["0"], ["0", "1", "3", "-3"], "slice(시작, 끝)에서 끝 번호는 들어가지 않습니다."),
      q("'사과'를 '배'로 바꾸세요", 'const text = "사과 주스";\nconsole.log(text.@@0@@("사과", "배"));', ["replace"], ["replace", "change", "swap", "edit"], "replace는 처음 나온 것 하나만 바꿉니다. 모두 바꾸려면 replaceAll을 쓰세요."),
      q("파일 이름이 .png로 끝나는지 확인하세요", 'file.@@0@@(".png")', ["endsWith"], ["endsWith", "startsWith", "lastOf", "has"], "startsWith는 앞부분, endsWith는 끝부분을 봅니다."),
      q("숫자 앞을 0으로 채워 두 자리로 만드세요 (07)", 'String(7).@@0@@(2, "0")', ["padStart"], ["padStart", "padEnd", "fill", "repeat"], "시계나 날짜를 두 자리로 맞출 때 자주 씁니다."),
      o("문자열의 글자는 몇 번부터 셀까요?", 'const word = "cat";\nconsole.log(word[0]);\nconsole.log(word[3]);', "c\nundefined", ["c\nt", "a\nundefined", "undefined\nt"], "0부터 세므로 마지막 t는 2번입니다. 없는 자리는 undefined예요."),
      x("앞뒤 공백을 뗀 값이 나와야 하는데 그대로예요", 'let input = "  민지  ";\n¦input.trim();\nconsole.log(`[${input}]`);', "input = input.trim();", "문자열 메서드는 원래 값을 바꾸지 않습니다. 돌려준 값을 다시 담으세요."),
      b("이메일에서 @ 앞부분만 꺼내세요", 'const id¦ =¦ email¦.split("@")¦[0]¦;', ["[1]", '.join("@")', ".first()"], '"@"에서 나눈 배열의 첫 번째가 아이디입니다.'),
    ],
    // 숫자 계산
    [
      q("score에 5를 더해 다시 담으세요", "let score = 10;\nscore @@0@@ 5;", ["+="], ["+=", "=+", "++", "=="], "score += 5는 score = score + 5와 같습니다."),
      q("3.9에서 소수점 아래를 버리세요 (3)", "console.log(Math.@@0@@(3.9));", ["floor"], ["floor", "round", "ceil", "cut"], "floor는 내림, ceil은 올림, round는 반올림입니다."),
      q("셋 중 가장 큰 수를 구하세요", "console.log(Math.@@0@@(3, 9, 5));", ["max"], ["max", "top", "high", "sum"], "Math.max는 넘긴 값 중 가장 큰 수를 돌려줍니다."),
      q("더하기를 먼저 계산하세요 (결과 20)", "console.log(@@0@@2 + 3@@1@@ * 4);", ["(", ")"], ["(", ")", "[", "]"], "괄호가 없으면 3 * 4를 먼저 계산해 14가 됩니다."),
      q("1부터 6까지의 정수를 무작위로 뽑으세요", "const dice = Math.floor(Math.@@0@@() * 6) + 1;", ["random"], ["random", "dice", "rand", "any"], "random()은 0 이상 1 미만의 소수입니다. 6을 곱해 내리고 1을 더하세요."),
      o("0.1과 0.2를 더하면 정확히 0.3일까요?", "const sum = 0.1 + 0.2;\nconsole.log(sum === 0.3);\nconsole.log(sum.toFixed(1));", "false\n0.3", ["true\n0.3", "false\n0.30", "true\n0.30"], "컴퓨터는 소수를 아주 조금 다르게 저장합니다. 돈 계산은 원 단위 정수로 하는 것이 안전해요."),
      x("평균 20이 나와야 하는데 25가 나와요", "const a = 10;\nconst b = 30;\n¦const avg = a + b / 2;\nconsole.log(avg);", "const avg = (a + b) / 2;", "나누기를 먼저 계산합니다. 더한 뒤 나누려면 괄호로 묶으세요."),
      b("가격 price에서 10% 할인한 값을 sale에 넣으세요", "const¦ sale¦ =¦ price¦ *¦ 0.9¦;", ["0.1", "-", "10%"], "10%를 뺀 나머지 90%를 곱합니다."),
    ],
    // 자료형과 변환
    [
      q("값이 숫자가 아닌지(NaN) 확인하세요", 'const n = Number("abc");\nconsole.log(Number.@@0@@(n));', ["isNaN"], ["isNaN", "isNull", "notNumber", "isEmpty"], "NaN은 자기 자신과도 같지 않아 ===로는 확인할 수 없습니다."),
      q("\"20px\"에서 앞의 정수만 읽으세요", 'const n = @@0@@("20px", 10);', ["parseInt"], ["parseInt", "Number", "toInt", "String"], "parseInt는 읽을 수 있는 곳까지만 읽습니다. Number는 NaN이 돼요."),
      q("값이 배열인지 확인하세요", "console.log(Array.@@0@@([1, 2]));", ["isArray"], ["isArray", "typeof", "from", "check"], 'typeof 배열은 "object"라서 구별되지 않습니다.'),
      q("값을 참/거짓으로 바꾸세요", "const hasName = @@0@@name;", ["!!"], ["!!", "!", "??", "~"], "!를 두 번 쓰면 참/거짓 값으로 바뀝니다. Boolean(name)과 같아요."),
      q("아주 큰 정수를 정확히 담으세요", "const big = 9007199254740993@@0@@;", ["n"], ["n", "L", "b", "i"], "숫자 끝에 n을 붙이면 BigInt가 되어 큰 정수도 정확합니다."),
      o("typeof는 각각 무엇이라고 할까요?", 'console.log(typeof "3");\nconsole.log(typeof 3);\nconsole.log(typeof [3]);', "string\nnumber\nobject", ["string\nnumber\narray", "number\nnumber\nobject", "string\nint\nobject"], "배열도 객체의 한 종류라 object가 나옵니다."),
      x("5가 나와야 하는데 '32'가 나와요", 'const a = "3";\nconst b = "2";\n¦console.log(a + b);', "console.log(Number(a) + Number(b));", "입력칸이나 주소에서 온 값은 문자열입니다. 더하기 전에 숫자로 바꾸세요."),
      b("숫자 count를 문자열로 바꿔 '개'를 붙이세요", 'const label¦ =¦ String(count)¦ +¦ "개"¦;', ["Number(count)", "&", "=="], "String()으로 바꾼 뒤 이어 붙입니다."),
    ],
  ],
  // 2단계 조건과 반복
  [
    // 조건으로 나누기
    [
      q("위의 조건이 모두 아닐 때를 처리하세요", 'if (n > 0) {\n  console.log("양수");\n} @@0@@ {\n  console.log("0 이하");\n}', ["else"], ["else", "default", "otherwise", "elif"], "else에는 조건을 쓰지 않습니다."),
      q("case가 끝나면 switch를 빠져나가세요", 'switch (menu) {\n  case "차":\n    console.log(4000);\n    @@0@@;\n  default:\n    console.log(0);\n}', ["break"], ["break", "exit", "stop", "end"], "break가 없으면 아래 case까지 이어서 실행됩니다."),
      q("점수가 0보다 작으면 0을, 아니면 그대로 쓰세요", "const safe = score < 0 @@0@@ 0 @@1@@ score;", ["?", ":"], ["?", ":", "if", "else"], "조건 ? 참일 때 : 거짓일 때 순서입니다."),
      q("값에 따라 나누는 문을 시작하세요", '@@0@@ (day) {\n  case "일":\n    rest();\n}', ["switch"], ["switch", "match", "when", "select"], "하나의 값을 여러 경우와 비교할 때 switch가 깔끔합니다."),
      q("토요일과 일요일을 함께 처리하세요", 'switch (day) {\n  case "토":\n  @@0@@ "일":\n    console.log("주말");\n}', ["case"], ["case", "or", "and", "default"], "case를 이어 쓰면 어느 쪽이든 같은 코드로 갑니다."),
      o("빈 문자열과 빈 배열은 참일까요?", 'console.log("" ? "참" : "거짓");\nconsole.log([] ? "참" : "거짓");', "거짓\n참", ["거짓\n거짓", "참\n참", "참\n거짓"], "빈 문자열은 거짓이지만 빈 배열은 참입니다. 배열은 length로 확인하세요."),
      x("60점 미만은 불합격인데 모두 합격이 나와요", 'let score = 40;\n¦if (score = 60) {\n  console.log("합격");\n} else {\n  console.log("불합격");\n}', "if (score >= 60) {", "= 는 비교가 아니라 값을 넣습니다. 60이 들어가 늘 참이 돼요."),
      b("나이가 8보다 작으면 '무료', 아니면 '유료'를 fee에 넣으세요", 'const fee¦ =¦ age < 8¦ ?¦ "무료"¦ :¦ "유료"¦;', ["if", "else", "age > 8"], "조건에 따라 값을 고를 때 쓰는 한 줄 표현입니다."),
    ],
    // 비교와 논리
    [
      q("두 값이 다를 때 실행하세요 (타입까지)", 'if (a @@0@@ b) console.log("달라요");', ["!=="], ["!==", "!=", "<>", "=!"], "!==는 값이나 타입이 다르면 참입니다."),
      q("점수가 0부터 100 사이인지 확인하세요", 'if (score >= 0 @@0@@ score @@1@@ 100) console.log("정상");', ["&&", "<="], ["&&", "<=", "||", ">="], "0 <= score <= 100처럼 이어 쓰면 뜻대로 동작하지 않습니다. &&로 묶으세요."),
      q("닉네임이 비어 있으면 '익명'을 쓰세요", 'const name = nickname @@0@@ "익명";', ["||"], ["||", "&&", "or", "!"], "||는 앞 값이 비었거나 거짓이면 뒤 값을 씁니다."),
      q("관리자일 때만 메뉴를 보여 주세요 (한 줄)", "isAdmin @@0@@ showMenu();", ["&&"], ["&&", "||", "??", "=>"], "앞이 거짓이면 뒤는 실행하지 않습니다."),
      q("목록에 있는 값인지 확인하세요", '["admin", "editor"].@@0@@(role)', ["includes"], ["includes", "has", "contains", "in"], "여러 값 중 하나인지 볼 때 ||를 여러 번 쓰는 것보다 짧습니다."),
      o("&&와 ||는 무엇을 돌려줄까요?", 'console.log("a" && "b");\nconsole.log("" || "기본");', "b\n기본", ["true\ntrue", "a\n기본", "true\n기본"], "참/거짓이 아니라 마지막으로 확인한 값 자체를 돌려줍니다."),
      x("토요일이나 일요일만 쉬어야 하는데 매일 쉬어요", 'const day = "월";\n¦if (day === "토" || "일") {\n  console.log("쉬는 날");\n} else {\n  console.log("일하는 날");\n}', 'if (day === "토" || day === "일") {', '"일"은 비어 있지 않은 문자열이라 늘 참입니다. 양쪽 모두 비교를 적으세요.'),
      b("로그인했고 막히지 않은 사용자면 참이 되는 ok를 만드세요", "const ok¦ =¦ loggedIn¦ &&¦ !¦blocked¦;", ["||", "not", "!!"], "&&는 둘 다 참, !는 반대입니다."),
    ],
    // for 반복
    [
      q("문자열의 글자를 하나씩 꺼내세요", 'for (const ch @@0@@ "cat") {\n  console.log(ch);\n}', ["of"], ["of", "in", "to", "from"], "of는 값을, in은 번호(키)를 꺼냅니다."),
      q("0부터 10까지 2씩 건너뛰세요", "for (let i = 0; i <= 10; i @@0@@ 2) {\n  console.log(i);\n}", ["+="], ["+=", "++", "=+", "*="], "한 번 돌 때마다 i를 2씩 늘립니다."),
      q("배열을 끝까지 번호로 도세요", "for (let i = 0; i < names.@@0@@; i++) {\n  console.log(names[i]);\n}", ["length"], ["length", "size", "count", "end"], "마지막 번호는 length - 1이므로 < 를 씁니다."),
      q("번호와 값을 함께 꺼내세요", "for (const [i, name] of names.@@0@@()) {\n  console.log(i, name);\n}", ["entries"], ["entries", "keys", "values", "items"], "entries()는 [번호, 값] 묶음을 차례로 줍니다."),
      q("배열의 값마다 함수를 실행하세요", "names.@@0@@((name) => console.log(name));", ["forEach"], ["forEach", "each", "loop", "for"], "forEach는 값마다 함수를 한 번씩 부릅니다."),
      o("반복이 겹치면 어떤 순서로 나올까요?", "for (const a of [1, 2]) {\n  for (const b of [3, 4]) {\n    console.log(a, b);\n  }\n}", "1 3\n1 4\n2 3\n2 4", ["1 3\n2 4", "1 3\n2 3\n1 4\n2 4", "1 2\n3 4"], "바깥이 1일 때 안쪽을 다 돌고 2로 넘어갑니다."),
      x("합계 6이 나와야 하는데 3이 나와요", "let total = 0;\nfor (const n of [1, 2, 3]) {\n¦  total = n;\n}\nconsole.log(total);", "  total += n;", "= 는 매번 덮어씁니다. 쌓으려면 += 를 쓰세요."),
      b("prices의 값을 하나씩 꺼내 total에 더하세요", "for (¦const price¦ of¦ prices¦) {¦\n  total += price;¦\n}", ["in", "total = price;", "while ("], "값을 꺼낼 때는 for...of를 씁니다."),
    ],
    // while과 흐름 제어
    [
      q("끝없이 도는 반복을 만드세요", "while (@@0@@) {\n  if (next() === null) break;\n}", ["true"], ["true", "false", "null", "0"], "while (true)는 안에서 break를 만나야 끝납니다."),
      q("빈 줄은 건너뛰세요", 'for (const line of lines) {\n  if (line === "") @@0@@;\n  console.log(line);\n}', ["continue"], ["continue", "break", "return", "pass"], "continue는 아래를 건너뛰고 다음 반복으로 갑니다."),
      q("100을 넘을 때까지 두 배로 키우세요", "let n = 1;\nwhile (n @@0@@ 100) {\n  n @@1@@ 2;\n}", ["<=", "*="], ["<=", "*=", ">", "=="], "n이 100 이하인 동안 두 배로 키우면 128에서 멈춥니다."),
      q("안쪽에서 바깥 반복까지 한 번에 끝내세요", "outer: for (const row of rows) {\n  for (const cell of row) {\n    if (cell === target) break @@0@@;\n  }\n}", ["outer"], ["outer", "row", "all", "rows"], "break만 쓰면 안쪽 반복만 끝납니다. 이름표를 붙이면 바깥까지 끝낼 수 있어요."),
      q("먼저 한 번 실행하고 조건을 보세요", "let n = 0;\n@@0@@ {\n  n++;\n} while (n < 0);", ["do"], ["do", "for", "try", "loop"], "do...while은 조건이 처음부터 거짓이어도 한 번은 실행합니다."),
      o("while이 끝난 뒤 n은 얼마일까요?", "let n = 0;\nwhile (n < 5) {\n  n += 2;\n}\nconsole.log(n);", "6", ["5", "4", "0\n2\n4"], "n이 4일 때는 5보다 작아 한 번 더 돌고 6이 됩니다."),
      x("3은 건너뛰고 1, 2, 4가 나와야 하는데 2에서 멈춰요", "for (let n = 1; n <= 4; n++) {\n  if (n === 3) {\n¦    break;\n  }\n  console.log(n);\n}", "    continue;", "break는 반복을 아예 끝냅니다. 한 번만 건너뛰려면 continue를 쓰세요."),
      b("word가 '끝'이면 반복을 멈추세요", 'if (¦word¦ ===¦ "끝"¦) {¦\n  break;¦\n}', ["=", "continue;", "while ("], "비교는 ===로 하고, break로 반복을 끝냅니다."),
    ],
  ],
  // 3단계 함수와 배열
  [
    // 함수 만들기
    [
      q("값을 돌려주고 함수를 끝내세요", "function area(w, h) {\n  @@0@@ w * h;\n}", ["return"], ["return", "give", "print", "yield"], "return이 없으면 undefined를 돌려줍니다."),
      q("매개변수가 하나인 화살표 함수를 완성하세요", "const double = n @@0@@ n * 2;", ["=>"], ["=>", "->", "=", ":"], "중괄호가 없으면 식의 결과를 바로 돌려줍니다."),
      q("화살표 함수가 객체를 바로 돌려주게 하세요", "const makeUser = (name) => @@0@@{ name }@@1@@;", ["(", ")"], ["(", ")", "[", "]"], "괄호가 없으면 { }를 객체가 아니라 함수 몸통으로 봅니다."),
      q("객체를 받아 name만 바로 꺼내 쓰세요", "function hello(@@0@@) {\n  console.log(name);\n}\nhello({ name: \"민지\" });", [["{ name }", "{name}"]], ["{ name }", "[name]", "name", "(name)"], "매개변수 자리에서 바로 구조 분해할 수 있습니다."),
      q("배열의 값을 풀어서 인자로 넘기세요", "const nums = [3, 9, 5];\nconsole.log(Math.max(@@0@@nums));", ["..."], ["...", "*", "&", "[]"], "Math.max는 배열을 받지 않으므로 ...으로 풀어 넘깁니다."),
      o("함수가 만든 함수는 값을 기억할까요?", "function counter() {\n  let n = 0;\n  return () => ++n;\n}\nconst up = counter();\nup();\nconsole.log(up());", "2", ["1", "0", "undefined"], "안쪽 함수는 자기가 만들어진 곳의 n을 계속 기억합니다. 이것을 클로저라고 해요."),
      x("7이 나와야 하는데 undefined가 나와요", "function add(a, b) {\n¦  a + b;\n}\nconsole.log(add(3, 4));", "  return a + b;", "계산만 하고 돌려주지 않았습니다. return을 붙이세요."),
      b("정가와 할인율(기본 10)을 받아 할인된 값을 돌려주는 화살표 함수를 만드세요", "const sale¦ =¦ (price, rate = 10)¦ =>¦ price * (100 - rate) / 100¦;", ["(price, rate: 10)", "->", "return"], "기본값은 매개변수 뒤에 = 로 적습니다."),
    ],
    // 배열 넣고 빼기
    [
      q("맨 앞에 '긴급'을 끼워 넣으세요", 'todos.@@0@@("긴급");', ["unshift"], ["unshift", "push", "shift", "prepend"], "앞에 넣기는 unshift, 앞에서 빼기는 shift입니다."),
      q("1번 자리의 값 하나를 지우세요", "items.@@0@@(1, 1);", ["splice"], ["splice", "slice", "delete", "remove"], "splice(시작, 개수)는 원본에서 지웁니다. slice는 원본을 건드리지 않아요."),
      q("배열을 복사하며 끝에 값을 더하세요", "const next = [@@0@@items, 4];", ["..."], ["...", "*", "+", "&"], "펼치기로 새 배열을 만들면 원본은 그대로입니다."),
      q("마지막 값을 꺼내 보세요 (지우지 않고)", "const last = items.@@0@@(-1);", ["at"], ["at", "pop", "get", "last"], "at(-1)은 마지막 값을 읽기만 합니다."),
      q("원본은 두고 순서를 뒤집은 새 배열을 만드세요", "const back = items.@@0@@();", ["toReversed"], ["toReversed", "reverse", "flip", "reversed"], "reverse는 원본을 바꾸고, toReversed는 새 배열을 돌려줍니다."),
      o("push는 무엇을 돌려줄까요?", 'const list = ["a", "b"];\nconst result = list.push("c");\nconsole.log(result);\nconsole.log(list.length);', "3\n3", ["c\n3", "a,b,c\n3", "undefined\n3"], "push는 배열이 아니라 새 길이를 돌려줍니다."),
      x("복사본만 바꿔야 하는데 원본도 바뀌어요", "const origin = [1, 2];\n¦const copied = origin;\ncopied.push(3);\nconsole.log(origin.length);", "const copied = [...origin];", "= 는 같은 배열을 함께 가리킬 뿐입니다. 펼쳐서 새 배열을 만드세요."),
      b("items에서 처음 두 개만 담은 새 배열을 만드세요", "const top2¦ =¦ items¦.slice(¦0, 2¦)¦;", [".splice(", "1, 2", ".cut("], "slice의 끝 번호 2는 들어가지 않아 0번과 1번이 담깁니다."),
    ],
    // 배열 바꾸고 모으기
    [
      q("이름마다 '님'을 붙인 새 배열을 만드세요", "const result = names.@@0@@((n) => `${n}님`);", ["map"], ["map", "filter", "forEach", "change"], "map은 돌려준 값으로 같은 길이의 새 배열을 만듭니다."),
      q("빈 문자열을 뺀 값만 남기세요", 'const words = raw.@@0@@((w) => w !== "");', ["filter"], ["filter", "map", "find", "remove"], "filter는 조건이 참인 값만 남깁니다."),
      q("겹친 배열을 한 겹으로 펴세요", "const flat = [[1, 2], [3]].@@0@@();", ["flat"], ["flat", "join", "spread", "merge"], "flat()은 한 겹을 풀어 [1, 2, 3]으로 만듭니다."),
      q("숫자로 바꾼 뒤 모두 더하세요", 'const sum = ["1", "2"].map(@@0@@).reduce((a, b) => a @@1@@ b, 0);', ["Number", "+"], ["Number", "+", "String", ","], "map에 Number를 그대로 넘기면 값마다 숫자로 바뀝니다."),
      q("0부터 4까지 든 배열을 만드세요", "const nums = Array.@@0@@({ length: 5 }, (_, i) => i);", ["from"], ["from", "of", "new", "map"], "두 번째 함수의 i는 번호입니다."),
      o("map과 forEach는 무엇을 돌려줄까요?", "const nums = [1, 2];\nconsole.log(nums.map((n) => n * 2).join());\nconsole.log(nums.forEach((n) => n * 2));", "2,4\nundefined", ["2,4\n2,4", "1,2\nundefined", "2,4\n1,2"], "forEach는 실행만 하고 아무것도 돌려주지 않습니다."),
      x("20살 이상만 남아야 하는데 모두 남아요", "const ages = [15, 20, 30];\nconst min = 20;\n¦const adults = ages.map((a) => a >= min);\nconsole.log(adults.length);", "const adults = ages.filter((a) => a >= min);", "map은 개수를 줄이지 않고 참/거짓으로 바꿉니다. 골라낼 때는 filter를 쓰세요."),
      b("상품들의 이름만 모은 배열을 만드세요", "const names¦ =¦ items¦.map(¦(item) =>¦ item.name¦);", [".filter(", "item", ".forEach("], "객체 배열에서 필요한 값만 뽑을 때 map을 씁니다."),
    ],
    // 찾고 꺼내기
    [
      q("'민지'가 몇 번째인지 찾으세요", 'const i = names.@@0@@("민지");', ["indexOf"], ["indexOf", "find", "at", "search"], "없으면 -1을 돌려줍니다."),
      q("조건에 맞는 첫 값의 번호를 찾으세요", "const i = users.@@0@@((u) => u.id === 7);", ["findIndex"], ["findIndex", "find", "indexOf", "some"], "객체는 indexOf로 찾기 어려워 조건을 넘기는 findIndex를 씁니다."),
      q("첫 값만 꺼내고 나머지를 모으세요", "const [first, @@0@@rest] = [1, 2, 3];", ["..."], ["...", "*", "&", "+"], "...rest에는 남은 값이 배열로 담깁니다."),
      q("name을 꺼내며 userName이라는 이름으로 쓰세요", "const { name@@0@@ userName } = user;", [":"], [":", "=", "as", "->"], "구조 분해에서 콜론 뒤는 새 변수 이름입니다."),
      q("두 변수의 값을 서로 바꾸세요", "[a, b] = [@@0@@, @@1@@];", ["b", "a"], ["b", "a", "c", "null"], "임시 변수 없이 배열 구조 분해로 바꿀 수 있습니다."),
      o("find가 못 찾으면 무엇을 돌려줄까요?", 'const names = ["민지", "준호"];\nconsole.log(names.find((n) => n === "서연"));\nconsole.log(names.indexOf("서연"));', "undefined\n-1", ["null\n-1", "undefined\nundefined", "false\n-1"], "find는 undefined, indexOf는 -1입니다. 결과를 쓰기 전에 확인하세요."),
      x("첫 번째 이름을 찾았는데 없다고 나와요", 'const names = ["민지", "준호"];\nconst i = names.indexOf("민지");\n¦if (i) {\n  console.log("있음");\n} else {\n  console.log("없음");\n}', "if (i !== -1) {", "첫 번째 번호 0은 거짓입니다. 없을 때의 값 -1과 비교하세요."),
      b("user 객체에서 name과 age를 꺼내세요 (name 먼저)", "const¦ {¦ name,¦ age¦ }¦ =¦ user¦;", ["[", "user.name", "=>"], "중괄호 안에 꺼낼 속성 이름을 적습니다."),
    ],
  ],
  // 4단계 객체와 비동기
  [
    // 객체 다루기
    [
      q("변수 key에 든 이름의 값을 꺼내세요", 'const key = "age";\nconsole.log(user@@0@@key@@1@@);', ["[", "]"], ["[", "]", ".", "{"], "변수로 속성을 고를 때는 대괄호를 씁니다."),
      q("변수 이름 그대로 속성을 만드세요", 'const name = "민지";\nconst user = { @@0@@ };\n// { name: "민지" }', ["name"], ["name", '"name"', "user", "[name]"], "이름이 같으면 name: name 대신 name만 써도 됩니다."),
      q("user에서 age 속성을 지우세요", "@@0@@ user.age;", ["delete"], ["delete", "remove", "drop", "clear"], "delete는 객체의 속성을 없앱니다."),
      q("변수에 든 글자를 속성 이름으로 쓰세요", 'const field = "email";\nconst form = { @@0@@: "a@b.c" };', ["[field]"], ["[field]", "field", "{field}", '"field"'], "대괄호로 감싸면 변수의 값이 속성 이름이 됩니다."),
      q("객체를 바꾸지 못하게 얼리세요", "const config = Object.@@0@@({ size: 10 });", ["freeze"], ["freeze", "lock", "const", "seal"], "const는 변수만 막고 속성은 바꿀 수 있습니다. freeze는 속성도 막아요."),
      o("객체를 펼쳐 복사하면 안쪽도 복사될까요?", 'const a = { tag: { name: "x" } };\nconst b = { ...a };\nb.tag.name = "y";\nconsole.log(a.tag.name);', "y", ["x", "undefined", "xy"], "펼치기는 한 겹만 복사합니다. 안쪽 객체는 함께 쓰므로 원본도 바뀌어요."),
      x("도시를 모르면 '모름'이 나와야 하는데 에러로 멈춰요", 'const user = { name: "민지" };\n¦const city = user.address.city ?? "모름";\nconsole.log(city);', 'const city = user.address?.city ?? "모름";', "address가 없는데 그 안을 읽어서 난 에러입니다. ?.은 없으면 undefined로 멈춥니다."),
      b("password만 빼고 나머지를 safe에 모으세요", "const {¦ password,¦ ...safe¦ }¦ =¦ user¦;", ["[", "delete", "safe"], "꺼낸 속성을 뺀 나머지가 ...safe에 담깁니다."),
    ],
    // 클래스
    [
      q("클래스를 정의하는 줄을 완성하세요", "@@0@@ Cart {\n  items = [];\n}", ["class"], ["class", "function", "object", "new"], "class로 객체를 찍어 내는 틀을 만듭니다."),
      q("객체가 Cart로 만들어졌는지 확인하세요", "console.log(cart @@0@@ Cart);", ["instanceof"], ["instanceof", "typeof", "is", "in"], "typeof는 object라고만 알려 줍니다."),
      q("객체 없이 부르는 메서드로 만드세요", "class User {\n  @@0@@ guest() {\n    return new User(\"손님\");\n  }\n}\nUser.guest();", ["static"], ["static", "public", "global", "const"], "static 메서드는 클래스 이름으로 바로 부릅니다."),
      q("부모의 메서드를 부른 뒤 말을 덧붙이세요", "class Sale extends Item {\n  label() {\n    return @@0@@.label() + \" (할인)\";\n  }\n}", ["super"], ["super", "this", "parent", "Item"], "super로 부모의 메서드를 부릅니다."),
      q("값을 넣을 때 검사하는 setter를 만드세요", "class User {\n  @@0@@ age(v) {\n    if (v >= 0) this._age = v;\n  }\n}", ["set"], ["set", "get", "put", "static"], "user.age = 20처럼 넣으면 이 함수가 실행됩니다."),
      o("다시 정의한 메서드는 어느 것이 불릴까요?", 'class Animal {\n  sound() { return "..."; }\n}\nclass Cat extends Animal {\n  sound() { return "야옹"; }\n}\nconsole.log(new Cat().sound());', "야옹", ["...", "...야옹", "undefined"], "자식 클래스에 같은 이름이 있으면 그것을 씁니다."),
      x("'민지'가 나와야 하는데 undefined가 나와요", "class User {\n  constructor(name) {\n¦    name = name;\n  }\n}\n\nconst u = new User(\"민지\");\nconsole.log(u.name);", "    this.name = name;", "this.를 붙여야 객체에 저장됩니다. 그냥 name은 매개변수 자신이에요."),
      b("Item을 물려받고 price() 메서드를 가진 Sale을 만드세요", "class Sale¦ extends¦ Item¦ {¦\n  price()¦ { return 900; }¦\n}", ["implements", "function price()", "super"], "클래스 안의 메서드에는 function을 붙이지 않습니다."),
    ],
    // Promise와 타이머
    [
      q("1초마다 반복 실행하세요", "const id = @@0@@(tick, 1000);", ["setInterval"], ["setInterval", "setTimeout", "repeat", "every"], "setTimeout은 한 번, setInterval은 계속 실행합니다."),
      q("반복 실행을 멈추세요", "@@0@@(id);", ["clearInterval"], ["clearInterval", "stopInterval", "removeTimer", "cancel"], "setInterval이 돌려준 번호를 넘겨 멈춥니다."),
      q("성공하든 실패하든 마지막에 실행하세요", "load()\n  .then(show)\n  .@@0@@(hideSpinner);", ["finally"], ["finally", "last", "end", "done"], "로딩 표시를 끄는 일처럼 늘 해야 할 일을 넣습니다."),
      q("이미 끝난 Promise를 만드세요", "const p = Promise.@@0@@(7);", ["resolve"], ["resolve", "done", "ok", "then"], "값을 바로 담은 성공 Promise를 만듭니다."),
      q("실패해도 모든 결과를 받으세요", "const results = await Promise.@@0@@([a(), b()]);", ["allSettled"], ["allSettled", "all", "race", "any"], "all은 하나만 실패해도 멈추지만 allSettled는 각각의 성공/실패를 모두 알려 줍니다."),
      o("then을 이으면 값은 어떻게 될까요?", "Promise.resolve(2)\n  .then((n) => n * 3)\n  .then((n) => console.log(n + 1));", "7", ["3", "6", "2"], "앞의 then이 돌려준 값 6이 다음 then으로 넘어갑니다."),
      x("6이 나와야 하는데 undefined가 나와요", "Promise.resolve(3)\n¦  .then((n) => { n * 2; })\n  .then((n) => console.log(n));", "  .then((n) => n * 2)", "중괄호를 쓰면 return이 있어야 값이 다음으로 넘어갑니다."),
      b("2초 뒤에 hide를 한 번 실행하세요", "setTimeout(¦hide¦,¦ 2000¦)¦;", ["hide()", "2", "setInterval("], "시간은 밀리초 단위입니다. 함수는 괄호 없이 넘기세요."),
    ],
    // async와 에러 처리
    [
      q("await를 쓸 수 있는 함수로 만드세요", "@@0@@ function load() {\n  const res = await fetch(url);\n}", ["async"], ["async", "await", "defer", "promise"], "await는 async 함수 안에서 씁니다."),
      q("오류가 날 수 있는 코드를 감싸세요", "@@0@@ {\n  await save();\n} catch (e) {\n  console.log(e.message);\n}", ["try"], ["try", "do", "if", "catch"], "try 안에서 실패하면 catch로 넘어갑니다."),
      q("잡은 오류의 설명을 출력하세요", "try {\n  await save();\n} catch (e) {\n  console.log(e.@@0@@);\n}", ["message"], ["message", "text", "error", "reason"], "new Error(\"설명\")에 넣은 글이 message에 들어 있습니다."),
      q("직접 만든 오류 종류를 만드세요", "class LoginError @@0@@ Error {}", ["extends"], ["extends", "implements", "from", "="], "Error를 물려받으면 instanceof로 어떤 오류인지 구별할 수 있습니다."),
      q("여러 주소를 차례로 하나씩 기다리며 받으세요", "for (const url of urls) {\n  const res = @@0@@ fetch(url);\n}", ["await"], ["await", "async", "return", "yield"], "for...of 안의 await는 하나가 끝난 뒤 다음으로 넘어갑니다. forEach는 기다려 주지 않아요."),
      o("async 함수가 돌려준 값을 바로 쓰면 어떻게 될까요?", "async function get() {\n  return 5;\n}\nconst r = get();\nconsole.log(r instanceof Promise);\nconsole.log((await r) + 1);", "true\n6", ["false\n6", "true\n51", "true\nNaN"], "async 함수는 늘 Promise를 돌려줍니다. await로 꺼내야 5를 쓸 수 있습니다."),
      x("'실패'가 나와야 하는데 에러가 잡히지 않아요", 'const save = async () => { throw new Error("x"); };\n\ntry {\n¦  save();\n} catch {\n  console.log("실패");\n}', "  await save();", "기다리지 않으면 try를 벗어난 뒤에 실패합니다. await를 붙여야 catch가 잡아요."),
      b("load()를 기다리다 실패하면 null을 쓰세요 (한 줄)", "const data¦ =¦ await¦ load()¦.catch(¦() => null¦);", [".then(", "async", "try"], "짧게 대신할 값만 필요하면 catch를 바로 이어 쓸 수 있습니다."),
    ],
  ],
  // 5단계 실전
  [
    // 모듈과 저장
    [
      q("math.js의 add를 plus라는 이름으로 가져오세요", 'import { add @@0@@ plus } from "./math.js";', ["as"], ["as", ":", "=", "to"], "이름이 겹칠 때 as로 바꿔 가져옵니다."),
      q("파일이 내보낸 것을 모두 묶어 가져오세요", 'import @@0@@ as math from "./math.js";\nmath.add(1, 2);', ["*"], ["*", "all", "{ }", "default"], "math라는 객체 하나로 모아 씁니다."),
      q("필요할 때만 파일을 불러오세요", 'const chart = await @@0@@("./chart.js");', ["import"], ["import", "require", "load", "fetch"], "함수처럼 쓰는 import()는 그 순간에 파일을 불러옵니다."),
      q("저장한 테마를 지우세요", 'localStorage.@@0@@("theme");', ["removeItem"], ["removeItem", "delete", "clearItem", "unset"], "removeItem은 하나만, clear는 전부 지웁니다."),
      q("탭을 닫으면 사라지는 저장소에 넣으세요", '@@0@@.setItem("step", "2");', ["sessionStorage"], ["sessionStorage", "localStorage", "tabStorage", "cookie"], "localStorage는 브라우저를 껐다 켜도 남습니다."),
      o("JSON으로 바꾸면 undefined는 어떻게 될까요?", "const data = { a: 1, b: undefined, c: null };\nconsole.log(JSON.stringify(data));", '{"a":1,"c":null}', ['{"a":1,"b":undefined,"c":null}', '{"a":1}', '{"a":1,"b":null,"c":null}'], "undefined인 속성은 빠지고 null은 남습니다."),
      x("저장한 숫자에 1을 더해 6이어야 하는데 51이 나와요", 'const store = new Map();\nstore.set("n", String(5));\n¦const n = store.get("n");\nconsole.log(n + 1);', 'const n = Number(store.get("n"));', "localStorage처럼 글자로 저장한 값은 꺼낼 때도 문자열입니다. 숫자로 바꿔 쓰세요."),
      b("저장된 글자를 객체로 읽고, 없으면 빈 배열을 쓰세요", 'const todos¦ =¦ JSON.parse(¦localStorage.getItem("todos")¦)¦ ??¦ []¦;', ["JSON.stringify(", "&&", "{}"], "저장된 것이 없으면 getItem이 null을 주고, JSON.parse(null)도 null입니다."),
    ],
    // 서버와 통신
    [
      q("보낼 객체를 JSON 문자열로 바꾸세요", 'await fetch("/api", {\n  method: "POST",\n  body: JSON.@@0@@(data),\n});', ["stringify"], ["stringify", "parse", "toString", "encode"], "body에는 객체를 그대로 넣을 수 없습니다."),
      q("글 하나를 지우는 요청을 보내세요", "await fetch(`/api/posts/${id}`, { method: @@0@@ });", ['"DELETE"'], ['"DELETE"', '"REMOVE"', '"POST"', '"GET"'], "지우기는 DELETE, 고치기는 PUT이나 PATCH를 씁니다."),
      q("없는 주소(404)인지 확인하세요", "if (res.@@0@@ === 404) showNotFound();", ["status"], ["status", "code", "ok", "error"], "404에서도 fetch는 실패로 치지 않으므로 직접 확인해야 합니다."),
      q("한글이 든 검색어를 주소에 안전하게 넣으세요", "const url = `/search?q=${@@0@@(word)}`;", ["encodeURIComponent"], ["encodeURIComponent", "String", "escapeHtml", "toURL"], "빈칸이나 &가 들어가도 주소가 깨지지 않습니다."),
      q("요청을 중간에 취소할 수 있게 하세요", "const ctrl = new @@0@@();\nfetch(url, { signal: ctrl.signal });\nctrl.abort();", ["AbortController"], ["AbortController", "Cancel", "Signal", "StopFetch"], "signal을 넘긴 요청은 abort()로 취소됩니다."),
      o("서버가 보낸 JSON을 읽으면 무엇이 나올까요?", 'const res = new Response(\'{"name":"민지"}\', { status: 404 });\nconsole.log(res.ok);\nconsole.log((await res.json()).name);', "false\n민지", ["true\n민지", "false\nundefined", "404\n민지"], "404라서 ok는 false지만 본문은 그대로 읽을 수 있습니다."),
      x("이름이 나와야 하는데 undefined가 나와요", 'const res = new Response(\'{"name":"민지"}\');\n¦const user = res.json();\nconsole.log(user.name);', "const user = await res.json();", "json()도 Promise를 돌려줍니다. 기다려야 내용이 나와요."),
      b("응답이 실패면 상태 코드를 담은 오류를 던지세요", "if (¦!res.ok¦)¦ throw¦ new Error(¦`실패 ${res.status}`¦);", ["res.ok", "return", "catch"], "fetch는 404나 500에서도 오류를 던지지 않아 직접 확인합니다."),
    ],
    // 화면 다루기
    [
      q("조건에 맞는 요소를 모두 찾으세요", 'const items = document.@@0@@(".item");', ["querySelectorAll"], ["querySelectorAll", "querySelector", "findAll", "getAll"], "querySelector는 첫 번째 하나만 찾습니다."),
      q("새 li 요소를 만들어 목록 끝에 붙이세요", 'const li = document.@@0@@("li");\nlist.@@1@@(li);', ["createElement", "append"], ["createElement", "append", "newElement", "push"], "만든 요소는 붙여야 화면에 보입니다."),
      q("폼을 보낼 때 새로고침되지 않게 하세요", 'form.addEventListener("submit", (e) => {\n  e.@@0@@();\n});', ["preventDefault"], ["preventDefault", "stop", "cancel", "return"], "폼의 기본 동작인 페이지 이동을 막습니다."),
      q("입력칸에 쓴 글을 읽으세요", 'const text = document.querySelector("input").@@0@@;', ["value"], ["value", "text", "innerText", "content"], "입력칸의 내용은 value에 들어 있습니다."),
      q("버튼에 붙인 data-id 값을 읽으세요", '// <button data-id="7">\nconst id = button.@@0@@.id;', ["dataset"], ["dataset", "data", "attrs", "props"], "data-로 시작하는 속성은 dataset에 모입니다."),
      o("이벤트 처리 함수는 언제 실행될까요?", 'const target = new EventTarget();\ntarget.addEventListener("hi", () => console.log("받음"));\nconsole.log("준비");\ntarget.dispatchEvent(new Event("hi"));', "준비\n받음", ["받음\n준비", "준비", "받음\n준비\n받음"], "addEventListener는 등록만 합니다. 이벤트가 일어나야 실행돼요."),
      x("버튼을 눌렀는데 아무 일도 안 일어나요", 'const button = new EventTarget();\nconst save = () => console.log("저장");\n\n¦button.addEventListener("onclick", save);\nbutton.dispatchEvent(new Event("click"));', 'button.addEventListener("click", save);', "addEventListener에는 on을 뺀 이벤트 이름을 적습니다."),
      b("입력할 때마다 글자 수를 count에 보여 주세요", 'input.addEventListener(¦"input"¦, () =>¦ {¦\n  count.textContent = input.value.length;¦\n});', ['"onInput"', "count.value = input;", "function"], '"input" 이벤트는 글자가 바뀔 때마다 일어납니다.'),
    ],
    // 데이터 정리와 기본값
    [
      q("이름으로 값을 찾는 Map을 만드세요", "const ages = @@0@@ Map();\nages.set(\"민지\", 20);", ["new"], ["new", "create", "make", "Map"], "Map은 어떤 값이든 키로 쓸 수 있고 넣은 순서를 지킵니다."),
      q("Set에 값이 있는지 확인하세요", "const seen = new Set([1, 2]);\nconsole.log(seen.@@0@@(2));", ["has"], ["has", "includes", "in", "get"], "Set과 Map은 has로 확인합니다. includes는 배열의 메서드예요."),
      q("값이 비어 있을 때만 기본값을 넣으세요", "options.size @@0@@ 10;", ["??="], ["??=", "||=", "=?", "=="], "null이나 undefined일 때만 넣습니다. 0은 그대로 두어요."),
      q("[키, 값] 묶음을 객체로 바꾸세요", 'const obj = Object.@@0@@([["a", 1], ["b", 2]]);', ["fromEntries"], ["fromEntries", "entries", "assign", "create"], "entries로 풀어 고친 뒤 fromEntries로 다시 모을 때 씁니다."),
      q("글자를 가나다순으로 비교해 정렬하세요", "names.sort((a, b) => a.@@0@@(b));", ["localeCompare"], ["localeCompare", "compare", "minus", "order"], "문자열은 뺄 수 없어 localeCompare로 비교합니다."),
      o("??와 ||는 0을 어떻게 다룰까요?", "const count = 0;\nconsole.log(count ?? 5);\nconsole.log(count || 5);", "0\n5", ["5\n5", "0\n0", "5\n0"], "??는 null과 undefined만, ||는 0이나 빈 문자열도 비었다고 봅니다."),
      x("역할마다 모아야 하는데 push를 읽을 수 없다는 에러가 나요", 'const groups = {};\nfor (const u of [{ role: "a" }, { role: "a" }]) {\n¦  groups[u.role].push(u);\n}\nconsole.log(groups.a.length);', "  (groups[u.role] ??= []).push(u);", "처음 보는 역할은 아직 배열이 없습니다. 없으면 빈 배열을 먼저 넣으세요."),
      b("나이가 어린 순서로 정렬한 새 배열을 만드세요", "const sorted¦ =¦ users¦.toSorted(¦(a, b) =>¦ a.age - b.age¦);", ["b.age - a.age", ".sorted(", "a.age > b.age"], "a에서 b를 빼면 작은 값이 앞에 옵니다."),
    ],
  ],
];
