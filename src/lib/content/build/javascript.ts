import { b, type Build } from "../q";

/** 단계마다 4개 (레슨마다 하나씩 마지막 문제로 나온다). 블록은 ¦ 로 나눈다 */
export const javascriptBuilds: Build[][] = [
  // 1단계 변수와 출력
  [
    b("바꾸지 않을 상수 name에 \"민지\"를 넣고 콘솔에 출력하세요", 'const¦ name¦ =¦ "민지"¦;¦\nconsole.log(¦name¦);', ["let", "print(", "=="], "다시 넣지 않을 값은 const로 만듭니다. 출력은 console.log() 예요."),
    b("템플릿 문자열로 \"안녕, 민지\"를 만드세요 (name은 \"민지\")", "const¦ msg¦ =¦ `안녕, ${name}`¦;", ['"안녕, ${name}"', "f\"안녕, {name}\"", "'안녕, ' -"], "백틱(`) 문자열 안에서만 ${ } 로 값을 넣을 수 있습니다."),
    b("total을 count로 나눈 나머지를 rest에 넣으세요", "const¦ rest¦ =¦ total¦ %¦ count¦;", ["/", "**", "Math.rest("], "%는 나누고 남은 수를 구합니다. 짝수인지 볼 때도 자주 써요."),
    b("문자열 \"42\"를 숫자로 바꿔 n에 넣으세요", 'const¦ n¦ =¦ Number(¦"42"¦);', ["int(", "Integer(", "String("], "Number()는 문자열을 숫자로 바꿉니다."),
  ],
  // 2단계 조건과 반복
  [
    b("score가 60 이상이면 \"통과\"를 출력하세요", 'if¦ (score >= 60)¦ {¦\n  console.log("통과");¦\n}', ["then", "(score => 60)", "elif"], "크거나 같다는 >= 입니다. => 는 화살표 함수예요."),
    b("값과 타입까지 같은지 비교해 same에 넣으세요", "const¦ same¦ =¦ a¦ ===¦ b¦;", ["==", "!==", "equals"], "=== 는 타입까지 같은지 봅니다. == 는 타입을 바꿔 비교해서 헷갈리기 쉬워요."),
    b("0부터 2까지 출력하세요", "for¦ (let i = 0;¦ i < 3;¦ i++)¦ {¦\n  console.log(i);¦\n}", ["i <= 3;", "for each", "i--)"], "for (시작; 조건; 증가) 형태입니다. i < 3 이면 0, 1, 2까지 돕니다."),
    b("count가 0보다 클 동안 1씩 줄이세요", "while¦ (count > 0)¦ {¦\n  count--;¦\n}", ["if", "(count < 0)", "count++;"], "조건이 거짓이 될 때까지 { } 안을 반복합니다."),
  ],
  // 3단계 함수와 배열
  [
    b("두 수를 더하는 화살표 함수 add를 만드세요", "const¦ add¦ =¦ (a, b)¦ =>¦ a + b¦;", ["function", "->", ">="], "화살표 함수는 (매개변수) => 식 으로 쓰고, 식의 값이 바로 돌아옵니다."),
    b("nums를 복사해 작은 수부터 정렬하세요", "const sorted =¦ [...nums]¦.sort(¦(a, b) =>¦ a - b¦);", ["nums", "b - a", ".order("], "sort는 원래 배열을 바꾸므로 복사한 뒤 정렬합니다. 비교 함수가 없으면 글자 순서로 정렬돼요."),
    b("nums의 합계를 구하세요", "const¦ sum¦ =¦ nums¦.reduce(¦(acc, n) => acc + n¦, 0¦);", [".map(", ".sum(", ", 1"], "reduce(함수, 시작값)은 값을 하나로 모읍니다. 합계는 시작값 0에서 더해 가요."),
    b("관리자인 첫 사용자를 찾아 admin에 넣으세요", "const¦ admin¦ =¦ users¦.find(¦(u) => u.isAdmin¦);", [".filter(", ".some(", "(u) => u"], "find는 조건에 맞는 첫 요소를, 없으면 undefined를 돌려줍니다."),
  ],
  // 4단계 객체와 비동기
  [
    b("user를 복사하면서 age만 20으로 바꾸세요", "const¦ next¦ =¦ {¦\n  ...user,¦\n  age: 20¦\n};", ["user...", "...age", "Object.copy("], "펼침 연산자 ...로 원래 속성을 복사하고 뒤에 바꿀 값을 씁니다."),
    b("이름을 저장하는 생성자를 가진 User 클래스를 만드세요", "class User {¦\n  constructor(name)¦ {¦\n    this.name = name;¦\n  }¦\n}", ["function User {", "name = this.name;", "super(name);"], "new User(\"민지\")를 하면 constructor가 실행되고 this는 새 객체입니다."),
    b("응답을 JSON으로 읽어 show로 넘기고, 실패하면 showError를 부르세요", "fetch(url)¦\n  .then((res) => res.json())¦\n  .then(show)¦\n  .catch(showError)¦;", [".then(showError)", ".finally(show)", ".catch(show)"], "then은 앞의 결과를 이어받고, catch는 앞의 어디서든 난 실패를 받습니다."),
    b("주소에서 데이터를 가져와 JSON으로 읽으세요", "const¦ res¦ =¦ await¦ fetch(url)¦;¦\nconst data = await res.json();", ["async", "then", "get(url)"], "fetch()는 Promise를 돌려주므로 await로 기다립니다. 본문은 res.json()으로 읽어요."),
  ],
  // 5단계 실전 패턴
  [
    b("JSON 문자열을 읽다 실패하면 빈 객체를 쓰세요", "let¦ data¦;¦\ntry¦ {¦\n  data = JSON.parse(text);¦\n}¦ catch¦ {¦\n  data = {};¦\n}", ["except", "finally", "JSON.stringify(text)"], "try에서 에러가 나면 catch 블록으로 넘어갑니다."),
    b("두 요청을 동시에 보내고 둘 다 기다리세요", "const¦ [a, b]¦ =¦ await¦ Promise.all(¦[getA(), getB()]¦);", ["Promise.race(", "async", "{a, b}"], "Promise.all()은 모든 Promise가 끝날 때까지 기다려 결과를 배열로 줍니다."),
    b("버튼을 누르면 메뉴의 open 클래스를 켜고 끄세요", 'button.addEventListener(¦"click"¦, () =>¦ {¦\n  menu.classList.toggle("open");¦\n});', ['"onclick"', 'menu.class = "open";', "return"], "이벤트 이름에는 on을 붙이지 않습니다."),
    b("count가 null이나 undefined일 때만 0을 쓰세요", "const¦ shown¦ =¦ count¦ ??¦ 0¦;", ["||", "?:", "&&"], "?? 는 null과 undefined일 때만 오른쪽 값을 씁니다. || 는 0과 빈 문자열도 바꿔 버려요."),
  ],
];
