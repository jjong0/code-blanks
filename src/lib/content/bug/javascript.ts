import { x, type Bug } from "../q";

/** 단계마다 4개 (레슨마다 하나씩, 출력 맞히기 뒤에 나온다). 틀린 줄 맨 앞에 ¦ */
export const javascriptBugs: Bug[][] = [
  // 1단계 변수와 출력
  [
    x("1이 나와야 하는데 값을 바꿀 수 없다는 에러가 나요", "¦const count = 0;\ncount += 1;\nconsole.log(count);", "let count = 0;", "const는 다시 대입할 수 없습니다. 값이 바뀌는 변수는 let으로 만들어요."),
    x("이름이 나와야 하는데 ${name}이 그대로 나와요", 'const name = "민지";\nconst age = 20;\n¦console.log("이름: ${name}");\nconsole.log(`나이: ${age}`);', "console.log(`이름: ${name}`);", "${ }는 백틱(`) 문자열에서만 값으로 바뀝니다."),
    x("10% 할인해서 900이 나와야 하는데 1100이 나와요", "const price = 1000;\nconst rate = 0.1;\n¦const total = price + price * rate;\nconsole.log(total);", "const total = price - price * rate;", "할인은 원래 값에서 빼야 합니다."),
    x("마지막 글자 o가 나와야 하는데 undefined가 나와요", 'const word = "hello";\n¦const last = word[word.length];\nconsole.log(last);', "const last = word[word.length - 1];", "인덱스는 0부터라서 마지막은 length - 1입니다."),
  ],
  // 2단계 조건과 반복
  [
    x("손님이어야 하는데 관리자가 나와요", 'let role = "guest";\n¦if (role = "admin") {\n  console.log("관리자");\n} else {\n  console.log("손님");\n}', 'if (role === "admin") {', "= 는 비교가 아니라 대입입니다. 비교는 === 를 써요."),
    x("a, b만 나와야 하는데 undefined가 하나 더 나와요", 'const arr = ["a", "b"];\n¦for (let i = 0; i <= arr.length; i++) {\n  console.log(arr[i]);\n}', "for (let i = 0; i < arr.length; i++) {", "마지막 인덱스는 length - 1입니다. <= 를 쓰면 한 칸 더 읽어요."),
    x("사과가 나와야 하는데 바나나가 나와요", 'const key = "a";\nlet msg = "";\nswitch (key) {\n¦  case "a": msg = "사과";\n  case "b": msg = "바나나"; break;\n}\nconsole.log(msg);', 'case "a": msg = "사과"; break;', "break가 없으면 다음 case까지 이어서 실행됩니다."),
    x("서른 살은 청소년이 아닌데 청소년으로 나와요", 'const age = 30;\n¦if (age >= 13 || age <= 19) {\n  console.log("청소년");\n} else {\n  console.log("청소년 아님");\n}', "if (age >= 13 && age <= 19) {", "|| 는 하나만 맞아도 참입니다. 범위는 둘 다 맞아야 하니 && 를 써요."),
  ],
  // 3단계 함수와 배열
  [
    x("2 4 6이 나와야 하는데 값이 비어 있어요", 'const nums = [1, 2, 3];\n¦const doubled = nums.map((n) => { n * 2; });\nconsole.log(doubled.join(" "));', "const doubled = nums.map((n) => n * 2);", "화살표 함수에 { }를 쓰면 return이 있어야 값을 돌려줍니다."),
    x("1 9 10 순서여야 하는데 1 10 9로 나와요", 'const nums = [10, 9, 1];\n¦nums.sort();\nconsole.log(nums.join(" "));', "nums.sort((a, b) => a - b);", "sort()는 기본으로 글자 순서로 비교합니다. 숫자는 비교 함수를 넘겨야 해요."),
    x("사과가 있는데 없음이 나와요", 'const fruits = ["사과", "배"];\n¦if (fruits.indexOf("사과")) {\n  console.log("있음");\n} else {\n  console.log("없음");\n}', 'if (fruits.includes("사과")) {', "indexOf는 위치를 돌려주는데, 첫 번째 위치 0은 거짓으로 취급됩니다."),
    x("합계 3000이 나와야 하는데 [object Object]2000이 나와요", "const cart = [{ price: 1000 }, { price: 2000 }];\n¦const total = cart.reduce((sum, item) => sum + item.price);\nconsole.log(total);", "const total = cart.reduce((sum, item) => sum + item.price, 0);", "시작값이 없으면 첫 번째 객체가 sum이 됩니다. 0을 시작값으로 넘기세요."),
  ],
  // 4단계 객체와 비동기
  [
    x("이름이 나와야 하는데 [object Promise]가 나와요", 'async function getName() { return "민지"; }\nasync function main() {\n¦  const name = getName();\n  console.log(`안녕, ${name}`);\n}\nmain();', "const name = await getName();", "async 함수는 Promise를 돌려줍니다. await로 값을 꺼내야 해요."),
    x("나이 20이 나와야 하는데 undefined가 나와요", 'const user = { name: "민지", age: 20 };\nconst key = "age";\n¦console.log(user.key);', "console.log(user[key]);", "점 뒤에는 속성 이름을 그대로 씁니다. 변수에 담긴 이름은 [ ]로 꺼내요."),
    x("저장한 dark가 나와야 하는데 light가 나와요", 'const defaults = { theme: "light" };\nconst saved = { theme: "dark" };\n¦const config = { ...saved, ...defaults };\nconsole.log(config.theme);', "const config = { ...defaults, ...saved };", "뒤에 펼친 값이 앞의 값을 덮어씁니다. 기본값을 먼저 펼치세요."),
    x("1이 나와야 하는데 값이 오르지 않아요", "const counter = {\n  n: 0,\n¦  up: () => { this.n++; },\n};\ncounter.up();\nconsole.log(counter.n);", "up() { this.n++; },", "화살표 함수의 this는 객체를 가리키지 않습니다. 메서드는 up() { } 꼴로 써요."),
  ],
  // 5단계 실전 패턴
  [
    x("음소거한 0이 나와야 하는데 50이 나와요", "const saved = { volume: 0 };\n¦const volume = saved.volume || 50;\nconsole.log(volume);", "const volume = saved.volume ?? 50;", "|| 는 0도 거짓으로 봅니다. ?? 는 null과 undefined일 때만 기본값을 써요."),
    x("주소가 없으면 모름이 나와야 하는데 에러가 나요", 'const user = { name: "민지" };\n¦const city = user.address.city ?? "모름";\nconsole.log(city);', 'const city = user.address?.city ?? "모름";', "address가 undefined라 .city를 읽다가 멈춥니다. ?. 를 쓰면 undefined로 넘어가요."),
    x("30이 나와야 하는데 [object Promise]가 이어져 나와요", "const get = async (n) => n * 10;\nconst run = async () => {\n¦  const all = await [get(1), get(2)];\n  console.log(all[0] + all[1]);\n};\nrun();", "const all = await Promise.all([get(1), get(2)]);", "배열을 await해도 안의 Promise는 기다리지 않습니다. Promise.all로 묶으세요."),
    x("JSON 글자가 나와야 하는데 [object Object]가 나와요", 'const user = { name: "민지" };\n¦const text = user.toString();\nconsole.log(text);', "const text = JSON.stringify(user);", "객체를 JSON 문자열로 바꾸려면 JSON.stringify를 써요."),
  ],
];
