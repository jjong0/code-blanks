import { o, type Output } from "../q";

/** 단계마다 4개 (레슨마다 하나씩, 빈칸 문제 뒤에 나온다) */
export const javascriptOutputs: Output[][] = [
  // 1단계 변수와 출력
  [
    o("let 변수를 바꾸면 무엇이 출력될까요?", "let count = 1;\ncount += 2;\ncount++;\nconsole.log(count);", "4", ["3", "1", "5"], "1 + 2 = 3, 그다음 ++ 로 1을 더해 4가 됩니다."),
    o("템플릿 문자열은 무엇을 출력할까요?", "const a = 3;\nconst b = 4;\nconsole.log(`${a} + ${b} = ${a + b}`);", "3 + 4 = 7", ["${a} + ${b} = ${a + b}", "3 + 4 = 34", "a + b = 7"], "백틱 문자열의 ${ } 안은 계산된 값으로 바뀝니다."),
    o("나머지와 거듭제곱의 결과는 무엇일까요?", "console.log(7 % 3);\nconsole.log(2 ** 3);", "1\n8", ["2\n6", "1\n6", "2.33\n8"], "7을 3으로 나누면 나머지는 1이고, 2 ** 3은 2를 세 번 곱한 8입니다."),
    o("문자열과 숫자를 더하면 무엇이 출력될까요?", 'console.log("1" + 2);\nconsole.log(1 + 2);', "12\n3", ["3\n3", "12\n12", "NaN\n3"], "+ 는 한쪽이 문자열이면 이어 붙입니다. 둘 다 숫자일 때만 더해요."),
  ],
  // 2단계 조건과 반복
  [
    o("0은 참일까요 거짓일까요?", 'const n = 0;\nif (n) {\n  console.log("있음");\n} else {\n  console.log("없음");\n}', "없음", ["있음", "0", "undefined"], "0, \"\", null, undefined, NaN 은 조건에서 거짓으로 취급됩니다."),
    o("== 와 === 는 어떻게 다를까요?", 'console.log(1 == "1");\nconsole.log(1 === "1");', "true\nfalse", ["true\ntrue", "false\nfalse", "false\ntrue"], "== 는 타입을 바꿔 비교하고, === 는 타입까지 같아야 true입니다."),
    o("for 반복은 무엇을 출력할까요?", "for (let i = 0; i < 6; i += 2) {\n  console.log(i);\n}", "0\n2\n4", ["0\n2\n4\n6", "2\n4\n6", "0\n1\n2"], "i는 0에서 시작해 2씩 늘고, 6이 되면 조건이 거짓이라 멈춥니다."),
    o("while과 break는 무엇을 출력할까요?", "let n = 1;\nwhile (true) {\n  if (n > 3) break;\n  console.log(n);\n  n++;\n}", "1\n2\n3", ["1\n2\n3\n4", "1\n2", "끝나지 않는다"], "n이 4가 되면 출력하기 전에 break로 빠져나옵니다."),
  ],
  // 3단계 함수와 배열
  [
    o("기본 매개변수는 언제 쓰일까요?", 'function hi(name = "손님") {\n  return "안녕, " + name;\n}\nconsole.log(hi());\nconsole.log(hi("민지"));', "안녕, 손님\n안녕, 민지", ["안녕, undefined\n안녕, 민지", "안녕, 손님\n안녕, 손님", "안녕, \n안녕, 민지"], "인자를 주지 않으면(undefined) 기본값이 쓰입니다."),
    o("배열을 다른 변수에 넣고 바꾸면 어떻게 될까요?", "const a = [1, 2];\nconst b = a;\nb.push(3);\nconsole.log(a.length);", "3", ["2", "1", "TypeError"], "b = a 는 같은 배열을 가리킵니다. 복사하려면 [...a]를 써요."),
    o("map과 filter를 이으면 무엇이 나올까요?", "const nums = [1, 2, 3, 4];\nconsole.log(nums.filter(n => n > 2).map(n => n * 10).join(\" \"));", "30 40", ["10 20", "3 4", "10 20 30 40"], "filter로 3, 4만 남긴 뒤 map으로 10을 곱합니다."),
    o("find와 some은 무엇을 돌려줄까요?", "const nums = [5, 12, 8];\nconsole.log(nums.find((n) => n > 6));\nconsole.log(nums.some((n) => n > 20));", "12\nfalse", ["[12, 8]\nfalse", "12\n0", "1\nfalse"], "find는 처음 맞는 값 하나를, some은 하나라도 있는지를 true나 false로 돌려줍니다."),
  ],
  // 4단계 객체와 비동기
  [
    o("구조 분해와 기본값은 무엇을 출력할까요?", 'const user = { name: "민지" };\nconst { name, age = 20 } = user;\nconsole.log(name, age);', "민지 20", ["민지 undefined", "undefined 20", "name age"], "객체에 age가 없으므로 기본값 20이 들어갑니다."),
    o("같은 클래스로 만든 두 객체는 무엇을 출력할까요?", "class Counter {\n  n = 0;\n  up() {\n    this.n++;\n  }\n}\nconst a = new Counter();\nconst b = new Counter();\na.up();\nconsole.log(a.n, b.n);", "1 0", ["1 1", "0 0", "2 0"], "객체마다 n을 따로 가집니다. a를 올려도 b는 그대로입니다."),
    o("출력 순서는 어떻게 될까요?", 'console.log("A");\nsetTimeout(() => console.log("B"), 0);\nconsole.log("C");', "A\nC\nB", ["A\nB\nC", "B\nA\nC", "A\nC"], "setTimeout은 0ms라도 지금 실행 중인 코드가 끝난 뒤에 실행됩니다."),
    o("await 앞뒤의 출력 순서는 어떻게 될까요?", 'async function run() {\n  console.log("1");\n  await null;\n  console.log("3");\n}\nrun();\nconsole.log("2");', "1\n2\n3", ["1\n3\n2", "2\n1\n3", "1\n2"], "await를 만나면 함수가 잠시 멈추고 바깥 코드가 먼저 실행됩니다."),
  ],
  // 5단계 실전 패턴
  [
    o("JSON으로 바꿨다가 되돌리면 무엇이 나올까요?", 'const saved = JSON.stringify({ done: true });\nconsole.log(typeof saved);\nconsole.log(JSON.parse(saved).done);', "string\ntrue", ["object\ntrue", 'string\n"true"', "string\nundefined"], "stringify는 문자열로, parse는 다시 객체로 바꿉니다. true는 그대로 참/거짓 값입니다."),
    o("주소에서 꺼낸 값은 무엇일까요?", 'const url = new URL("https://example.com/search?q=cat&page=2");\nconsole.log(url.searchParams.get("q"));\nconsole.log(typeof url.searchParams.get("page"));', "cat\nstring", ["cat\nnumber", "q=cat\nstring", "/search\nstring"], "주소에서 꺼낸 값은 숫자처럼 보여도 늘 문자열입니다. 계산하려면 Number로 바꾸세요."),
    o("클래스를 두 번 껐다 켜면 무엇이 나올까요?", 'const box = document.createElement("div");\nbox.classList.toggle("open");\nbox.classList.toggle("open");\nconsole.log(box.classList.contains("open"));', "false", ["true", "open", "undefined"], "toggle은 없으면 붙이고 있으면 뗍니다. 두 번 하면 처음으로 돌아옵니다."),
    o("Set으로 바꾸면 길이가 얼마일까요?", "const ids = [1, 2, 2, 3, 3, 3];\nconsole.log(new Set(ids).size);", "3", ["6", "4", "1"], "Set은 같은 값을 한 번만 담습니다. 1, 2, 3 세 개예요."),
  ],
];
