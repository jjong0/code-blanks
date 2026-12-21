import { o, type Output } from "../q";

/** 단계마다 4개 (레슨마다 하나씩, 빈칸 문제 뒤에 나온다) */
export const javascriptOutputs: Output[][] = [
  // 1단계 변수와 출력
  [
    o("문자열과 숫자를 더하면 무엇이 출력될까요?", 'console.log("1" + 2);\nconsole.log(1 + 2);', "12\n3", ["3\n3", "12\n12", "NaN\n3"], "+ 는 한쪽이 문자열이면 이어 붙입니다. 둘 다 숫자일 때만 더해요."),
    o("템플릿 문자열은 무엇을 출력할까요?", "const a = 3;\nconst b = 4;\nconsole.log(`${a} + ${b} = ${a + b}`);", "3 + 4 = 7", ["${a} + ${b} = ${a + b}", "3 + 4 = 34", "a + b = 7"], "백틱 문자열의 ${ } 안은 계산된 값으로 바뀝니다."),
    o("typeof는 무엇을 알려 줄까요?", 'console.log(typeof 42);\nconsole.log(typeof "42");\nconsole.log(typeof null);', "number\nstring\nobject", ["number\nstring\nnull", "number\nnumber\nnull", "int\nstring\nobject"], "typeof null 이 \"object\"인 건 JavaScript의 오래된 특이점입니다."),
    o("let 변수를 바꾸면 무엇이 출력될까요?", "let count = 1;\ncount += 2;\ncount++;\nconsole.log(count);", "4", ["3", "1", "5"], "1 + 2 = 3, 그다음 ++ 로 1을 더해 4가 됩니다."),
  ],
  // 2단계 조건과 반복
  [
    o("== 와 === 는 어떻게 다를까요?", 'console.log(1 == "1");\nconsole.log(1 === "1");', "true\nfalse", ["true\ntrue", "false\nfalse", "false\ntrue"], "== 는 타입을 바꿔 비교하고, === 는 타입까지 같아야 true입니다."),
    o("for 반복은 무엇을 출력할까요?", "for (let i = 0; i < 6; i += 2) {\n  console.log(i);\n}", "0\n2\n4", ["0\n2\n4\n6", "2\n4\n6", "0\n1\n2"], "i는 0에서 시작해 2씩 늘고, 6이 되면 조건이 거짓이라 멈춥니다."),
    o("for...in 과 for...of 는 무엇을 꺼낼까요?", 'const arr = ["a", "b"];\nfor (const x in arr) console.log(x);\nfor (const x of arr) console.log(x);', "0\n1\na\nb", ["a\nb\na\nb", "0\n1\n0\n1", "a\nb\n0\n1"], "for...in 은 인덱스(키)를, for...of 는 값을 꺼냅니다."),
    o("0은 참일까요 거짓일까요?", 'const n = 0;\nif (n) {\n  console.log("있음");\n} else {\n  console.log("없음");\n}', "없음", ["있음", "0", "undefined"], "0, \"\", null, undefined, NaN 은 조건에서 거짓으로 취급됩니다."),
  ],
  // 3단계 함수와 배열
  [
    o("map과 filter를 이으면 무엇이 나올까요?", "const nums = [1, 2, 3, 4];\nconsole.log(nums.filter(n => n > 2).map(n => n * 10).join(\" \"));", "30 40", ["10 20", "3 4", "10 20 30 40"], "filter로 3, 4만 남긴 뒤 map으로 10을 곱합니다."),
    o("reduce 결과는 무엇일까요?", "const sum = [1, 2, 3].reduce((acc, n) => acc + n, 10);\nconsole.log(sum);", "16", ["6", "10", "123"], "시작값 10에 1, 2, 3을 차례로 더해 16입니다."),
    o("기본 매개변수는 언제 쓰일까요?", 'function hi(name = "손님") {\n  return "안녕, " + name;\n}\nconsole.log(hi());\nconsole.log(hi("민지"));', "안녕, 손님\n안녕, 민지", ["안녕, undefined\n안녕, 민지", "안녕, 손님\n안녕, 손님", "안녕, \n안녕, 민지"], "인자를 주지 않으면(undefined) 기본값이 쓰입니다."),
    o("배열을 다른 변수에 넣고 바꾸면 어떻게 될까요?", "const a = [1, 2];\nconst b = a;\nb.push(3);\nconsole.log(a.length);", "3", ["2", "1", "TypeError"], "b = a 는 같은 배열을 가리킵니다. 복사하려면 [...a]를 써요."),
  ],
  // 4단계 객체와 비동기
  [
    o("구조 분해와 기본값은 무엇을 출력할까요?", 'const user = { name: "민지" };\nconst { name, age = 20 } = user;\nconsole.log(name, age);', "민지 20", ["민지 undefined", "undefined 20", "name age"], "객체에 age가 없으므로 기본값 20이 들어갑니다."),
    o("펼침 연산자로 합치면 무엇이 남을까요?", "const a = { x: 1, y: 2 };\nconst b = { ...a, y: 5 };\nconsole.log(b.x, b.y);", "1 5", ["1 2", "undefined 5", "5 5"], "뒤에 쓴 속성이 앞의 같은 속성을 덮어씁니다."),
    o("출력 순서는 어떻게 될까요?", 'console.log("A");\nsetTimeout(() => console.log("B"), 0);\nconsole.log("C");', "A\nC\nB", ["A\nB\nC", "B\nA\nC", "A\nC"], "setTimeout은 0ms라도 지금 실행 중인 코드가 끝난 뒤에 실행됩니다."),
    o("await 앞뒤의 출력 순서는 어떻게 될까요?", 'async function run() {\n  console.log("1");\n  await null;\n  console.log("3");\n}\nrun();\nconsole.log("2");', "1\n2\n3", ["1\n3\n2", "2\n1\n3", "1\n2"], "await를 만나면 함수가 잠시 멈추고 바깥 코드가 먼저 실행됩니다."),
  ],
  // 5단계 실전 패턴
  [
    o("?? 와 || 는 어떻게 다를까요?", "const count = 0;\nconsole.log(count || 10);\nconsole.log(count ?? 10);", "10\n0", ["0\n10", "10\n10", "0\n0"], "|| 는 0도 거짓으로 보고 오른쪽을 쓰지만, ?? 는 null과 undefined일 때만 오른쪽을 씁니다."),
    o("옵셔널 체이닝은 무엇을 돌려줄까요?", "const user = null;\nconsole.log(user?.name);\nconsole.log(user?.name ?? \"없음\");", "undefined\n없음", ["null\n없음", "TypeError", "undefined\nundefined"], "?. 는 앞이 null이면 에러 대신 undefined를 돌려줍니다."),
    o("try / catch / finally 순서는 어떻게 될까요?", 'try {\n  JSON.parse("{");\n  console.log("성공");\n} catch {\n  console.log("실패");\n} finally {\n  console.log("끝");\n}', "실패\n끝", ["성공\n끝", "실패", "성공\n실패\n끝"], "JSON.parse에서 에러가 나면 catch로 가고, finally는 항상 실행됩니다."),
    o("Set으로 바꾸면 길이가 얼마일까요?", "const ids = [1, 2, 2, 3, 3, 3];\nconsole.log(new Set(ids).size);", "3", ["6", "4", "1"], "Set은 같은 값을 한 번만 담습니다. 1, 2, 3 세 개예요."),
  ],
];
