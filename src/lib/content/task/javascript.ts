import { b, m, p, q, w, x, type Task } from "../q";

/** 실무 과제: 단계마다 하나 */
export const javascriptTasks: (Task | undefined)[] = [
  // 1단계 변수와 출력
  {
    title: "무료 배송 안내 문구",
    brief: m("팀장", "장바구니에 합계와 '얼마 더 담으면 무료 배송'이라는 문구를 넣어 주세요. 무료 배송 기준은 5만 원이에요."),
    steps: [
      {
        item: p(
          "프로그램이 도는 동안 바뀌지 않는 가격은 어떻게 담는 게 좋을까요?",
          [
            w("const로 담는다", "const price = 12000;", "실수로 다시 대입하면 바로 에러가 나서 알 수 있습니다."),
            w("let으로 담는다", "let price = 12000;", "동작은 하지만, 읽는 사람은 어디선가 바뀌는 값인지 찾아봐야 합니다."),
            w("선언 없이 쓴다", "price = 12000;", "전역 변수가 되거나 에러가 납니다."),
          ],
          "기본은 const로 쓰고, 정말 바뀌는 값만 let으로 만드세요.",
        ),
      },
      {
        item: b("가격과 수량을 곱해 total을 만드세요", "const¦ total¦ =¦ price * count¦;", ["==", "price + count", "int"], "합계는 가격 × 수량입니다."),
      },
      {
        item: q(
          "합계를 문장에 넣어 출력하세요",
          "const total = 36000;\nconsole.log(@@0@@);",
          ["`합계 ${total}원`"],
          ["`합계 ${total}원`", '"합계 ${total}원"', "`합계 {total}원`", '"합계 total원"'],
          "백틱(`)으로 감싼 문자열에서만 ${ } 안이 값으로 바뀝니다.",
        ),
      },
      {
        say: m("QA 담당", "'-14000원 더 담으면 무료 배송'이라고 나와요!"),
        item: x(
          "남은 금액을 거꾸로 계산한 줄을 찾으세요",
          "const freeFrom = 50000;\nconst total = price * count;\n¦const left = total - freeFrom;\nconsole.log(`${left}원 더 담으면 무료 배송`);",
          "const left = freeFrom - total;",
          "더 담아야 하는 금액은 기준에서 지금 합계를 뺀 값입니다.",
        ),
      },
      {
        say: m("팀장", "금액에 쉼표도 넣어 주세요. 14,000원처럼요."),
        item: q(
          "남은 금액에 쉼표를 넣으세요",
          "console.log(`${left.@@0@@()}원 더 담으면 무료 배송`);",
          ["toLocaleString"],
          ["toLocaleString", "toFixed", "toUpperCase", "join"],
          "toLocaleString()은 숫자를 읽기 좋은 글자로 바꿉니다.",
        ),
      },
      {
        say: m("팀장", "행사 때는 기준을 3만 원으로 낮출 거예요."),
        item: p(
          "무료 배송 기준 50000을 어떻게 두는 게 좋을까요?",
          [
            w("이름 붙인 변수 하나에 둔다", "const freeFrom = 50000;", "한 곳만 고치면 되고, 50000이 무엇인지도 바로 보입니다."),
            w("쓰는 곳마다 숫자로 쓴다", "50000 - total", "여러 곳을 고쳐야 하고, 한 곳을 빠뜨리면 화면마다 기준이 달라집니다."),
            w("숫자 옆에 주석을 단다", "50000 - total // 무료 배송 기준", "뜻은 보이지만 고칠 곳이 여러 군데인 건 그대로입니다."),
          ],
          "뜻이 있는 숫자에는 이름을 붙이세요.",
        ),
      },
    ],
    code: `const price = 12000;
const count = 3;
const freeFrom = 50000;

const total = price * count;
const left = freeFrom - total;
console.log(\`합계 \${total.toLocaleString()}원\`);
console.log(\`\${left.toLocaleString()}원 더 담으면 무료 배송\`);`,
    outro: m("팀장", "문구 덕분에 한 개 더 담는 손님이 늘 것 같아요."),
  },
  // 2단계 조건과 반복
  {
    title: "비밀번호 규칙 검사",
    brief: m("팀장", "회원가입 때 비밀번호를 검사해 주세요. 8자 이상이고 숫자가 들어 있어야 해요."),
    steps: [
      {
        item: p(
          "규칙에 안 맞는 비밀번호에 어떻게 안내하는 게 좋을까요?",
          [
            w("무엇을 고쳐야 하는지 알려 준다", '"8자 이상이어야 해요"', "바로 고칠 수 있습니다."),
            w("틀렸다고만 알려 준다", '"잘못된 비밀번호입니다"', "길이 때문인지 숫자 때문인지 몰라 여러 번 다시 시도하게 됩니다."),
            w("입력칸을 비운다", 'input.value = ""', "이유도 모른 채 처음부터 다시 써야 합니다."),
          ],
          "오류 문구에는 다음에 할 일이 들어 있어야 합니다.",
        ),
      },
      {
        item: q(
          "8자보다 짧으면 안내 문구를 넣으세요",
          'if (pw.@@0@@ @@1@@ 8) {\n  message = "8자 이상이어야 해요";\n}',
          ["length", "<"],
          ["length", "<", "size", "<=", ">"],
          "'8자 이상'이 통과이므로, 안내가 필요한 쪽은 8보다 작을 때입니다.",
        ),
      },
      {
        item: b(
          "길이 검사에 이어, 숫자가 없으면 안내하세요",
          '} else if (¦!¦/[0-9]/¦.test(pw)¦) {¦\n  message = "숫자를 넣어 주세요";¦\n}',
          ["} elif (", ".length(pw)", "==="],
          "정규식.test(글자)는 맞는 글자가 있으면 true입니다. !로 뒤집어 '없으면'으로 만들어요.",
        ),
      },
      {
        say: m("QA 담당", "'abc'를 넣으면 8자 안내가 아니라 숫자 안내가 나와요!"),
        item: x(
          "앞의 안내를 덮어쓰게 만든 줄을 찾으세요",
          'let message = "사용할 수 있어요";\nif (pw.length < 8) {\n  message = "8자 이상이어야 해요";\n¦} if (!/[0-9]/.test(pw)) {\n  message = "숫자를 넣어 주세요";\n}\nconsole.log(message);',
          "} else if (!/[0-9]/.test(pw)) {",
          "if가 따로면 둘 다 검사해서 뒤의 문구가 남습니다. else if로 이으면 처음 걸린 것만 실행돼요.",
        ),
      },
      {
        say: m("보안 담당", "로그에 비밀번호가 보이면 안 돼요."),
        item: p(
          "검사 결과를 로그에 어떻게 남기는 게 좋을까요?",
          [
            w("결과 문구만 남긴다", "console.log(message);", "문제를 찾는 데 필요한 정보만 남고 비밀번호는 새지 않습니다."),
            w("비밀번호와 결과를 함께 남긴다", "console.log(pw, message);", "로그를 볼 수 있는 모든 사람이 비밀번호를 알게 됩니다."),
            w("Base64로 바꿔 남긴다", "console.log(btoa(pw), message);", "Base64는 암호가 아니라서 누구나 원래 글자로 되돌릴 수 있습니다."),
          ],
          "비밀번호는 어떤 모양으로도 로그에 남기지 마세요.",
        ),
      },
      {
        item: q(
          "비밀번호 목록을 돌며 결과만 출력하세요",
          'for (const pw @@0@@ passwords) {\n  let message = "사용할 수 있어요";\n  console.log(@@1@@);\n}',
          ["of", "message"],
          ["of", "message", "in", "pw"],
          "배열의 값을 꺼낼 때는 for...of를 씁니다. for...in은 번호를 꺼내요.",
        ),
      },
    ],
    code: `const passwords = ["abc", "abcdefgh", "abcdefg1"];

for (const pw of passwords) {
  let message = "사용할 수 있어요";
  if (pw.length < 8) {
    message = "8자 이상이어야 해요";
  } else if (!/[0-9]/.test(pw)) {
    message = "숫자를 넣어 주세요";
  }
  console.log(message);
}`,
    outro: m("보안 담당", "로그까지 신경 써 줘서 좋아요. 이대로 적용할게요."),
  },
  // 3단계 함수와 배열
  {
    title: "결제 주문 정리",
    brief: m("팀장", "주문 목록에서 결제된 것만 골라 금액이 큰 순서로 보여 주고, 매출 합계도 구해 주세요."),
    steps: [
      {
        item: p(
          "결제된 주문만 어떻게 고르는 게 좋을까요?",
          [
            w("filter로 새 배열을 만든다", 'list.filter((o) => o.status === "paid")', "남길 조건이 그대로 읽히고 원래 목록도 그대로입니다."),
            w("원래 배열에서 하나씩 지운다", "list.splice(i, 1)", "지우는 동안 번호가 당겨져 하나씩 건너뛰기 쉽고, 원래 목록도 사라집니다."),
            w("화면에서만 숨긴다", 'row.style.display = "none"', "합계에는 취소된 주문이 그대로 들어갑니다."),
          ],
          "고르기는 filter, 바꾸기는 map, 합치기는 reduce를 떠올리세요.",
        ),
      },
      {
        item: q(
          "상태가 paid인 주문만 고르세요",
          'const paid = sorted.@@0@@((o) => o.status @@1@@ "paid");',
          ["filter", "==="],
          ["filter", "===", "map", "=", "find"],
          "filter는 조건이 참인 것만 모아 새 배열로 돌려줍니다.",
        ),
      },
      {
        say: m("동료 개발자", "원래 주문 순서는 다른 화면에서도 써요."),
        item: p(
          "금액 순으로 어떻게 정렬하는 게 좋을까요?",
          [
            w("복사한 뒤 정렬한다", "[...list].sort(...)", "원래 배열의 순서는 그대로 남습니다."),
            w("바로 정렬한다", "list.sort(...)", "sort는 원래 배열을 바꿉니다. 다른 화면의 순서까지 바뀌어요."),
            w("정렬한 뒤 나중에 되돌린다", "list.sort(...);\nlist.reverse();", "뒤집는다고 처음 순서로 돌아오지 않습니다."),
          ],
          "함께 쓰는 배열은 복사해서 바꾸세요.",
        ),
      },
      {
        say: m("QA 담당", "금액이 큰 순서여야 하는데 들어온 순서 그대로예요!"),
        item: x(
          "금액으로 정렬하지 않은 줄을 찾으세요",
          'function summarize(list) {\n¦  const sorted = [...list].sort();\n  const paid = sorted.filter((o) => o.status === "paid");\n  return paid.map((o) => o.id);\n}',
          "const sorted = [...list].sort((a, b) => b.price - a.price);",
          "비교 함수가 없으면 객체를 글자로 바꿔 비교해서 모두 같다고 봅니다. b - a면 큰 것부터예요.",
        ),
      },
      {
        item: b(
          "결제된 주문의 금액을 모두 더하세요",
          "const total =¦ paid¦.reduce(¦(sum, o) => sum + o.price¦, 0¦);",
          [".filter(", ".map(", ', ""'],
          "reduce는 시작값 0에 금액을 하나씩 더해 갑니다.",
        ),
      },
      {
        item: q(
          "주문 번호 목록과 합계를 함께 돌려주세요",
          "return { ids: paid.@@0@@((o) => o.id), @@1@@ };",
          ["map", "total"],
          ["map", "total", "forEach", "sum"],
          "map은 주문마다 번호만 꺼낸 새 배열을 만듭니다. forEach는 아무것도 돌려주지 않아요.",
        ),
      },
    ],
    code: `const orders = [
  { id: 1, price: 9000, status: "paid" },
  { id: 2, price: 30000, status: "cancelled" },
  { id: 3, price: 15000, status: "paid" },
];

function summarize(list) {
  const sorted = [...list].sort((a, b) => b.price - a.price);
  const paid = sorted.filter((o) => o.status === "paid");
  const total = paid.reduce((sum, o) => sum + o.price, 0);
  return { ids: paid.map((o) => o.id), total };
}

console.log(summarize(orders));`,
    outro: m("팀장", "취소 주문이 섞이던 매출표가 드디어 맞네요."),
  },
  // 4단계 객체와 비동기
  {
    title: "날씨 불러오기",
    brief: m("팀장", "첫 화면에 도시의 지금 기온을 보여 주세요. 날씨 서버가 가끔 느리거나 멈춰요."),
    steps: [
      {
        item: p(
          "가끔 멈추는 서버를 어떻게 부르는 게 좋을까요?",
          [
            w("기다리되 실패도 처리한다", "try { await getWeather(city) }\ncatch { ... }", "서버가 멈춰도 나머지 화면은 그대로 쓸 수 있습니다."),
            w("늘 성공한다고 보고 쓴다", "const temp = await getWeather(city);", "서버가 한 번만 실패해도 처리되지 않은 에러가 납니다."),
            w("올 때까지 끝없이 다시 부른다", "while (!temp) { ... }", "이미 힘든 서버에 요청을 쏟아부어 더 오래 멈추게 합니다."),
          ],
          "네트워크는 언젠가 꼭 실패합니다. 실패했을 때의 화면도 함께 만드세요.",
        ),
      },
      {
        item: q(
          "서버의 응답을 기다리는 함수를 만드세요",
          '@@0@@ function getWeather(city) {\n  const res = @@1@@ fetch("/api/weather");\n  return res;\n}',
          ["async", "await"],
          ["async", "await", "defer", "wait", "then"],
          "await는 async 함수 안에서 응답이 올 때까지 기다립니다.",
        ),
      },
      {
        say: m("QA 담당", "서버가 500 오류를 보냈는데 'undefined도'라고 나와요!"),
        item: b(
          "응답이 성공이 아니면 에러를 던지세요",
          'if (¦!res.ok¦)¦ throw¦ new Error(¦"서버 오류"¦);',
          ["res.error", "catch", "return"],
          "fetch는 500 응답이 와도 에러를 내지 않습니다. res.ok를 직접 확인해야 해요.",
        ),
      },
      {
        say: m("QA 담당", "이번에는 '서울 [object Promise]도'라고 나와요!"),
        item: x(
          "기온을 기다리지 않은 줄을 찾으세요",
          'async function show(city) {\n  try {\n¦    const temp = getWeather(city);\n    console.log(`${city} ${temp}도`);\n  } catch {\n    console.log("날씨를 불러오지 못했어요");\n  }\n}',
          "const temp = await getWeather(city);",
          "async 함수는 Promise를 돌려줍니다. await가 없으면 catch도 실패를 잡지 못해요.",
        ),
      },
      {
        item: p(
          "날씨를 불러오지 못했을 때 무엇을 보여 주는 게 좋을까요?",
          [
            w("쉬운 말로 알리고 다시 시도하게 한다", "날씨를 불러오지 못했어요 [다시 시도]", "무슨 일인지 알 수 있고, 할 수 있는 일도 있습니다."),
            w("아무것도 보여 주지 않는다", "catch {}", "아직 불러오는 중인지, 고장인지 알 수 없습니다."),
            w("에러 내용을 그대로 보여 준다", "TypeError: Failed to fetch at ...", "사용자에게는 뜻 모를 글이고, 내부 정보가 드러날 수도 있습니다."),
          ],
          "자세한 에러는 로그에 남기고, 화면에는 사용자가 이해할 말을 쓰세요.",
        ),
      },
      {
        say: m("동료 개발자", "도시 이름에 &나 공백이 들어 있으면 주소가 깨져요."),
        item: q(
          "도시 이름을 주소에 안전하게 넣는 함수를 쓰세요",
          "const url = `/api/weather?city=${@@0@@(city)}`;",
          ["encodeURIComponent"],
          ["encodeURIComponent", "JSON.stringify", "parseInt", "toUpperCase"],
          "encodeURIComponent는 &, 공백, 한글처럼 주소에서 뜻이 달라질 수 있는 글자를 안전하게 바꿉니다.",
        ),
      },
    ],
    code: `async function getWeather(city) {
  const url = \`/api/weather?city=\${encodeURIComponent(city)}\`;
  const res = await fetch(url);
  if (!res.ok) throw new Error("서버 오류");
  const { temp } = await res.json();
  return temp;
}

async function show(city) {
  try {
    const temp = await getWeather(city);
    console.log(\`\${city} \${temp}도\`);
  } catch {
    console.log("날씨를 불러오지 못했어요");
  }
}`,
    outro: m("팀장", "어제 날씨 서버가 멈췄는데 우리 화면은 멀쩡했어요. 잘했어요!"),
  },
  // 5단계 실전 패턴
  {
    title: "검색창 요청 줄이기",
    brief: m("서버 담당", "검색창에 글자를 칠 때마다 요청이 와서 서버가 힘들어요. '커피'를 치면 한 번만 오게 해 주세요."),
    steps: [
      {
        item: p(
          "요청을 어떻게 줄이는 게 좋을까요?",
          [
            w("입력이 잠깐 멈추면 한 번 보낸다", "debounce(search, 300)", "다 칠 때까지 기다렸다가 마지막 글자로 한 번만 보냅니다."),
            w("1초마다 보낸다", "setInterval(search, 1000)", "아무것도 안 쳐도 요청이 계속 나갑니다."),
            w("첫 글자에만 보낸다", "if (text.length === 1) search(text)", "'커'의 결과만 나오고 '커피'는 검색되지 않습니다."),
          ],
          "이렇게 잠깐 멈출 때까지 기다리는 방법을 디바운스라고 합니다.",
        ),
      },
      {
        item: q(
          "타이머를 담을 변수를 만들고, 받은 인자를 모두 넘기세요",
          "function debounce(fn, ms) {\n  @@0@@ timer;\n  return (@@1@@args) => {\n    fn(...args);\n  };\n}",
          ["let", "..."],
          ["let", "...", "const", "&"],
          "timer는 계속 바뀌니 let이고, ...args는 인자가 몇 개든 모두 받습니다.",
        ),
      },
      {
        item: b(
          "ms만큼 기다렸다가 fn을 부르도록 예약하세요",
          "timer =¦ setTimeout(¦() =>¦ fn(...args)¦, ms¦);",
          ["setInterval(", "await", "return"],
          "setTimeout은 정한 시간이 지난 뒤 한 번만 실행하고, 취소할 때 쓸 번호를 돌려줍니다.",
        ),
      },
      {
        say: m("서버 담당", "늦게 오기만 할 뿐, 요청 수는 그대로예요!"),
        item: x(
          "앞의 예약을 취소하지 못한 줄을 찾으세요",
          "function debounce(fn, ms) {\n  let timer;\n  return (...args) => {\n¦    clearTimeout();\n    timer = setTimeout(() => fn(...args), ms);\n  };\n}",
          "clearTimeout(timer);",
          "무엇을 취소할지 넘기지 않으면 아무것도 취소되지 않습니다. 에러도 없어서 놓치기 쉬워요.",
        ),
      },
      {
        say: m("QA 담당", "느린 인터넷에서 '커피'를 찾았는데 '커'의 결과가 나중에 와서 덮어써요!"),
        item: p(
          "늦게 온 이전 응답을 어떻게 막는 게 좋을까요?",
          [
            w("새로 찾을 때 이전 요청을 취소한다", "controller.abort();", "AbortController로 이전 요청을 끊으면 마지막 검색 결과만 남습니다."),
            w("기다리는 시간을 늘린다", "debounce(search, 3000)", "검색만 느려지고, 응답이 그보다 늦으면 똑같이 덮어씁니다."),
            w("먼저 온 결과만 보여 준다", "if (shown) return;", "'커'의 결과가 먼저 오면 '커피'의 결과는 영영 볼 수 없습니다."),
          ],
          "요청을 보낸 순서와 응답이 오는 순서는 다를 수 있습니다.",
        ),
      },
      {
        item: q(
          "0.3초를 기다리도록 만들고 입력칸에 연결하세요",
          'const search = debounce(runSearch, @@0@@);\ninput.@@1@@("input", (e) => search(e.target.value));',
          ["300", "addEventListener"],
          ["300", "addEventListener", "0.3", "onClick"],
          "시간은 밀리초로 씁니다. 0.3초는 300이에요.",
        ),
      },
    ],
    code: `function debounce(fn, ms) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), ms);
  };
}

const search = debounce((text) => console.log("검색:", text), 300);
search("ㅋ");
search("커");
search("커피");`,
    outro: m("서버 담당", "검색 요청이 확 줄었어요. 오늘은 일찍 퇴근할 수 있겠네요!"),
  },
];
