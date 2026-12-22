import { b, type Build } from "../q";

/** 단계마다 4개 (레슨마다 하나씩 마지막 문제로 나온다). 블록은 ¦ 로 나눈다 */
export const javascriptBuilds: Build[][] = [
  // 1단계 변수와 출력
  [
    b("바꾸지 않을 상수 name에 \"민지\"를 넣고 콘솔에 출력하세요", 'const¦ name¦ =¦ "민지"¦;¦\nconsole.log(¦name¦);', ["let", "print(", "=="], "다시 넣지 않을 값은 const로 만듭니다. 출력은 console.log() 예요."),
    b("바뀔 수 있는 변수 count를 0으로 만들고 1 늘리세요", "let¦ count¦ =¦ 0¦;¦\ncount++¦;", ["const", "count+", "var++"], "값이 바뀌는 변수는 let으로 만들고, ++ 로 1 늘립니다."),
    b("템플릿 문자열로 \"안녕, 민지\"를 만드세요 (name은 \"민지\")", "const¦ msg¦ =¦ `안녕, ${name}`¦;", ['"안녕, ${name}"', "f\"안녕, {name}\"", "'안녕, ' -"], "백틱(`) 문자열 안에서만 ${ } 로 값을 넣을 수 있습니다."),
    b("문자열 \"42\"를 숫자로 바꿔 n에 넣으세요", 'const¦ n¦ =¦ Number(¦"42"¦);', ["int(", "Integer(", "String("], "Number()는 문자열을 숫자로 바꿉니다."),
  ],
  // 2단계 조건과 반복
  [
    b("0부터 2까지 출력하세요", "for¦ (let i = 0;¦ i < 3;¦ i++)¦ {¦\n  console.log(i);¦\n}", ["i <= 3;", "for each", "i--)"], "for (시작; 조건; 증가) 형태입니다. i < 3 이면 0, 1, 2까지 돕니다."),
    b("score가 60 이상이면 \"통과\"를 출력하세요", 'if¦ (score >= 60)¦ {¦\n  console.log("통과");¦\n}', ["then", "(score => 60)", "elif"], "크거나 같다는 >= 입니다. => 는 화살표 함수예요."),
    b("값과 타입까지 같은지 비교해 same에 넣으세요", "const¦ same¦ =¦ a¦ ===¦ b¦;", ["==", "!==", "equals"], "=== 는 타입까지 같은지 봅니다. == 는 타입을 바꿔 비교해서 헷갈리기 쉬워요."),
    b("배열 fruits의 요소를 하나씩 출력하세요", "for¦ (const fruit¦ of¦ fruits)¦ {¦\n  console.log(fruit);¦\n}", ["in", "each", ":"], "for...of 는 값을, for...in 은 키(인덱스)를 꺼냅니다."),
  ],
  // 3단계 함수와 배열
  [
    b("두 수를 더하는 화살표 함수 add를 만드세요", "const¦ add¦ =¦ (a, b)¦ =>¦ a + b¦;", ["function", "->", ">="], "화살표 함수는 (매개변수) => 식 으로 쓰고, 식의 값이 바로 돌아옵니다."),
    b("nums의 각 값을 두 배로 만든 배열을 만드세요", "const¦ doubled¦ =¦ nums¦.map(¦n => n * 2¦);", [".forEach(", ".filter(", ".push("], "map()은 각 요소를 바꾼 새 배열을 돌려줍니다. forEach는 아무것도 돌려주지 않아요."),
    b("nums에서 짝수만 골라 evens에 담으세요", "const¦ evens¦ =¦ nums¦.filter(¦n => n % 2 === 0¦);", [".map(", ".find(", ".reduce("], "filter()는 조건이 참인 요소만 모은 새 배열을 만듭니다."),
    b("nums의 합계를 구하세요", "const¦ sum¦ =¦ nums¦.reduce(¦(acc, n) => acc + n¦, 0¦);", [".map(", ".sum(", ", 1"], "reduce(함수, 시작값)은 값을 하나로 모읍니다. 합계는 시작값 0에서 더해 가요."),
  ],
  // 4단계 객체와 비동기
  [
    b("user 객체에서 name과 age를 꺼내 변수로 만드세요", "const¦ { name, age }¦ =¦ user¦;", ["[ name, age ]", "user.{name, age}", "=>"], "객체 구조 분해는 { } 안에 꺼낼 속성 이름을 씁니다. 배열은 [ ] 를 써요."),
    b("user를 복사하면서 age만 20으로 바꾸세요", "const¦ next¦ =¦ {¦\n  ...user,¦\n  age: 20¦\n};", ["user...", "...age", "Object.copy("], "펼침 연산자 ...로 원래 속성을 복사하고 뒤에 바꿀 값을 씁니다."),
    b("주소에서 데이터를 가져와 JSON으로 읽으세요", "const¦ res¦ =¦ await¦ fetch(url)¦;¦\nconst data = await res.json();", ["async", "then", "get(url)"], "fetch()는 Promise를 돌려주므로 await로 기다립니다. 본문은 res.json()으로 읽어요."),
    b("데이터를 가져오는 async 함수 load를 만드세요", "async¦ function¦ load()¦ {¦\n  return await fetch(\"/api\");¦\n}", ["await function", "def", "function async"], "await를 쓰려면 함수 앞에 async를 붙입니다."),
  ],
  // 5단계 실전 패턴
  [
    b("user가 없어도 에러 없이 이름을 꺼내세요", "const¦ name¦ =¦ user¦?.¦name¦;", ["!.", "&.", "->"], "?. 는 앞의 값이 null/undefined면 멈추고 undefined를 돌려줍니다."),
    b("count가 null이나 undefined일 때만 0을 쓰세요", "const¦ shown¦ =¦ count¦ ??¦ 0¦;", ["||", "?:", "&&"], "?? 는 null과 undefined일 때만 오른쪽 값을 씁니다. || 는 0과 빈 문자열도 바꿔 버려요."),
    b("JSON 문자열을 읽다 실패하면 빈 객체를 쓰세요", "let¦ data¦;¦\ntry¦ {¦\n  data = JSON.parse(text);¦\n}¦ catch¦ {¦\n  data = {};¦\n}", ["except", "finally", "JSON.stringify(text)"], "try에서 에러가 나면 catch 블록으로 넘어갑니다."),
    b("두 요청을 동시에 보내고 둘 다 기다리세요", "const¦ [a, b]¦ =¦ await¦ Promise.all(¦[getA(), getB()]¦);", ["Promise.race(", "async", "{a, b}"], "Promise.all()은 모든 Promise가 끝날 때까지 기다려 결과를 배열로 줍니다."),
  ],
];
