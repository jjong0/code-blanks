import { b, m, p, q, w, x, type Task } from "../q";

/** 실무 과제: 단계마다 최대 하나. 배열의 자리가 단계 (아직 없으면 undefined) */
export const reactTasks: (Task | undefined)[] = [
  // 1단계 JSX와 컴포넌트
  {
    title: "상품 목록 화면",
    brief: {
      who: "팀장",
      text: "쇼핑몰 첫 화면에 상품 목록이 필요해요. 이름과 가격을 보여 주고, 품절 상품에는 '품절'이라고 표시해 주세요. 상품은 앞으로 계속 늘어날 거예요.",
    },
    steps: [
      {
        item: p(
          "상품이 계속 늘어난다면 목록을 어떻게 만드는 게 좋을까요?",
          [
            {
              label: "상품 배열을 map으로 그린다",
              code: "{products.map((p) => <ProductCard ... />)}",
              note: "데이터만 늘리면 화면이 따라옵니다. 코드는 그대로예요.",
            },
            {
              label: "상품마다 li를 직접 쓴다",
              code: "<li>머그컵 9000원</li>\n<li>텀블러 15000원</li>",
              note: "상품이 바뀔 때마다 코드를 고치고 다시 배포해야 합니다.",
            },
            {
              label: "화면을 그린 뒤 DOM에 직접 끼워 넣는다",
              code: 'document.querySelector("ul").innerHTML += "<li>...</li>"',
              note: "React가 모르는 요소라 다시 그릴 때 어긋나고, 상품 이름에 섞인 태그가 실행될 위험도 있습니다.",
            },
          ],
          "늘어나는 것은 데이터로 두고, 화면은 그 데이터를 그리기만 하게 만드세요.",
        ),
      },
      {
        item: q(
          "먼저 상품 하나를 보여 주는 카드를 만드세요",
          "function ProductCard({ name, @@0@@ }) {\n  return (\n    <li>\n      {name} @@1@@원\n    </li>\n  );\n}",
          ["price", ["{price}", "{ price }"]],
          ["price", "{price}", "props", "$price"],
          "카드가 쓸 값은 props에서 꺼내고, 화면에 보여 줄 때는 { }로 감쌉니다.",
        ),
      },
      {
        say: { who: "팀장", text: "아, 상품 순서는 매일 바뀌어요. 이름이 같은 상품도 가끔 있고요." },
        item: p(
          "목록의 key로 무엇을 쓰는 게 좋을까요?",
          [
            {
              label: "상품의 고유한 id",
              code: "key={p.id}",
              note: "순서가 바뀌거나 이름이 같아도 어떤 상품인지 정확히 압니다.",
            },
            {
              label: "배열에서의 순서",
              code: "key={index}",
              note: "순서가 바뀌면 key가 다른 상품을 가리켜, 카드의 상태가 엉뚱한 상품에 붙을 수 있습니다.",
            },
            {
              label: "상품 이름",
              code: "key={p.name}",
              note: "이름이 같은 상품이 있으면 key가 겹쳐 경고가 나고 카드가 빠지거나 겹칠 수 있습니다.",
            },
          ],
          "key는 바뀌지 않고 겹치지 않아야 합니다. 보통 데이터의 id를 써요.",
        ),
      },
      {
        item: b(
          "products를 ProductCard 목록으로 그리세요. {...p}는 상품의 값을 props로 한꺼번에 넘겨요",
          "{products.map(¦(p) =>¦\n  <ProductCard¦\n    key={p.id}¦\n    {...p}¦\n  />¦\n)}",
          ["{products.push(", "key={products}", "<li"],
          "map으로 상품마다 카드를 하나씩 만들고, 고유한 id를 key로 줍니다.",
          ["{products.map((p) => <ProductCard {...p} key={p.id} />)}"],
        ),
      },
      {
        item: q(
          "품절 상품에만 '품절'을 붙이세요",
          "function ProductCard({ name, price, @@0@@ }) {\n  return (\n    <li>\n      {name} {price}원\n      {soldOut @@1@@ <b>품절</b>}\n    </li>\n  );\n}",
          ["soldOut", "&&"],
          ["soldOut", "&&", "||", "isOpen", "=>"],
          "soldOut이 참일 때만 && 뒤의 태그가 그려집니다.",
        ),
      },
      {
        say: { who: "QA 담당", text: "상품이 하나도 없는 매장으로 들어가면 화면에 숫자 0이 떠요!" },
        item: x(
          "0이 보이게 만든 줄을 찾으세요",
          "const ProductList = ({ products }) => (\n  <section>\n¦    {products.length && <p>{products.length}개</p>}\n    <ul>\n      {products.map((p) => <ProductCard key={p.id} {...p} />)}\n    </ul>\n  </section>\n);",
          "{products.length > 0 && <p>{products.length}개</p>}",
          "0 && ...의 값은 0이고, React는 숫자 0을 화면에 그립니다. 조건을 참·거짓으로 만드세요.",
        ),
      },
      {
        say: { who: "팀장", text: "거의 다 됐네요! 가격이 읽기 어려우니 12,000원처럼 쉼표도 넣어 주세요." },
        item: q(
          "가격에 세 자리마다 쉼표를 넣으세요",
          "<li>\n  {name} {price.@@0@@()}원\n  {soldOut && <b>품절</b>}\n</li>",
          ["toLocaleString"],
          ["toLocaleString", "toFixed", "toUpperCase", "join"],
          "toLocaleString()은 숫자를 읽기 좋은 글자로 바꿉니다. 원래 숫자는 그대로라 계산에 계속 쓸 수 있어요.",
        ),
      },
    ],
    code: `function ProductCard({ name, price, soldOut }) {
  return (
    <li>
      {name} {price.toLocaleString()}원
      {soldOut && <b>품절</b>}
    </li>
  );
}

const ProductList = ({ products }) => (
  <section>
    {products.length > 0 && <p>{products.length}개</p>}
    <ul>
      {products.map((p) => <ProductCard key={p.id} {...p} />)}
    </ul>
  </section>
);`,
    outro: { who: "팀장", text: "좋아요, 바로 배포할게요. 카드를 따로 만들어 둔 덕분에 다음 주 장바구니 화면에서도 그대로 쓸 수 있겠어요." },
  },
  // 2단계 상태와 이벤트
  {
    title: "장바구니 수량 조절",
    brief: m("팀장", "장바구니에서 +와 -로 수량을 바꾸게 해 주세요. 한 개보다 적거나 재고보다 많으면 안 되고, 금액도 바로 바뀌어야 해요."),
    steps: [
      {
        item: p(
          "바뀌는 수량을 어디에 두는 게 좋을까요?",
          [
            w("state에 둔다", "const [count, setCount] = useState(1);", "값이 바뀌면 React가 화면을 다시 그립니다."),
            w("일반 변수에 둔다", "let count = 1;", "값이 바뀌어도 화면은 그대로이고, 다시 그릴 때마다 1로 돌아갑니다."),
            w("화면의 글자를 직접 바꾼다", 'span.textContent = "2개";', "React가 다시 그리면 바꾼 글자가 사라지고, 금액과도 어긋납니다."),
          ],
          "바뀌면 화면도 바뀌어야 하는 값은 state입니다.",
        ),
      },
      {
        say: m("QA 담당", "화면을 열자마자 'Too many re-renders' 에러가 나요!"),
        item: x(
          "그리는 도중에 수량을 바꿔 버린 줄을 찾으세요",
          'function Quantity() {\n  const [count, setCount] = useState(1);\n  return (\n    <div>\n      <span>{count}개</span>\n¦      <button onClick={setCount(count + 1)}>+</button>\n    </div>\n  );\n}',
          "<button onClick={() => setCount(count + 1)}>+</button>",
          "onClick에는 실행한 결과가 아니라 함수를 넘겨야 합니다. 누를 때 실행되도록 () => 로 감싸세요.",
        ),
      },
      {
        item: b(
          "누르면 지금 수량에서 1을 빼는 버튼을 만드세요",
          "<button¦\n  onClick={() =>¦ setCount(¦(c) => c - 1¦)}¦\n>-</button>",
          ["onClick={", "count--", "(c) => c + 1"],
          "함수로 넘기면 늘 가장 최근 수량에서 계산합니다. 빠르게 여러 번 눌러도 맞아요.",
        ),
      },
      {
        item: q(
          "한 개일 때는 -를, 재고만큼 담았을 때는 +를 막으세요",
          "<button disabled={count @@0@@ 1}>-</button>\n<button disabled={count @@1@@ stock}>+</button>",
          ["<=", ">="],
          ["<=", ">=", "=", "!=="],
          "누를 수 없는 버튼은 disabled로 막으면 왜 안 되는지도 눈에 보입니다.",
        ),
      },
      {
        item: p(
          "수량에 따라 바뀌는 금액을 어떻게 구하는 게 좋을까요?",
          [
            w("그릴 때마다 계산한다", "const total = count * price;", "늘 수량과 맞고, 따로 관리할 것이 없습니다."),
            w("금액도 state로 둔다", "const [total, setTotal] = useState(price);", "수량을 바꾸는 곳마다 금액도 바꿔야 하고, 하나라도 빠뜨리면 어긋납니다."),
            w("effect로 맞춘다", "useEffect(() => setTotal(count * price), [count]);", "한 번 틀린 금액을 그렸다가 다시 그립니다."),
          ],
          "다른 값으로 계산할 수 있는 것은 state로 만들지 마세요.",
        ),
      },
      {
        say: m("팀장", "수량을 고치면 금액에 쉼표도 넣어 주세요."),
        item: q(
          "금액을 계산해 쉼표와 함께 보여 주세요",
          "const total = count @@0@@ price;\n\n<p>{total.@@1@@()}원</p>",
          ["*", "toLocaleString"],
          ["*", "toLocaleString", "+", "toFixed"],
          "count가 바뀌면 컴포넌트가 다시 실행되고 total도 새로 계산됩니다.",
        ),
      },
    ],
    code: `function Quantity({ price, stock }) {
  const [count, setCount] = useState(1);
  const total = count * price;

  return (
    <div>
      <button disabled={count <= 1} onClick={() => setCount((c) => c - 1)}>-</button>
      <span>{count}개</span>
      <button disabled={count >= stock} onClick={() => setCount((c) => c + 1)}>+</button>
      <p>{total.toLocaleString()}원</p>
    </div>
  );
}`,
    outro: m("팀장", "재고보다 많이 담던 문의가 사라지겠네요. 고생했어요!"),
  },
  // 3단계 이펙트와 ref
  {
    title: "회원 프로필 불러오기",
    brief: m("팀장", "관리 화면에서 회원을 누르면 오른쪽에 프로필이 나오게 해 주세요. 회원을 빠르게 바꿔 가며 볼 거예요."),
    steps: [
      {
        item: p(
          "프로필을 불러오는 동안 무엇을 보여 주는 게 좋을까요?",
          [
            w("불러오는 중, 완료, 실패를 나눈다", '{ status: "loading" }', "지금 무슨 상황인지 늘 알 수 있습니다."),
            w("완료됐을 때만 보여 준다", "if (!user) return null;", "불러오는 중인지 고장인지 구별할 수 없습니다."),
            w("바로 있다고 보고 쓴다", "<h2>{user.name}</h2>", "아직 user가 없어서 화면 전체가 에러로 멈춥니다."),
          ],
          "불러오는 데이터에는 늘 세 가지 상황이 있습니다.",
        ),
      },
      {
        item: q(
          "화면이 그려진 뒤 회원을 불러오세요",
          '@@0@@(() => {\n  getUser(userId)\n    .@@1@@((user) => setState({ status: "done", user }));\n}, [userId]);',
          ["useEffect", "then"],
          ["useEffect", "then", "useState", "map"],
          "서버처럼 React 밖의 것과 맞추는 일은 effect에서 합니다.",
        ),
      },
      {
        say: m("QA 담당", "다른 회원을 눌러도 처음 누른 회원이 그대로 나와요!"),
        item: x(
          "회원이 바뀐 것을 놓치게 만든 줄을 찾으세요",
          'const [state, setState] = useState({ status: "loading" });\n\nuseEffect(() => {\n  getUser(userId)\n    .then((user) => setState({ status: "done", user }));\n¦}, []);',
          "}, [userId]);",
          "빈 배열이면 처음 한 번만 실행됩니다. effect 안에서 쓰는 값은 배열에도 적으세요.",
        ),
      },
      {
        say: m("QA 담당", "민지를 누르고 바로 준호를 눌렀는데, 잠시 뒤 민지로 바뀌어요!"),
        item: p(
          "늦게 도착한 이전 응답을 어떻게 막는 게 좋을까요?",
          [
            w("회원이 바뀌면 이전 응답을 무시한다", "return () => { ignore = true; };", "정리 함수가 이전 요청에 표시를 남겨서 늦게 와도 화면을 바꾸지 않습니다."),
            w("1초 기다렸다가 보여 준다", "setTimeout(show, 1000)", "모두 느려지고, 응답이 더 늦으면 똑같은 문제가 생깁니다."),
            w("불러오는 동안 못 누르게 한다", "<button disabled>", "빠르게 바꿔 가며 보고 싶다는 요청과 맞지 않습니다."),
          ],
          "요청을 보낸 순서대로 응답이 온다는 보장은 없습니다.",
        ),
      },
      {
        item: b(
          "회원이 바뀌거나 화면이 사라질 때 ignore를 켜세요",
          "return¦ () =>¦ {¦\n  ignore = true;¦\n};",
          ["ignore = false;", "useEffect(", "setState("],
          "effect가 돌려준 함수는 다음 effect가 실행되기 전과 화면에서 사라질 때 실행됩니다.",
        ),
      },
      {
        item: q(
          "무시할 응답이 아닐 때만 실패를 표시하세요",
          'getUser(userId)\n  .@@0@@(() => {\n    if (@@1@@) setState({ status: "failed" });\n  });',
          ["catch", "!ignore"],
          ["catch", "!ignore", "ignore", "finally"],
          "이전 회원의 실패도 지금 화면에 나오면 안 되니 똑같이 확인합니다.",
        ),
      },
    ],
    code: `function Profile({ userId }) {
  const [state, setState] = useState({ status: "loading" });

  useEffect(() => {
    let ignore = false;
    getUser(userId)
      .then((user) => {
        if (!ignore) setState({ status: "done", user });
      })
      .catch(() => {
        if (!ignore) setState({ status: "failed" });
      });
    return () => {
      ignore = true;
    };
  }, [userId]);

  if (state.status === "loading") return <p>불러오는 중</p>;
  if (state.status === "failed") return <p>불러오지 못했어요</p>;
  return <h2>{state.user.name}</h2>;
}`,
    outro: m("팀장", "아무리 빨리 눌러도 맞는 회원이 나오네요. 이런 버그는 찾기도 어려운데 잘 잡았어요."),
  },
  // 4단계 컨텍스트와 커스텀 훅
  {
    title: "다크 모드 넣기",
    brief: m("디자이너", "모든 화면에 어두운 테마를 넣고 싶어요. 버튼은 맨 위 메뉴에도, 설정 화면에도 있어요."),
    steps: [
      {
        item: p(
          "멀리 떨어진 여러 컴포넌트가 테마를 어떻게 함께 쓰는 게 좋을까요?",
          [
            w("Context로 나눠 준다", "<ThemeProvider>...</ThemeProvider>", "필요한 컴포넌트만 바로 꺼내 쓰고, 모두 같은 값을 봅니다."),
            w("모든 컴포넌트에 props로 넘긴다", "<Page theme={theme}><Menu theme={theme}>", "테마를 쓰지도 않는 중간 컴포넌트까지 계속 넘겨줘야 합니다."),
            w("컴포넌트마다 state를 둔다", 'const [theme] = useState("light");', "메뉴에서 바꿔도 설정 화면은 그대로입니다."),
          ],
          "테마, 로그인 정보처럼 여기저기서 쓰는 값에 Context가 잘 맞습니다.",
        ),
      },
      {
        item: q(
          "테마를 뒤집는 함수를 만드세요",
          'const toggle = () =>\n  setTheme((t) => (t @@0@@ "light" @@1@@ "dark" : "light"));',
          ["===", "?"],
          ["===", "?", "=", "&&"],
          "지금 light면 dark로, 아니면 light로 바꿉니다.",
        ),
      },
      {
        say: m("디자이너", "버튼을 눌러도 테마가 바뀌지 않아요!"),
        item: x(
          "늘 같은 테마를 나눠 주는 줄을 찾으세요",
          'function ThemeProvider({ children }) {\n  const [theme, setTheme] = useState("light");\n  const toggle = () => setTheme((t) => (t === "light" ? "dark" : "light"));\n  return (\n¦    <ThemeContext value={{ theme: "light", toggle }}>\n      {children}\n    </ThemeContext>\n  );\n}',
          "<ThemeContext value={{ theme, toggle }}>",
          "state는 바뀌고 있지만 나눠 주는 값이 늘 light였습니다. state를 그대로 넘기세요.",
        ),
      },
      {
        item: b(
          "useTheme 훅에서 나눠 준 값을 꺼내세요",
          "const¦ value¦ =¦ useContext(¦ThemeContext¦);",
          ["createContext(", "useState(", "ThemeProvider"],
          "useContext는 가장 가까운 ThemeContext가 준 값을 돌려줍니다.",
        ),
      },
      {
        say: m("동료 개발자", "ThemeProvider를 깜빡하고 useTheme을 쓰면 어떻게 돼요?"),
        item: p(
          "Provider 밖에서 쓴 실수를 어떻게 알려 주는 게 좋을까요?",
          [
            w("이유를 적어 에러를 낸다", 'throw new Error("ThemeProvider 안에서 쓰세요")', "개발하다가 바로 알 수 있고, 무엇을 고칠지도 보입니다."),
            w("조용히 빈 함수를 준다", '{ theme: "light", toggle: () => {} }', "버튼을 눌러도 아무 일이 없는데 이유를 알 수 없습니다."),
            w("그대로 둔다", "return useContext(ThemeContext);", "'Cannot destructure property'라는 알기 어려운 에러가 엉뚱한 곳에서 납니다."),
          ],
          "실수는 일찍, 알아듣기 쉽게 드러나는 게 좋습니다.",
        ),
      },
      {
        item: q(
          "훅에서 테마를 꺼내 버튼에 연결하세요",
          'function ThemeButton() {\n  const { theme, toggle } = @@0@@();\n  return <button onClick={@@1@@}>{theme === "light" ? "어둡게" : "밝게"}</button>;\n}',
          ["useTheme", "toggle"],
          ["useTheme", "toggle", "toggle()", "ThemeContext"],
          "버튼은 Context를 몰라도 됩니다. useTheme만 부르면 어디서든 똑같이 움직여요.",
        ),
      },
    ],
    code: `const ThemeContext = createContext(null);

function ThemeProvider({ children }) {
  const [theme, setTheme] = useState("light");
  const toggle = () =>
    setTheme((t) => (t === "light" ? "dark" : "light"));
  return (
    <ThemeContext value={{ theme, toggle }}>
      {children}
    </ThemeContext>
  );
}

function useTheme() {
  const value = useContext(ThemeContext);
  if (!value) throw new Error("ThemeProvider 안에서 쓰세요");
  return value;
}

function ThemeButton() {
  const { theme, toggle } = useTheme();
  return <button onClick={toggle}>{theme === "light" ? "어둡게" : "밝게"}</button>;
}`,
    outro: m("디자이너", "메뉴에서 바꾸니 설정 화면도 같이 바뀌네요. 예뻐요!"),
  },
  // 5단계 성능과 패턴
  {
    title: "버벅이는 상품 검색",
    brief: m("팀장", "상품이 1만 개로 늘고부터 검색창에 글자를 칠 때마다 화면이 멈칫해요. 빠르게 만들어 주세요."),
    steps: [
      {
        item: p(
          "느린 화면을 고칠 때 무엇부터 하는 게 좋을까요?",
          [
            w("무엇이 느린지 잰다", "React DevTools > Profiler", "오래 걸리는 컴포넌트를 찾아 그곳만 고칠 수 있습니다."),
            w("모든 컴포넌트에 memo를 붙인다", "memo(Everything)", "코드만 복잡해지고 진짜 원인은 그대로일 수 있습니다."),
            w("더 좋은 서버로 바꾼다", "CPU 2배", "글자를 칠 때 느린 건 사용자의 브라우저라 달라지지 않습니다."),
          ],
          "짐작으로 고치지 말고 먼저 재 보세요.",
        ),
      },
      {
        say: m("동료 개발자", "재 보니 목록 1만 줄을 그리는 게 거의 전부예요."),
        item: p(
          "1만 줄의 결과를 어떻게 보여 주는 게 좋을까요?",
          [
            w("앞의 50개만 그린다", "items.slice(0, 50)", "사람은 1만 줄을 읽지 않습니다. 더 필요하면 '더 보기'를 붙이면 돼요."),
            w("모두 그리고 스크롤하게 한다", "overflow: auto", "보이지 않는 줄까지 모두 그려서 느린 건 그대로입니다."),
            w("나머지를 숨긴다", "display: none", "숨긴 줄도 만들어지므로 여전히 느립니다."),
          ],
          "가장 빠른 코드는 하지 않아도 되는 일을 안 하는 코드입니다.",
        ),
      },
      {
        item: q(
          "입력은 바로 보여 주고, 검색은 조금 늦게 따라오게 하세요",
          'const [text, setText] = useState("");\nconst query = @@0@@(@@1@@);',
          ["useDeferredValue", "text"],
          ["useDeferredValue", "text", "useEffect", "setText"],
          "useDeferredValue는 급한 일(글자 보여 주기)을 먼저 끝낸 뒤 새 값으로 다시 그립니다.",
        ),
      },
      {
        item: b(
          "상품이나 검색어가 바뀔 때만 다시 찾으세요",
          "const results =¦ useMemo(¦\n  () => search(products, query)¦,¦\n  [products, query]¦\n);",
          ["useEffect(", "[]", "[text]"],
          "계산에 쓰는 값은 모두 배열에 넣습니다. 하나라도 빠지면 예전 결과가 남아요.",
        ),
      },
      {
        say: m("QA 담당", "이번에는 글자를 쳐도 입력칸에 한 박자 늦게 나타나요!"),
        item: x(
          "입력칸을 늦게 만든 줄을 찾으세요",
          'const [text, setText] = useState("");\nconst query = useDeferredValue(text);\n\n<input\n¦  value={query}\n  onChange={(e) => setText(e.target.value)}\n/>',
          "value={text}",
          "늦게 따라오는 query는 검색에만 쓰세요. 입력칸에는 바로 바뀌는 text를 넣어야 합니다.",
        ),
      },
      {
        item: q(
          "결과가 그대로면 목록을 다시 그리지 않게 하세요",
          "const ResultList = @@0@@(function ResultList({ items }) {\n  return (\n    <ul>\n      {items.@@1@@(0, 50).map((p) => <li key={p.id}>{p.name}</li>)}\n    </ul>\n  );\n});",
          ["memo", "slice"],
          ["memo", "slice", "useMemo", "splice"],
          "memo는 props가 같으면 다시 그리지 않습니다. 글자를 칠 때 목록은 잠시 쉬고 있어요.",
        ),
      },
    ],
    code: `const search = (products, query) =>
  products.filter((p) => p.name.includes(query));

const ResultList = memo(function ResultList({ items }) {
  return (
    <ul>
      {items.slice(0, 50).map((p) => <li key={p.id}>{p.name}</li>)}
    </ul>
  );
});

function ProductSearch({ products }) {
  const [text, setText] = useState("");
  const query = useDeferredValue(text);
  const results = useMemo(
    () => search(products, query),
    [products, query]
  );

  return (
    <>
      <input
        aria-label="상품 검색"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <ResultList items={results} />
    </>
  );
}`,
    outro: m("팀장", "1만 개인데도 막힘이 없네요. 재 보고 고친 덕분이에요!"),
  },
];
