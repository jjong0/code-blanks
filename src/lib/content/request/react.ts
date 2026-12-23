import type { ClientRequest, RequestTest } from "../q";

const t = (name: string, given: string, args: unknown[], want: unknown): RequestTest => ({ name, given, args, want });

/** 클라이언트 요청: 여기 적힌 단계에서 블록으로 채우고, 다음 단계에서 직접 쓴다. check의 ui는 src/lib/react-harness.ts에 있다 */
export const reactRequests: (ClientRequest | undefined)[] = [
  undefined,
  undefined,
  // 3단계 이펙트와 참조
  {
    title: "인증번호 남은 시간",
    fn: "CodeTimer",
    unit: "",
    check: `async (ui, steps, seconds = 180) => {
      const calls = [];
      const out = [];
      await ui.render({ seconds, onResend: () => calls.push("다시 받기"), onSubmit: (code) => calls.push(code) });
      for (const [name, value] of steps) {
        if (name === "wait") await ui.wait(value * 1000);
        else if (name === "click") await ui.click(value);
        else if (name === "type") await ui.type("인증번호", value);
        else if (name === "close") {
          await ui.unmount();
          out.push("남은 타이머 " + ui.timers() + "개");
        } else if (name === "see") out.push(ui.find(/남은 시간 [\\d:]+|시간이 지났어요/));
        else if (name === "button") out.push(ui.disabled("다시 받기") ? "누를 수 없음" : "누를 수 있음");
        else if (name === "calls") out.push([...calls]);
        else if (name === "focus") out.push(ui.focused());
        else if (name === "value") out.push(ui.value("인증번호"));
      }
      return out;
    }`,
    preview: "({ seconds: 180, onResend() {}, onSubmit() {} })",
    sample: "<CodeTimer seconds={180} />\n// 남은 시간 3:00 → 2:59 → 2:58 …",
    starter: 'import { useEffect, useState } from "react";\n\nexport default function CodeTimer({ seconds }) {\n  \n}\n',
    stages: [
      {
        say: '문자로 보낸 인증번호는 3분 동안만 쓸 수 있어요. 남은 시간을 보여 주세요. seconds는 처음 남은 초예요. "남은 시간 3:00"처럼 분과 초로 쓰고, 초는 항상 두 자리예요. 1초마다 줄어들고, 0이 되면 "시간이 지났어요"로 바뀌어요. 화면에서 사라지면 타이머도 치워 주세요.',
        tests: [
          t("분과 초로 보여 주기", "seconds={180}으로 그리기", [[["see"]]], ["남은 시간 3:00"]),
          t("1초마다 줄어들기", "3분에서 1초, 다시 2초 뒤", [[["wait", 1], ["see"], ["wait", 2], ["see"]]], ["남은 시간 2:59", "남은 시간 2:57"]),
          t("초는 두 자리로", "seconds={65}로 그리고 1초 뒤", [[["see"], ["wait", 1], ["see"]], 65], ["남은 시간 1:05", "남은 시간 1:04"]),
          t("0이 되면 알려 주기", "seconds={3}으로 그리고 2초 뒤, 10초 뒤", [[["wait", 2], ["see"], ["wait", 8], ["see"]], 3], ["남은 시간 0:01", "시간이 지났어요"]),
          t("사라지면 타이머 치우기", "2초 뒤 화면에서 없애기", [[["wait", 2], ["close"]]], ["남은 타이머 0개"]),
        ],
        blocks: {
          code: 'import { useEffect, useState } from "react";\n\nexport default function CodeTimer({ seconds }) {\n  const [left, setLeft] = useState(seconds);\n\n  useEffect(() => {\n    if (left === 0) return;\n    const id = setTimeout(() => @@0@@, 1000);\n    return () => @@1@@;\n  }, @@2@@);\n\n  const minutes = Math.floor(left / 60);\n  const rest = @@3@@;\n\n  return <p>{left > 0 ? `남은 시간 ${minutes}:${rest}` : "시간이 지났어요"}</p>;\n}\n',
          answers: ["setLeft(left - 1)", "clearTimeout(id)", "[left]", 'String(left % 60).padStart(2, "0")'],
          extra: ["setLeft(seconds - 1)", "setTimeout(id)", "[]", "left % 60"],
        },
        hints: [
          "남은 초를 useState(seconds)로 기억하고, 이펙트에서 1초 뒤에 1을 빼세요.",
          "이펙트가 돌려준 함수는 화면에서 사라질 때 불려요. 거기서 clearTimeout으로 타이머를 치우세요.",
          '초는 String(left % 60).padStart(2, "0")으로 두 자리를 맞출 수 있어요.',
        ],
        answer: `import { useEffect, useState } from "react";

export default function CodeTimer({ seconds }) {
  const [left, setLeft] = useState(seconds);

  useEffect(() => {
    if (left === 0) return;
    const id = setTimeout(() => setLeft(left - 1), 1000);
    return () => clearTimeout(id);
  }, [left]);

  const minutes = Math.floor(left / 60);
  const rest = String(left % 60).padStart(2, "0");

  return <p>{left > 0 ? \`남은 시간 \${minutes}:\${rest}\` : "시간이 지났어요"}</p>;
}
`,
      },
      {
        say: '"다시 받기" 버튼도 넣어 주세요. 누르면 onResend를 부르고 시간을 처음부터 다시 세요. 연달아 누르면 문자가 여러 번 가니까, 처음 10초 동안은 누를 수 없게 해 주세요. 다시 받은 뒤에도 또 10초를 기다려야 해요.',
        sample: "<CodeTimer seconds={180} onResend={sendCode} />",
        tests: [
          t("다시 받으면 처음부터 세기", "20초 뒤 다시 받기 → 1초 뒤", [[["wait", 20], ["click", "다시 받기"], ["see"], ["wait", 1], ["see"]]], ["남은 시간 3:00", "남은 시간 2:59"]),
          t("누를 때 onResend 부르기", "20초 뒤 다시 받기", [[["calls"], ["wait", 20], ["click", "다시 받기"], ["calls"]]], [[], ["다시 받기"]]),
          t("처음 10초는 누를 수 없기", "처음, 9초 뒤, 10초 뒤의 버튼", [[["button"], ["wait", 9], ["button"], ["wait", 1], ["button"]]], ["누를 수 없음", "누를 수 없음", "누를 수 있음"]),
          t("다시 받으면 또 10초 기다리기", "20초 뒤 다시 받기 → 바로, 10초 뒤의 버튼", [[["wait", 20], ["click", "다시 받기"], ["button"], ["wait", 10], ["button"]]], ["누를 수 없음", "누를 수 있음"]),
          t("시간이 지난 뒤에도 다시 받기", "seconds={30}으로 그리고 40초 뒤 다시 받기", [[["wait", 40], ["see"], ["click", "다시 받기"], ["see"]], 30], ["시간이 지났어요", "남은 시간 0:30"]),
        ],
        blocks: {
          code: 'import { useEffect, useState } from "react";\n\nexport default function CodeTimer({ seconds, onResend }) {\n  const [left, setLeft] = useState(seconds);\n\n  useEffect(() => {\n    if (left === 0) return;\n    const id = setTimeout(() => setLeft(left - 1), 1000);\n    return () => clearTimeout(id);\n  }, [left]);\n\n  function resend() {\n    @@0@@;\n    @@1@@;\n  }\n\n  const minutes = Math.floor(left / 60);\n  const rest = String(left % 60).padStart(2, "0");\n\n  return (\n    <div>\n      <p>{left > 0 ? `남은 시간 ${minutes}:${rest}` : "시간이 지났어요"}</p>\n      <button onClick={@@2@@} disabled={@@3@@}>\n        다시 받기\n      </button>\n    </div>\n  );\n}\n',
          answers: ["onResend()", "setLeft(seconds)", "resend", "seconds - left < 10"],
          extra: ["onResend", "setLeft(0)", "resend()", "left < 10"],
        },
        hints: [
          "버튼을 누르면 할 일이 두 가지예요. 함수 하나로 묶어서 onClick에 넘기세요.",
          "onClick에는 함수를 부른 결과가 아니라 함수 이름을 그대로 넘겨요.",
          "지난 시간은 seconds - left예요. 이 값이 10보다 작으면 disabled로 만드세요.",
        ],
        answer: `import { useEffect, useState } from "react";

export default function CodeTimer({ seconds, onResend }) {
  const [left, setLeft] = useState(seconds);

  useEffect(() => {
    if (left === 0) return;
    const id = setTimeout(() => setLeft(left - 1), 1000);
    return () => clearTimeout(id);
  }, [left]);

  function resend() {
    onResend();
    setLeft(seconds);
  }

  const minutes = Math.floor(left / 60);
  const rest = String(left % 60).padStart(2, "0");

  return (
    <div>
      <p>{left > 0 ? \`남은 시간 \${minutes}:\${rest}\` : "시간이 지났어요"}</p>
      <button onClick={resend} disabled={seconds - left < 10}>
        다시 받기
      </button>
    </div>
  );
}
`,
      },
      // 직접 쓸 때만 나오는 요구
      {
        say: '인증번호 입력칸도 같이 넣어 주세요. 이름(label)은 "인증번호"예요. 화면이 뜨면 바로 쓸 수 있게 커서가 들어가 있어야 해요. 숫자 6자리를 다 쓰면 버튼 없이 바로 onSubmit(번호)를 불러 주세요. 숫자가 아닌 글자는 지우고, 6자리까지만 받아요. 시간이 지나면 입력칸을 막고, 다시 받으면 칸을 비우고 커서를 다시 넣어 주세요.',
        sample: "<CodeTimer seconds={180} onResend={sendCode} onSubmit={checkCode} />",
        tests: [
          t("뜨자마자 커서 넣기", "처음 그렸을 때 커서가 있는 곳", [[["focus"]]], ["인증번호"]),
          t("6자리를 쓰면 바로 보내기", '"12345" → "123456"', [[["type", "12345"], ["calls"], ["type", "123456"], ["calls"]]], [[], ["123456"]]),
          t("숫자만 6자리까지 받기", '"12a-3" → "12345678"', [[["type", "12a-3"], ["value"], ["type", "12345678"], ["value"], ["calls"]]], ["123", "123456", ["123456"]]),
          t("시간이 지나면 막기", 'seconds={5}, 10초 뒤 "123456"', [[["wait", 10], ["type", "123456"], ["value"], ["calls"]], 5], ["", []]),
          t("다시 받으면 비우고 커서 넣기", '"123" → 20초 뒤 다시 받기', [[["type", "123"], ["wait", 20], ["click", "다시 받기"], ["value"], ["focus"]]], ["", "인증번호"]),
          t("시간이 지난 뒤 다시 받아도 커서 넣기", "seconds={30}, 40초 뒤 다시 받기", [[["wait", 40], ["click", "다시 받기"], ["focus"]], 30], ["인증번호"]),
        ],
        hints: [
          "입력칸에 ref를 달고, 이펙트에서 ref.current.focus()를 부르세요.",
          'onChange에서 e.target.value.replace(/\\D/g, "").slice(0, 6)으로 다듬고, 길이가 6이면 바로 onSubmit을 부르세요.',
          "시간이 지난 칸은 막혀 있어서, 다시 받기를 누른 순간에는 커서가 안 들어가요. 몇 번째로 받았는지 상태로 세고, 그 값이 바뀐 뒤 실행되는 이펙트에서 넣으세요.",
        ],
        answer: `import { useEffect, useRef, useState } from "react";

export default function CodeTimer({ seconds, onResend, onSubmit }) {
  const [left, setLeft] = useState(seconds);
  const [code, setCode] = useState("");
  const [round, setRound] = useState(1);
  const inputRef = useRef(null);

  useEffect(() => {
    if (left === 0) return;
    const id = setTimeout(() => setLeft(left - 1), 1000);
    return () => clearTimeout(id);
  }, [left]);

  // 다시 받을 때마다, 칸이 열린 뒤에 커서를 넣는다
  useEffect(() => {
    inputRef.current.focus();
  }, [round]);

  function resend() {
    onResend();
    setLeft(seconds);
    setCode("");
    setRound(round + 1);
  }

  function change(e) {
    const next = e.target.value.replace(/\\D/g, "").slice(0, 6);
    setCode(next);
    if (next.length === 6) onSubmit(next);
  }

  const minutes = Math.floor(left / 60);
  const rest = String(left % 60).padStart(2, "0");

  return (
    <div>
      <label>
        인증번호 <input ref={inputRef} value={code} onChange={change} disabled={left === 0} inputMode="numeric" />
      </label>
      <p>{left > 0 ? \`남은 시간 \${minutes}:\${rest}\` : "시간이 지났어요"}</p>
      <button onClick={resend} disabled={seconds - left < 10}>
        다시 받기
      </button>
    </div>
  );
}
`,
      },
    ],
    outro: "문자가 여러 번 간다는 문의가 없어졌어요. 남은 시간이 보이니 다들 서두르시네요!",
    review: [
      ["치울 것을 함께 적기", "타이머를 만드는 이펙트가 치우는 함수도 돌려주면, 화면이 사라진 뒤에 상태를 바꾸는 일이 없습니다."],
      ["계산할 수 있는 값은 상태로 두지 않기", "분, 초, 버튼을 막을지는 모두 left에서 나옵니다. 상태가 하나면 서로 어긋날 수 없습니다."],
      ["함수를 넘기기", "onClick={resend}는 누를 때 부르고, onClick={resend()}는 그릴 때마다 부릅니다."],
    ],
  },
  // 4단계 구조와 재사용
  {
    title: "장바구니를 함께 쓰는 화면",
    fn: "Shop",
    unit: "",
    check: `async (ui, steps) => {
      const products = [
        { id: 1, name: "머그컵", price: 12000 },
        { id: 2, name: "원두", price: 18000 },
        { id: 3, name: "접시", price: 9000 },
      ];
      const out = [];
      await ui.render({ products });
      for (const [name, value, near] of steps) {
        if (name === "click") await ui.click(value, near);
        else if (name === "count") out.push(ui.find(/장바구니 [-\\d.]+개/));
        else if (name === "total") out.push(ui.find(/합계 [-\\d,.NaN]+원/));
        else if (name === "in") out.push(ui.find(/[-\\d.]+개 담음/));
        else if (name === "price") out.push(ui.find(/[\\d,.]+원/));
        else if (name === "has") out.push(value + (ui.has(value) ? " 있음" : " 없음"));
        else if (name === "button") out.push(ui.disabled(value) ? "누를 수 없음" : "누를 수 있음");
        else if (name === "names") out.push(ui.texts("li").map((text) => products.find((p) => text.includes(p.name))?.name ?? text));
      }
      return out;
    }`,
    preview: '({ products: [{ id: 1, name: "머그컵", price: 12000 }, { id: 2, name: "원두", price: 18000 }, { id: 3, name: "접시", price: 9000 }] })',
    sample: 'const products = [\n  { id: 1, name: "머그컵", price: 12000 },\n  { id: 2, name: "원두", price: 18000 },\n];\n\n<Shop products={products} />',
    starter: 'import { createContext, useContext, useReducer } from "react";\n\nexport default function Shop({ products }) {\n  \n}\n',
    stages: [
      {
        say: '상품 목록과 맨 위 장바구니가 같은 내용을 보여 줘야 해요. 위에는 "장바구니 0개"처럼 담은 개수를, 아래에는 상품을 목록(li)으로 보여 주세요. 상품마다 이름, "12,000원" 같은 가격, "담기" 버튼이 있어요. 같은 상품을 두 번 담으면 2개로 세요. 앞으로 화면이 많아질 테니, 장바구니는 컨텍스트로 나눠 쓰게 해 주세요.',
        tests: [
          t("상품 목록 보여 주기", "상품 3개로 그리기", [[["names"], ["price"]]], [["머그컵", "원두", "접시"], "12,000원"]),
          t("처음에는 0개", "아무것도 담지 않기", [[["count"]]], ["장바구니 0개"]),
          t("담으면 개수 늘리기", "머그컵 담기", [[["click", "담기", "머그컵"], ["count"]]], ["장바구니 1개"]),
          t("같은 상품은 이어서 세기", "원두 담기 두 번", [[["click", "담기", "원두"], ["click", "담기", "원두"], ["count"]]], ["장바구니 2개"]),
          t("여러 상품을 합쳐서 세기", "머그컵, 접시, 접시 담기", [[["click", "담기", "머그컵"], ["click", "담기", "접시"], ["click", "담기", "접시"], ["count"]]], ["장바구니 3개"]),
        ],
        blocks: {
          code: 'import { createContext, useContext, useReducer } from "react";\n\nconst CartContext = createContext(null);\n\nfunction reducer(cart, action) {\n  switch (action.type) {\n    case "add":\n      return { ...cart, [action.id]: (cart[action.id] ?? 0) + 1 };\n    default:\n      return cart;\n  }\n}\n\nfunction Header() {\n  const { cart } = @@0@@;\n  const count = Object.values(cart).reduce((sum, n) => sum + n, 0);\n  return <header>장바구니 {count}개</header>;\n}\n\nfunction Product({ product }) {\n  const { dispatch } = useContext(CartContext);\n  return (\n    <li>\n      {product.name} {product.price.toLocaleString("ko-KR")}원{" "}\n      <button onClick={() => @@1@@}>담기</button>\n    </li>\n  );\n}\n\nexport default function Shop({ products }) {\n  const [cart, dispatch] = @@2@@;\n  return (\n    <CartContext value={@@3@@}>\n      <Header />\n      <ul>\n        {products.map((p) => (\n          <Product key={p.id} product={p} />\n        ))}\n      </ul>\n    </CartContext>\n  );\n}\n',
          answers: ["useContext(CartContext)", 'dispatch({ type: "add", id: product.id })', "useReducer(reducer, {})", "{ cart, dispatch }"],
          extra: ["createContext(CartContext)", 'dispatch("add", product.id)', "useReducer({}, reducer)", "cart"],
        },
        hints: [
          "createContext로 만든 컨텍스트를 Shop에서 <CartContext value={…}>로 감싸면, 안쪽 컴포넌트가 props 없이 읽을 수 있어요.",
          "장바구니를 { 상품id: 개수 } 모양으로 두면 같은 상품을 세기 쉬워요.",
          "value에 cart와 dispatch를 함께 담으세요. 위쪽은 cart를 읽고, 버튼은 dispatch를 불러요.",
        ],
        answer: `import { createContext, useContext, useReducer } from "react";

const CartContext = createContext(null);

function reducer(cart, action) {
  switch (action.type) {
    case "add":
      return { ...cart, [action.id]: (cart[action.id] ?? 0) + 1 };
    default:
      return cart;
  }
}

function Header() {
  const { cart } = useContext(CartContext);
  const count = Object.values(cart).reduce((sum, n) => sum + n, 0);
  return <header>장바구니 {count}개</header>;
}

function Product({ product }) {
  const { dispatch } = useContext(CartContext);
  return (
    <li>
      {product.name} {product.price.toLocaleString("ko-KR")}원{" "}
      <button onClick={() => dispatch({ type: "add", id: product.id })}>담기</button>
    </li>
  );
}

export default function Shop({ products }) {
  const [cart, dispatch] = useReducer(reducer, {});
  return (
    <CartContext value={{ cart, dispatch }}>
      <Header />
      <ul>
        {products.map((p) => (
          <Product key={p.id} product={p} />
        ))}
      </ul>
    </CartContext>
  );
}
`,
      },
      {
        say: '담은 상품에는 "2개 담음"이라는 글과 "빼기" 버튼을 보여 주세요. 빼기를 누르면 하나 줄고, 0개가 되면 글과 버튼이 사라져요. 맨 아래에는 "합계 33,000원"처럼 담은 상품의 금액을 모두 더해 보여 주세요. 아무것도 없으면 "합계 0원"이에요.',
        tests: [
          t("담은 개수와 빼기 버튼 보여 주기", "담기 전, 원두 담기 두 번 뒤", [[["in"], ["has", "빼기"], ["click", "담기", "원두"], ["click", "담기", "원두"], ["in"], ["has", "빼기"]]], ["안 보임", "빼기 없음", "2개 담음", "빼기 있음"]),
          t("빼면 하나 줄기", "원두 담기 두 번 → 빼기", [[["click", "담기", "원두"], ["click", "담기", "원두"], ["click", "빼기", "원두"], ["in"], ["count"]]], ["1개 담음", "장바구니 1개"]),
          t("0개가 되면 사라지기", "접시 담기 → 빼기", [[["click", "담기", "접시"], ["click", "빼기", "접시"], ["in"], ["has", "빼기"], ["count"]]], ["안 보임", "빼기 없음", "장바구니 0개"]),
          t("합계 금액 보여 주기", "담기 전, 머그컵과 원두를 담은 뒤", [[["total"], ["click", "담기", "머그컵"], ["click", "담기", "원두"], ["total"]]], ["합계 0원", "합계 30,000원"]),
          t("빼면 합계도 줄기", "접시 담기 두 번 → 빼기", [[["click", "담기", "접시"], ["click", "담기", "접시"], ["total"], ["click", "빼기", "접시"], ["total"]]], ["합계 18,000원", "합계 9,000원"]),
        ],
        blocks: {
          code: 'import { createContext, useContext, useReducer } from "react";\n\nconst CartContext = createContext(null);\n\nfunction reducer(cart, action) {\n  switch (action.type) {\n    case "add":\n      return { ...cart, [action.id]: (cart[action.id] ?? 0) + 1 };\n    case "remove":\n      return { ...cart, [action.id]: @@0@@ };\n    default:\n      return cart;\n  }\n}\n\nfunction Header() {\n  const { cart } = useContext(CartContext);\n  const count = Object.values(cart).reduce((sum, n) => sum + n, 0);\n  return <header>장바구니 {count}개</header>;\n}\n\nfunction Product({ product }) {\n  const { cart, dispatch } = useContext(CartContext);\n  const count = @@1@@;\n  return (\n    <li>\n      {product.name} {product.price.toLocaleString("ko-KR")}원{" "}\n      <button onClick={() => dispatch({ type: "add", id: product.id })}>담기</button>\n      {count > 0 && (\n        <>\n          <span> {count}개 담음 </span>\n          <button onClick={() => dispatch({ type: "remove", id: product.id })}>빼기</button>\n        </>\n      )}\n    </li>\n  );\n}\n\nfunction Total() {\n  const { products, cart } = useContext(CartContext);\n  const total = products.reduce((sum, p) => sum + @@2@@, 0);\n  return <p>합계 {total.toLocaleString("ko-KR")}원</p>;\n}\n\nexport default function Shop({ products }) {\n  const [cart, dispatch] = useReducer(reducer, {});\n  return (\n    <CartContext value={@@3@@}>\n      <Header />\n      <ul>\n        {products.map((p) => (\n          <Product key={p.id} product={p} />\n        ))}\n      </ul>\n      <Total />\n    </CartContext>\n  );\n}\n',
          answers: ["cart[action.id] - 1", "cart[product.id] ?? 0", "p.price * (cart[p.id] ?? 0)", "{ products, cart, dispatch }"],
          extra: ["action.id - 1", "cart.length", "p.price * cart[p.id]", "{ cart, dispatch }"],
        },
        hints: [
          '리듀서에 "remove" 동작을 더하고, 담을 때와 반대로 1을 빼세요.',
          "아직 안 담은 상품은 cart에 없어서 undefined예요. ?? 0을 붙여야 계산할 수 있어요.",
          "합계는 상태로 두지 말고, 그릴 때마다 products와 cart로 계산하세요.",
        ],
        answer: `import { createContext, useContext, useReducer } from "react";

const CartContext = createContext(null);

function reducer(cart, action) {
  switch (action.type) {
    case "add":
      return { ...cart, [action.id]: (cart[action.id] ?? 0) + 1 };
    case "remove":
      return { ...cart, [action.id]: cart[action.id] - 1 };
    default:
      return cart;
  }
}

function Header() {
  const { cart } = useContext(CartContext);
  const count = Object.values(cart).reduce((sum, n) => sum + n, 0);
  return <header>장바구니 {count}개</header>;
}

function Product({ product }) {
  const { cart, dispatch } = useContext(CartContext);
  const count = cart[product.id] ?? 0;
  return (
    <li>
      {product.name} {product.price.toLocaleString("ko-KR")}원{" "}
      <button onClick={() => dispatch({ type: "add", id: product.id })}>담기</button>
      {count > 0 && (
        <>
          <span> {count}개 담음 </span>
          <button onClick={() => dispatch({ type: "remove", id: product.id })}>빼기</button>
        </>
      )}
    </li>
  );
}

function Total() {
  const { products, cart } = useContext(CartContext);
  const total = products.reduce((sum, p) => sum + p.price * (cart[p.id] ?? 0), 0);
  return <p>합계 {total.toLocaleString("ko-KR")}원</p>;
}

export default function Shop({ products }) {
  const [cart, dispatch] = useReducer(reducer, {});
  return (
    <CartContext value={{ products, cart, dispatch }}>
      <Header />
      <ul>
        {products.map((p) => (
          <Product key={p.id} product={p} />
        ))}
      </ul>
      <Total />
    </CartContext>
  );
}
`,
      },
      // 직접 쓸 때만 나오는 요구
      {
        say: '실수로 빼는 손님이 많아요. "되돌리기" 버튼을 넣어서, 누를 때마다 마지막에 한 일부터 하나씩 취소하게 해 주세요. "모두 비우기" 버튼도 필요한데, 비운 것도 되돌릴 수 있어야 해요. 되돌릴 것이 없으면 되돌리기를, 장바구니가 비어 있으면 모두 비우기를 누를 수 없게 해 주세요.',
        tests: [
          t("마지막에 한 일 되돌리기", "머그컵 담기 → 원두 담기 → 되돌리기", [[["click", "담기", "머그컵"], ["click", "담기", "원두"], ["click", "되돌리기"], ["total"]]], ["합계 12,000원"]),
          t("뺀 것도 되돌리기", "접시 담기 → 빼기 → 되돌리기", [[["click", "담기", "접시"], ["click", "빼기", "접시"], ["click", "되돌리기"], ["in"]]], ["1개 담음"]),
          t("여러 번 되돌리기", "담기 세 번 → 되돌리기 세 번", [[["click", "담기", "머그컵"], ["click", "담기", "원두"], ["click", "담기", "접시"], ["click", "되돌리기"], ["click", "되돌리기"], ["count"], ["click", "되돌리기"], ["count"]]], ["장바구니 1개", "장바구니 0개"]),
          t("비운 뒤 되돌리기", "머그컵, 원두 담기 → 모두 비우기 → 되돌리기", [[["click", "담기", "머그컵"], ["click", "담기", "원두"], ["click", "모두 비우기"], ["count"], ["click", "되돌리기"], ["total"]]], ["장바구니 0개", "합계 30,000원"]),
          t("되돌릴 것이 없으면 막기", "처음, 담은 뒤, 되돌린 뒤의 되돌리기 버튼", [[["button", "되돌리기"], ["click", "담기", "머그컵"], ["button", "되돌리기"], ["click", "되돌리기"], ["button", "되돌리기"]]], ["누를 수 없음", "누를 수 있음", "누를 수 없음"]),
          t("비어 있으면 비우기 막기", "처음, 담은 뒤, 뺀 뒤의 모두 비우기 버튼", [[["button", "모두 비우기"], ["click", "담기", "머그컵"], ["button", "모두 비우기"], ["click", "빼기", "머그컵"], ["button", "모두 비우기"]]], ["누를 수 없음", "누를 수 있음", "누를 수 없음"]),
        ],
        hints: [
          "상태에 지금 장바구니와 함께, 지나온 장바구니를 배열로 쌓아 두세요: { cart, past }",
          "담기, 빼기, 비우기는 모두 past에 지금 cart를 넣고 새 cart로 바꾸는 일이에요. 되돌리기는 past의 마지막을 꺼내요.",
          "장바구니가 비었는지는 키의 개수가 아니라 담은 개수의 합으로 보세요. 빼서 0이 된 상품의 키가 남아 있을 수 있어요.",
        ],
        answer: `import { createContext, useContext, useReducer } from "react";

const CartContext = createContext(null);

function change(cart, action) {
  switch (action.type) {
    case "add":
      return { ...cart, [action.id]: (cart[action.id] ?? 0) + 1 };
    case "remove":
      return { ...cart, [action.id]: cart[action.id] - 1 };
    case "clear":
      return {};
    default:
      return cart;
  }
}

// 장바구니를 바꾸기 전 모습을 past에 쌓아 두고, 되돌릴 때 하나씩 꺼낸다
function reducer({ cart, past }, action) {
  if (action.type === "undo") return { cart: past.at(-1), past: past.slice(0, -1) };
  return { cart: change(cart, action), past: [...past, cart] };
}

function useCart() {
  const { products, cart, past, dispatch } = useContext(CartContext);
  const count = Object.values(cart).reduce((sum, n) => sum + n, 0);
  const total = products.reduce((sum, p) => sum + p.price * (cart[p.id] ?? 0), 0);
  return { cart, count, total, canUndo: past.length > 0, dispatch };
}

function Header() {
  const { count, canUndo, dispatch } = useCart();
  return (
    <header>
      장바구니 {count}개{" "}
      <button onClick={() => dispatch({ type: "undo" })} disabled={!canUndo}>
        되돌리기
      </button>
      <button onClick={() => dispatch({ type: "clear" })} disabled={count === 0}>
        모두 비우기
      </button>
    </header>
  );
}

function Product({ product }) {
  const { cart, dispatch } = useCart();
  const count = cart[product.id] ?? 0;
  return (
    <li>
      {product.name} {product.price.toLocaleString("ko-KR")}원{" "}
      <button onClick={() => dispatch({ type: "add", id: product.id })}>담기</button>
      {count > 0 && (
        <>
          <span> {count}개 담음 </span>
          <button onClick={() => dispatch({ type: "remove", id: product.id })}>빼기</button>
        </>
      )}
    </li>
  );
}

function Total() {
  const { total } = useCart();
  return <p>합계 {total.toLocaleString("ko-KR")}원</p>;
}

export default function Shop({ products }) {
  const [state, dispatch] = useReducer(reducer, { cart: {}, past: [] });
  return (
    <CartContext value={{ ...state, products, dispatch }}>
      <Header />
      <ul>
        {products.map((p) => (
          <Product key={p.id} product={p} />
        ))}
      </ul>
      <Total />
    </CartContext>
  );
}
`,
      },
    ],
    outro: "어느 화면에서 담아도 위의 숫자가 바로 바뀌네요. 새 화면을 붙이기도 쉬워졌어요!",
    review: [
      ["바뀌는 방법을 한곳에 모으기", "장바구니를 바꾸는 코드는 모두 리듀서에 있습니다. 새 버튼이 생겨도 동작의 이름만 보내면 됩니다."],
      ["합계는 계산하기", "합계와 개수는 cart에서 언제든 구할 수 있으니 상태로 두지 않습니다. 따로 두면 어긋날 수 있습니다."],
      ["props를 여러 번 넘기지 않기", "컨텍스트를 쓰면 중간 컴포넌트가 쓰지도 않는 값을 받아서 넘길 필요가 없습니다."],
    ],
  },
  // 5단계 실전 패턴
  {
    title: "댓글 바로 보여 주기",
    fn: "Comments",
    unit: "",
    // save는 바로 답하지 않는다. ok, fail 순서에서 답을 돌려준다
    check: `async (ui, steps) => {
      const calls = [];
      const waiting = [];
      const save = (text) => {
        calls.push(text);
        return new Promise((ok, fail) => waiting.push({ text, ok, fail }));
      };
      ui.onClose(() => waiting.splice(0).forEach(({ text, ok }) => ok({ id: 0, text })));
      const out = [];
      await ui.render({ initial: [{ id: 1, text: "첫 댓글" }], save });
      for (const [name, value] of steps) {
        if (name === "send") {
          await ui.type("댓글", value);
          await ui.click("등록");
        } else if (name === "ok") {
          if (!waiting.length) throw new Error("save를 부르지 않아서 답할 요청이 없어요.");
          const { text, ok } = waiting.shift();
          await ui.act(() => ok({ id: calls.length + 1, text }));
        } else if (name === "fail") {
          if (!waiting.length) throw new Error("save를 부르지 않아서 답할 요청이 없어요.");
          const { fail } = waiting.shift();
          await ui.act(() => fail(new Error("서버 오류")));
        } else if (name === "list") out.push(ui.texts("li").map((text) => text.replace(/\\s*보내는 중.*/, " (보내는 중)")));
        else if (name === "button") out.push((ui.has("등록 중") ? "등록 중" : "등록") + (ui.disabled("등록") ? ", 누를 수 없음" : ", 누를 수 있음"));
        else if (name === "value") out.push(ui.value("댓글"));
        else if (name === "alert") out.push(ui.texts("[role=alert]").join(" ") || "안 보임");
        else if (name === "calls") out.push([...calls]);
      }
      return out;
    }`,
    preview: `({
      initial: [{ id: 1, text: "첫 댓글" }],
      save: (text) => new Promise((ok, fail) => setTimeout(() => (text.includes("실패") ? fail(new Error("서버 오류")) : ok({ id: Date.now(), text })), 1200)),
    })`,
    sample: 'const initial = [{ id: 1, text: "첫 댓글" }];\n\n<Comments initial={initial} save={saveComment} />\n// await save("안녕") → { id: 2, text: "안녕" }',
    starter: 'import { useActionState } from "react";\n\nexport default function Comments({ initial, save }) {\n  \n}\n',
    stages: [
      {
        say: '댓글 목록과 등록 폼이 필요해요. 처음 댓글은 initial에 있고, 댓글 하나를 목록 한 칸(li)으로 보여 주세요. 입력칸의 이름(label)은 "댓글", 버튼은 "등록"이에요. 등록하면 save(글)를 부르고, 서버가 돌려준 댓글을 목록 끝에 붙인 뒤 입력칸을 비워 주세요. 보내는 동안에는 버튼 글자를 "등록 중"으로 바꾸고 누를 수 없게 해 주세요. 빈칸만 있는 댓글은 보내지 않아요.',
        tests: [
          t("처음 댓글 보여 주기", "처음 그리기", [[["list"], ["button"]]], [["첫 댓글"], "등록, 누를 수 있음"]),
          t("등록하면 목록 끝에 붙이기", '"좋아요" 등록 → 서버가 저장함', [[["send", "좋아요"], ["ok"], ["list"]]], [["첫 댓글", "좋아요"]]),
          t("보내는 동안 버튼 막기", '"좋아요" 등록 → 서버가 저장함', [[["send", "좋아요"], ["button"], ["ok"], ["button"]]], ["등록 중, 누를 수 없음", "등록, 누를 수 있음"]),
          t("등록한 뒤 입력칸 비우기", '"좋아요" 등록 → 서버가 저장함', [[["send", "좋아요"], ["ok"], ["value"]]], [""]),
          t("빈칸만 있으면 보내지 않기", "공백 세 칸 등록", [[["send", "   "], ["calls"], ["list"]]], [[], ["첫 댓글"]]),
        ],
        blocks: {
          code: 'import { useActionState } from "react";\n\nexport default function Comments({ initial, save }) {\n  const [comments, submit, pending] = useActionState(async (prev, formData) => {\n    const text = @@0@@.trim();\n    if (!text) return prev;\n    const saved = await save(text);\n    return @@1@@;\n  }, initial);\n\n  return (\n    <section>\n      <ul>\n        {comments.map((c) => (\n          <li key={c.id}>{c.text}</li>\n        ))}\n      </ul>\n      <form action={@@2@@}>\n        <label>\n          댓글 <input name="text" />\n        </label>\n        <button disabled={@@3@@}>{pending ? "등록 중" : "등록"}</button>\n      </form>\n    </section>\n  );\n}\n',
          answers: ['formData.get("text")', "[...prev, saved]", "submit", "pending"],
          extra: ["formData.text", "prev.push(saved)", "save", "comments"],
        },
        hints: [
          "useActionState(함수, 처음값)은 [상태, 액션, 대기 중인지]를 돌려줘요. 액션은 form의 action에 넘기세요.",
          '액션 함수는 이전 상태와 formData를 받아요. 입력값은 name으로 꺼내요: formData.get("text")',
          "액션이 돌려준 값이 새 상태가 돼요. 원본 배열을 바꾸지 말고 새 배열을 만들어 돌려주세요.",
        ],
        answer: `import { useActionState } from "react";

export default function Comments({ initial, save }) {
  const [comments, submit, pending] = useActionState(async (prev, formData) => {
    const text = formData.get("text").trim();
    if (!text) return prev;
    const saved = await save(text);
    return [...prev, saved];
  }, initial);

  return (
    <section>
      <ul>
        {comments.map((c) => (
          <li key={c.id}>{c.text}</li>
        ))}
      </ul>
      <form action={submit}>
        <label>
          댓글 <input name="text" />
        </label>
        <button disabled={pending}>{pending ? "등록 중" : "등록"}</button>
      </form>
    </section>
  );
}
`,
      },
      {
        say: '서버가 느린 날에는 등록이 안 된 줄 알고 또 쓰세요. 등록을 누르면 답을 기다리지 말고 바로 목록 끝에 보여 주고, 저장될 때까지 글 뒤에 "보내는 중"을 붙여 주세요. 저장에 실패하면 그 댓글을 목록에서 빼고 "등록하지 못했어요"라고 알려 주세요. 스크린 리더가 바로 읽게 role="alert"로요. 다시 쓰지 않게 입력칸에 쓴 글도 남겨 두고, 다음에 성공하면 안내는 사라져야 해요.',
        sample: "// 저장에 실패하면 save(글)가 오류를 던져요\n// 화면에서는 '실패'라고 쓰면 실패해요",
        tests: [
          t("누르자마자 보여 주기", '"좋아요" 등록 → 답이 오기 전', [[["send", "좋아요"], ["list"]]], [["첫 댓글", "좋아요 (보내는 중)"]]),
          t("저장되면 보내는 중 떼기", '"좋아요" 등록 → 서버가 저장함', [[["send", "좋아요"], ["list"], ["ok"], ["list"]]], [["첫 댓글", "좋아요 (보내는 중)"], ["첫 댓글", "좋아요"]]),
          t("실패하면 빼고 알려 주기", '"좋아요" 등록 → 저장 실패', [[["alert"], ["send", "좋아요"], ["fail"], ["list"], ["alert"]]], ["안 보임", ["첫 댓글"], "등록하지 못했어요"]),
          t("실패하면 쓴 글 남기기", '"좋아요" 등록 → 저장 실패', [[["send", "좋아요"], ["fail"], ["value"], ["button"]]], ["좋아요", "등록, 누를 수 있음"]),
          t("다시 성공하면 안내 지우기", "저장 실패 → 다시 등록 → 서버가 저장함", [[["send", "좋아요"], ["fail"], ["send", "좋아요"], ["ok"], ["list"], ["alert"], ["value"]]], [["첫 댓글", "좋아요"], "안 보임", ""]),
        ],
        blocks: {
          code: 'import { useActionState, useOptimistic } from "react";\n\nexport default function Comments({ initial, save }) {\n  const [state, submit, pending] = useActionState(\n    async (prev, formData) => {\n      const text = formData.get("text").trim();\n      if (!text) return prev;\n      @@0@@;\n      try {\n        const saved = await save(text);\n        return { comments: [...prev.comments, saved], error: "", draft: "" };\n      } catch {\n        return { ...prev, error: "등록하지 못했어요", draft: @@1@@ };\n      }\n    },\n    { comments: initial, error: "", draft: "" },\n  );\n  const [shown, addShown] = useOptimistic(@@2@@, (list, text) => @@3@@);\n\n  return (\n    <section>\n      <ul>\n        {shown.map((c) => (\n          <li key={c.id}>\n            {c.text}\n            {c.sending && <small> 보내는 중</small>}\n          </li>\n        ))}\n      </ul>\n      <form action={submit}>\n        <label>\n          댓글 <input name="text" defaultValue={state.draft} />\n        </label>\n        <button disabled={pending}>{pending ? "등록 중" : "등록"}</button>\n      </form>\n      {state.error && <p role="alert">{state.error}</p>}\n    </section>\n  );\n}\n',
          answers: ["addShown(text)", "text", "state.comments", '[...list, { id: "new", text, sending: true }]'],
          extra: ["await addShown", "formData", "initial", "[...list, text]"],
        },
        hints: [
          "useOptimistic(진짜 상태, 더하는 함수)는 액션이 끝날 때까지만 임시 값을 보여 주고, 끝나면 진짜 상태로 돌아가요.",
          "save를 try로 감싸고, catch에서는 댓글을 더하지 않은 상태에 오류 글을 담아 돌려주세요.",
          "액션이 끝나면 React가 폼을 비워요. 쓴 글을 상태에 담아 defaultValue로 넘기면 그 글로 채워져요.",
        ],
        answer: `import { useActionState, useOptimistic } from "react";

export default function Comments({ initial, save }) {
  const [state, submit, pending] = useActionState(
    async (prev, formData) => {
      const text = formData.get("text").trim();
      if (!text) return prev;
      addShown(text);
      try {
        const saved = await save(text);
        return { comments: [...prev.comments, saved], error: "", draft: "" };
      } catch {
        return { ...prev, error: "등록하지 못했어요", draft: text };
      }
    },
    { comments: initial, error: "", draft: "" },
  );
  const [shown, addShown] = useOptimistic(state.comments, (list, text) => [...list, { id: "new", text, sending: true }]);

  return (
    <section>
      <ul>
        {shown.map((c) => (
          <li key={c.id}>
            {c.text}
            {c.sending && <small> 보내는 중</small>}
          </li>
        ))}
      </ul>
      <form action={submit}>
        <label>
          댓글 <input name="text" defaultValue={state.draft} />
        </label>
        <button disabled={pending}>{pending ? "등록 중" : "등록"}</button>
      </form>
      {state.error && <p role="alert">{state.error}</p>}
    </section>
  );
}
`,
      },
    ],
    outro: "댓글이 바로바로 보이니 두 번 쓰는 분이 없어졌어요. 실패해도 글이 남아 있어서 다들 안심하세요!",
    review: [
      ["대기 상태를 직접 만들지 않기", "useActionState가 보내는 중인지까지 알려 주므로, isLoading 같은 상태를 켜고 끄다가 빠뜨릴 일이 없습니다."],
      ["임시로 보여 주기", "useOptimistic의 값은 액션이 끝나면 저절로 사라집니다. 실패했을 때 되돌리는 코드를 따로 쓰지 않아도 됩니다."],
      ["실패해도 쓴 글은 지키기", "오류를 알려 주는 것만큼, 사용자가 다시 쓰지 않게 하는 것도 중요합니다."],
    ],
  },
];

/** 직접 쓰기 전용 요청. 블록으로 먼저 풀지 않고, 그 단계에서 배운 것으로 처음부터 쓴다 */
export const reactSolos: (ClientRequest | undefined)[] = [
  undefined,
  undefined,
  undefined,
  // 4단계 구조와 재사용
  {
    title: "어디서나 쓰는 표",
    fn: "DataTable",
    unit: "",
    check: `async (ui, steps, options = {}) => {
      const won = (n) => n.toLocaleString("ko-KR") + "원";
      const columns = options.members
        ? [{ key: "name", title: "이름" }, { key: "joined", title: "가입일" }]
        : [{ key: "name", title: "상품" }, { key: "price", title: "가격", format: won }];
      let rows = options.rows ?? [
        { id: 1, name: "원두", price: 18000 },
        { id: 2, name: "접시", price: 9000 },
        { id: 3, name: "머그컵", price: 12000 },
      ];
      if (options.many) rows = Array.from({ length: options.many }, (_, i) => ({ id: i + 1, name: "상품" + (i + 1), price: 1000 * (options.many - i) }));
      const before = JSON.stringify(rows);
      const out = [];
      const draw = () => ui.render({ columns, rows, pageSize: options.pageSize });
      await draw();
      for (const [name, value] of steps) {
        if (name === "click") await ui.click(value);
        else if (name === "keep") {
          rows = rows.slice(0, value);
          await draw();
        } else if (name === "heads") out.push(ui.texts("th").map((x) => x.replace(/[^가-힣]/g, "")));
        else if (name === "cells") out.push(ui.texts("tbody td"));
        else if (name === "names") out.push(ui.texts("tbody tr td:first-child"));
        else if (name === "empty") out.push(ui.find(/내용이 없어요/), "표 " + ui.texts("table").length + "개");
        else if (name === "sort") out.push(ui.attr("th", "aria-sort").map((x) => x ?? "none"));
        else if (name === "page") out.push(ui.find(/\\d+ ?\\/ ?\\d+/).replace(/ /g, ""));
        else if (name === "has") out.push(value + (ui.has(value) ? " 있음" : " 없음"));
        else if (name === "button") out.push(ui.disabled(value) ? "누를 수 없음" : "누를 수 있음");
        else if (name === "same") out.push(JSON.stringify(rows) === before ? "원본 그대로" : "원본이 바뀜");
      }
      return out;
    }`,
    preview: `({
      columns: [{ key: "name", title: "상품" }, { key: "price", title: "가격", format: (n) => n.toLocaleString("ko-KR") + "원" }],
      rows: ["원두", "접시", "머그컵", "컵받침", "텀블러", "커피잔", "주전자"].map((name, i) => ({ id: i + 1, name, price: [18000, 9000, 12000, 3000, 25000, 14000, 32000][i] })),
      pageSize: 3,
    })`,
    sample: 'const columns = [\n  { key: "name", title: "상품" },\n  { key: "price", title: "가격", format: (n) => `${n}원` },\n];\nconst rows = [{ id: 1, name: "원두", price: 18000 }];\n\n<DataTable columns={columns} rows={rows} />',
    starter: "export default function DataTable({ columns, rows }) {\n  \n}\n",
    stages: [
      {
        say: '관리자 화면마다 표를 새로 만들고 있어요. 어떤 목록이든 넣을 수 있는 표 하나로 바꿔 주세요. columns에는 칸마다 key와 제목 title이 있고, rows의 한 줄마다 id가 있어요. 제목은 th, 내용은 tbody 안의 td로 그려 주세요. 칸에 format 함수가 있으면 값을 넣어 돌려받은 것을 보여 주세요. rows가 비어 있으면 표 대신 "내용이 없어요"를 보여 주세요.',
        tests: [
          t("제목 보여 주기", "상품 표 그리기", [[["heads"]]], [["상품", "가격"]]),
          t("내용을 순서대로 보여 주기", "상품 표 그리기", [[["names"]]], [["원두", "접시", "머그컵"]]),
          t("format으로 바꿔 보여 주기", "상품 1개, 가격에 format이 있음", [[["cells"]], { rows: [{ id: 1, name: "원두", price: 18000 }] }], [["원두", "18,000원"]]),
          t("다른 목록도 넣기", "회원 표 그리기", [[["heads"], ["cells"]], { members: true, rows: [{ id: 7, name: "민지", joined: "2026-01-02" }] }], [["이름", "가입일"], ["민지", "2026-01-02"]]),
          t("비어 있으면 알려 주기", "rows={[]}", [[["empty"]], { rows: [] }], ["내용이 없어요", "표 0개"]),
        ],
        hints: [
          "columns.map으로 th를, rows.map 안에서 다시 columns.map으로 td를 그리세요.",
          "줄에서 값을 꺼낼 때는 row[column.key]처럼 대괄호를 쓰면 키 이름이 무엇이든 돼요.",
          "column.format ? column.format(value) : value로 format이 있을 때만 바꾸세요.",
        ],
        answer: `export default function DataTable({ columns, rows }) {
  if (rows.length === 0) return <p>내용이 없어요</p>;

  return (
    <table>
      <thead>
        <tr>
          {columns.map((c) => (
            <th key={c.key}>{c.title}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row.id}>
            {columns.map((c) => (
              <td key={c.key}>{c.format ? c.format(row[c.key]) : row[c.key]}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
`,
      },
      {
        say: '제목을 누르면 정렬되게 해 주세요. 제목은 버튼으로 만들고, 한 번 누르면 작은 것부터, 또 누르면 큰 것부터, 한 번 더 누르면 원래 순서로 돌아가요. 숫자는 크기로, 글자는 가나다순으로 비교해요. 다른 제목을 누르면 그 칸의 작은 것부터예요. 스크린 리더도 알 수 있게 정렬한 th에 aria-sort를 "ascending"이나 "descending"으로 넣어 주세요. 넘겨받은 rows 원본은 바꾸면 안 돼요.',
        tests: [
          t("한 번 누르면 작은 것부터", "가격 누르기", [[["click", "가격"], ["names"]]], [["접시", "머그컵", "원두"]]),
          t("또 누르면 큰 것부터", "가격 두 번 누르기", [[["click", "가격"], ["click", "가격"], ["names"]]], [["원두", "머그컵", "접시"]]),
          t("세 번 누르면 원래 순서", "가격 세 번 누르기", [[["click", "가격"], ["click", "가격"], ["names"], ["click", "가격"], ["names"]]], [["원두", "머그컵", "접시"], ["원두", "접시", "머그컵"]]),
          t("글자는 가나다순", "가격 누르기 → 상품 누르기", [[["click", "가격"], ["click", "상품"], ["names"]]], [["머그컵", "원두", "접시"]]),
          t("aria-sort로 알려 주기", "가격 한 번, 두 번 누르기", [[["click", "가격"], ["sort"], ["click", "가격"], ["sort"]]], [["none", "ascending"], ["none", "descending"]]),
          t("원본은 그대로 두기", "가격 누르기", [[["click", "가격"], ["names"], ["same"]]], [["접시", "머그컵", "원두"], "원본 그대로"]),
        ],
        hints: [
          "어느 칸을 어느 방향으로 정렬하는지만 상태로 두세요: { key, dir }. 정렬한 목록은 그릴 때 계산하면 돼요.",
          "rows.sort()는 원본을 바꿔요. rows.toSorted()나 [...rows].sort()를 쓰세요.",
          '숫자면 a - b, 글자면 a.localeCompare(b, "ko")로 비교하고, 큰 것부터일 때는 결과에 -1을 곱하세요.',
        ],
        answer: `import { useState } from "react";

function compare(a, b) {
  return typeof a === "number" ? a - b : String(a).localeCompare(String(b), "ko");
}

function useSort(rows) {
  const [sort, setSort] = useState(null);

  function toggle(key) {
    if (sort?.key !== key) setSort({ key, dir: "ascending" });
    else if (sort.dir === "ascending") setSort({ key, dir: "descending" });
    else setSort(null);
  }

  const sign = sort?.dir === "descending" ? -1 : 1;
  const sorted = sort ? [...rows].sort((a, b) => sign * compare(a[sort.key], b[sort.key])) : rows;
  return { sort, toggle, sorted };
}

export default function DataTable({ columns, rows }) {
  const { sort, toggle, sorted } = useSort(rows);

  if (rows.length === 0) return <p>내용이 없어요</p>;

  return (
    <table>
      <thead>
        <tr>
          {columns.map((c) => (
            <th key={c.key} aria-sort={sort?.key === c.key ? sort.dir : undefined}>
              <button onClick={() => toggle(c.key)}>{c.title}</button>
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {sorted.map((row) => (
          <tr key={row.id}>
            {columns.map((c) => (
              <td key={c.key}>{c.format ? c.format(row[c.key]) : row[c.key]}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
`,
      },
      {
        say: '목록이 길어서 나눠 봐야 해요. pageSize를 넘기면 한 쪽에 그만큼만 보여 주고, 표 아래에 "이전", "다음" 버튼과 "1 / 3"처럼 지금 쪽과 전체 쪽수를 보여 주세요. 처음과 끝에서는 갈 수 없는 쪽 버튼을 막아 주세요. 정렬을 바꾸면 첫 쪽으로 돌아가요. 보던 중에 목록이 줄어서 그 쪽이 없어지면 마지막 쪽을 보여 주세요. pageSize를 안 넘기면 지금처럼 모두 보여 줘요.',
        sample: "<DataTable columns={columns} rows={rows} pageSize={10} />",
        tests: [
          t("한 쪽씩 나눠 보기", "5개를 2개씩 → 다음", [[["names"], ["page"], ["click", "다음"], ["names"], ["page"]], { many: 5, pageSize: 2 }], [["상품1", "상품2"], "1/3", ["상품3", "상품4"], "2/3"]),
          t("처음과 끝에서 막기", "4개를 2개씩, 첫 쪽과 끝 쪽", [[["button", "이전"], ["button", "다음"], ["click", "다음"], ["button", "이전"], ["button", "다음"]], { many: 4, pageSize: 2 }], ["누를 수 없음", "누를 수 있음", "누를 수 있음", "누를 수 없음"]),
          t("전체를 정렬한 뒤 나누기", "5개를 2개씩 → 가격 누르기", [[["click", "가격"], ["names"]], { many: 5, pageSize: 2 }], [["상품5", "상품4"]]),
          t("정렬을 바꾸면 첫 쪽으로", "5개를 2개씩 → 다음 → 가격 누르기", [[["click", "다음"], ["click", "가격"], ["page"]], { many: 5, pageSize: 2 }], ["1/3"]),
          t("목록이 줄면 마지막 쪽으로", "5개를 2개씩 → 다음 두 번 → 목록이 3개로 줄어듦", [[["click", "다음"], ["click", "다음"], ["page"], ["keep", 3], ["page"], ["names"]], { many: 5, pageSize: 2 }], ["3/3", "2/2", ["상품3"]]),
          t("pageSize가 없으면 모두 보기", "5개, pageSize 없음", [[["has", "다음"]], { many: 5 }], ["다음 없음"]),
        ],
        hints: [
          "먼저 정렬하고, 그다음에 slice로 자르세요. 순서가 바뀌면 그 쪽 안에서만 정렬돼요.",
          "전체 쪽수는 Math.ceil(rows.length / pageSize)예요.",
          "목록이 줄어들 때를 이펙트로 고치지 말고, 그릴 때 Math.min(page, 전체 쪽수)로 구하면 어긋날 틈이 없어요.",
        ],
        answer: `import { useState } from "react";

function compare(a, b) {
  return typeof a === "number" ? a - b : String(a).localeCompare(String(b), "ko");
}

function useSort(rows) {
  const [sort, setSort] = useState(null);

  function toggle(key) {
    if (sort?.key !== key) setSort({ key, dir: "ascending" });
    else if (sort.dir === "ascending") setSort({ key, dir: "descending" });
    else setSort(null);
  }

  const sign = sort?.dir === "descending" ? -1 : 1;
  const sorted = sort ? [...rows].sort((a, b) => sign * compare(a[sort.key], b[sort.key])) : rows;
  return { sort, toggle, sorted };
}

function usePages(rows, pageSize = Infinity) {
  const [wanted, setPage] = useState(1);
  const last = Math.max(1, Math.ceil(rows.length / pageSize));
  const page = Math.min(wanted, last); // 목록이 줄어서 없어진 쪽이면 마지막 쪽
  const visible = pageSize === Infinity ? rows : rows.slice((page - 1) * pageSize, page * pageSize);
  return { page, last, setPage, visible };
}

export default function DataTable({ columns, rows, pageSize }) {
  const { sort, toggle, sorted } = useSort(rows);
  const { page, last, setPage, visible } = usePages(sorted, pageSize);

  if (rows.length === 0) return <p>내용이 없어요</p>;

  function sortBy(key) {
    toggle(key);
    setPage(1);
  }

  return (
    <>
      <table>
        <thead>
          <tr>
            {columns.map((c) => (
              <th key={c.key} aria-sort={sort?.key === c.key ? sort.dir : undefined}>
                <button onClick={() => sortBy(c.key)}>{c.title}</button>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {visible.map((row) => (
            <tr key={row.id}>
              {columns.map((c) => (
                <td key={c.key}>{c.format ? c.format(row[c.key]) : row[c.key]}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {pageSize && (
        <p>
          <button onClick={() => setPage(page - 1)} disabled={page === 1}>
            이전
          </button>
          {page} / {last}
          <button onClick={() => setPage(page + 1)} disabled={page === last}>
            다음
          </button>
        </p>
      )}
    </>
  );
}
`,
      },
    ],
    outro: "상품, 회원, 주문 화면을 모두 이 표로 바꿨어요. 새 화면을 만드는 시간이 반으로 줄었네요!",
    review: [
      ["모르는 것은 밖에서 받기", "표는 상품인지 회원인지 모릅니다. 칸의 이름과 보여 주는 방법을 props로 받기 때문에 어디서나 쓸 수 있습니다."],
      ["커스텀 훅으로 나누기", "정렬과 쪽 나누기를 훅으로 빼면, 표를 그리는 코드는 짧아지고 다른 목록에서도 다시 쓸 수 있습니다."],
      ["이펙트 대신 계산하기", "줄어든 목록에 맞춰 쪽수를 고치는 일은 그릴 때 계산하면 됩니다. 이펙트로 고치면 틀린 화면이 한 번 보입니다."],
    ],
  },
  // 5단계 실전 패턴
  {
    title: "상품 더 보기",
    fn: "Feed",
    unit: "",
    // 서버는 바로 답하지 않는다. reply와 fail 순서에서 기다리는 요청에 답한다
    check: `async (ui, steps, categories) => {
      const calls = [];
      const waiting = [];
      const load = ({ page, category }) => {
        calls.push(category === undefined ? page + "쪽" : category + " " + page + "쪽");
        return new Promise((ok, fail) => waiting.push({ ok, fail }));
      };
      ui.onClose(() => waiting.splice(0).forEach(({ ok }) => ok({ items: [], hasMore: false })));
      const out = [];
      await ui.render({ load, categories });
      for (const [name, value, more, last] of steps) {
        if (name === "reply" || name === "fail") {
          if (!waiting.length) throw new Error("load를 부르지 않아서 답할 요청이 없어요.");
          const { ok, fail } = last ? waiting.pop() : waiting.shift();
          await ui.act(() => (name === "fail" ? fail(new Error("서버 오류")) : ok({ items: value.map(([id, title]) => ({ id, name: title })), hasMore: more })));
        } else if (name === "click") await ui.click(value);
        else if (name === "tryClick") await ui.tryClick(value);
        else if (name === "list") out.push(ui.texts("li"));
        else if (name === "loading") out.push(ui.find(/불러오는 중/));
        else if (name === "has") out.push(value + (ui.has(value) ? " 있음" : " 없음"));
        else if (name === "alert") out.push(ui.texts("[role=alert]").join(" ") || "안 보임");
        else if (name === "calls") out.push([...calls]);
        else if (name === "pressed") out.push(ui.texts('button[aria-pressed="true"]'));
      }
      return out;
    }`,
    preview: `({
      categories: ["컵", "원두"],
      load: ({ page, category = "상품" }) =>
        new Promise((ok, fail) =>
          setTimeout(() => {
            if (page === 2 && !globalThis["tried" + category]) {
              globalThis["tried" + category] = true;
              return fail(new Error("서버 오류"));
            }
            ok({ items: [1, 2, 3].map((n) => ({ id: category + (page * 3 + n), name: category + " " + ((page - 1) * 3 + n) })), hasMore: page < 3 });
          }, 700),
        ),
    })`,
    sample: '<Feed load={loadProducts} />\n// await load({ page: 1 })\n// → { items: [{ id: 1, name: "머그컵" }], hasMore: true }',
    starter: 'import { useEffect, useState } from "react";\n\nexport default function Feed({ load }) {\n  \n}\n',
    stages: [
      {
        say: '상품이 많아서 나눠 불러와야 해요. 화면이 뜨면 load({ page: 1 })로 첫 쪽을 불러오고, 상품 이름을 하나씩 목록(li)으로 보여 주세요. hasMore가 true면 "더 보기" 버튼을 보여 주고, 누르면 다음 쪽을 불러와 뒤에 이어 붙여요. 더 없으면 버튼도 없애 주세요. 불러오는 동안에는 "불러오는 중"이라고 알려 주고, 같은 쪽을 두 번 불러오지 않게 해 주세요.',
        tests: [
          t("뜨면 첫 쪽 불러오기", "그리기 → 머그컵, 원두가 도착", [[["loading"], ["reply", [[1, "머그컵"], [2, "원두"]], true], ["list"], ["loading"]]], ["불러오는 중", ["머그컵", "원두"], "안 보임"]),
          t("더 보기로 이어 붙이기", "첫 쪽 도착 → 더 보기 → 둘째 쪽 도착", [[["reply", [[1, "머그컵"]], true], ["click", "더 보기"], ["loading"], ["reply", [[2, "원두"]], true], ["list"]]], ["불러오는 중", ["머그컵", "원두"]]),
          t("다음 쪽 번호 넘기기", "더 보기를 두 번", [[["reply", [[1, "머그컵"]], true], ["click", "더 보기"], ["reply", [[2, "원두"]], true], ["click", "더 보기"], ["calls"]]], [["1쪽", "2쪽", "3쪽"]]),
          t("더 없으면 버튼 없애기", "첫 쪽 도착 → 마지막 쪽 도착", [[["reply", [[1, "머그컵"]], true], ["has", "더 보기"], ["click", "더 보기"], ["reply", [[2, "원두"]], false], ["has", "더 보기"]]], ["더 보기 있음", "더 보기 없음"]),
          t("빠르게 눌러도 한 번만", "답이 오기 전에 더 보기를 또 누르기", [[["reply", [[1, "머그컵"]], true], ["tryClick", "더 보기"], ["tryClick", "더 보기"], ["calls"]]], [["1쪽", "2쪽"]]),
        ],
        hints: [
          "불러올 쪽 번호를 상태로 두고, 이펙트에서 그 쪽을 불러오세요. 더 보기는 쪽 번호만 1 올리면 돼요.",
          '지금 상태를 "loading", "ready", "end"처럼 글자 하나로 두면 무엇을 보여 줄지 정하기 쉬워요.',
          "받은 상품은 setItems((prev) => [...prev, ...data.items])로 이어 붙이세요.",
        ],
        answer: `import { useEffect, useState } from "react";

export default function Feed({ load }) {
  const [items, setItems] = useState([]);
  const [page, setPage] = useState(1);
  const [status, setStatus] = useState("loading"); // loading | ready | end

  useEffect(() => {
    let ignore = false;
    load({ page }).then((data) => {
      if (ignore) return;
      setItems((prev) => [...prev, ...data.items]);
      setStatus(data.hasMore ? "ready" : "end");
    });
    return () => {
      ignore = true;
    };
  }, [load, page]);

  function more() {
    setPage(page + 1);
    setStatus("loading");
  }

  return (
    <section>
      <ul>
        {items.map((item) => (
          <li key={item.id}>{item.name}</li>
        ))}
      </ul>
      {status === "loading" && <p>불러오는 중</p>}
      {status === "ready" && <button onClick={more}>더 보기</button>}
    </section>
  );
}
`,
      },
      {
        say: '지하철에서 쓰면 자주 끊겨요. 불러오지 못하면 "불러오지 못했어요"를 role="alert"로 알려 주고 "다시 시도" 버튼을 보여 주세요. 누르면 실패한 쪽을 다시 불러오고, 그동안 안내는 사라져요. 이미 보이던 상품은 그대로 있어야 해요. 그리고 새 상품이 올라오면 앞쪽 상품이 다음 쪽에 또 나올 때가 있어요. id가 같은 상품은 한 번만 보여 주세요.',
        sample: "// 실패하면 load가 오류를 던져요",
        tests: [
          t("실패하면 알려 주기", "첫 쪽 실패", [[["alert"], ["fail"], ["alert"], ["has", "다시 시도"], ["loading"]]], ["안 보임", "불러오지 못했어요", "다시 시도 있음", "안 보임"]),
          t("다시 시도하면 같은 쪽 부르기", "둘째 쪽 실패 → 다시 시도", [[["reply", [[1, "머그컵"]], true], ["click", "더 보기"], ["fail"], ["click", "다시 시도"], ["calls"], ["alert"], ["loading"]]], [["1쪽", "2쪽", "2쪽"], "안 보임", "불러오는 중"]),
          t("실패해도 보던 상품 남기기", "둘째 쪽 실패 → 다시 시도 → 도착", [[["reply", [[1, "머그컵"]], true], ["click", "더 보기"], ["fail"], ["list"], ["click", "다시 시도"], ["reply", [[2, "원두"]], false], ["list"]]], [["머그컵"], ["머그컵", "원두"]]),
          t("또 실패해도 다시 시도하기", "첫 쪽 실패 → 다시 시도 → 또 실패 → 다시 시도", [[["fail"], ["click", "다시 시도"], ["fail"], ["alert"], ["click", "다시 시도"], ["calls"]]], ["불러오지 못했어요", ["1쪽", "1쪽", "1쪽"]]),
          t("같은 상품은 한 번만", "둘째 쪽에 머그컵이 또 들어 있음", [[["reply", [[1, "머그컵"], [2, "원두"]], true], ["click", "더 보기"], ["reply", [[2, "원두"], [3, "접시"]], false], ["list"]]], [["머그컵", "원두", "접시"]]),
        ],
        hints: [
          "실패한 쪽을 다시 부르려면 쪽 번호가 그대로여도 이펙트가 실행돼야 해요. 번호 대신 객체 { page }를 상태로 두면 새 객체를 넣을 때마다 실행돼요.",
          'then 뒤에 catch를 붙여 상태를 "error"로 바꾸세요. 상품 목록은 건드리지 않아요.',
          "이어 붙이기 전에 prev에 같은 id가 있는지 some으로 확인해서 걸러 내세요.",
        ],
        answer: `import { useEffect, useState } from "react";

export default function Feed({ load }) {
  const [items, setItems] = useState([]);
  const [request, setRequest] = useState({ page: 1 }); // 새 객체를 넣으면 같은 쪽도 다시 불러온다
  const [status, setStatus] = useState("loading"); // loading | ready | end | error

  useEffect(() => {
    let ignore = false;
    load({ page: request.page })
      .then((data) => {
        if (ignore) return;
        setItems((prev) => [...prev, ...data.items.filter((item) => !prev.some((p) => p.id === item.id))]);
        setStatus(data.hasMore ? "ready" : "end");
      })
      .catch(() => {
        if (!ignore) setStatus("error");
      });
    return () => {
      ignore = true;
    };
  }, [load, request]);

  function go(page) {
    setRequest({ page });
    setStatus("loading");
  }

  return (
    <section>
      <ul>
        {items.map((item) => (
          <li key={item.id}>{item.name}</li>
        ))}
      </ul>
      {status === "loading" && <p>불러오는 중</p>}
      {status === "ready" && <button onClick={() => go(request.page + 1)}>더 보기</button>}
      {status === "error" && (
        <>
          <p role="alert">불러오지 못했어요</p>
          <button onClick={() => go(request.page)}>다시 시도</button>
        </>
      )}
    </section>
  );
}
`,
      },
      {
        say: '종류별로 보고 싶어요. categories에 종류 이름을 배열로 넘기면 이름마다 버튼을 보여 주고, 처음에는 첫 번째 종류를 골라 주세요. 고른 버튼에는 aria-pressed="true"를 넣고, 불러올 때는 load({ page, category })로 종류도 넘겨요. 종류를 바꾸면 목록을 비우고 첫 쪽부터 불러와요. 앞에서 고른 종류의 답이 늦게 도착해도 섞이면 안 돼요. categories를 안 넘기면 지금처럼 버튼 없이 써요.',
        sample: '<Feed load={loadProducts} categories={["컵", "원두"]} />',
        tests: [
          t("첫 종류부터 불러오기", 'categories={["컵", "원두"]}', [[["pressed"], ["calls"]], ["컵", "원두"]], [["컵"], ["컵 1쪽"]]),
          t("종류를 바꾸면 처음부터", "컵 둘째 쪽까지 보고 원두 누르기", [[["reply", [[1, "머그컵"]], true], ["click", "더 보기"], ["reply", [[2, "유리컵"]], true], ["click", "원두"], ["list"], ["pressed"], ["calls"]], ["컵", "원두"]], [[], ["원두"], ["컵 1쪽", "컵 2쪽", "원두 1쪽"]]),
          t("바꾼 종류의 상품 보여 주기", "원두 누르기 → 원두 첫 쪽 도착", [[["reply", [[1, "머그컵"]], true], ["click", "원두"], ["reply", [[5, "케냐"]], false], ["list"], ["has", "더 보기"]], ["컵", "원두"]], [["케냐"], "더 보기 없음"]),
          t("늦게 온 답은 버리기", "컵 답이 오기 전에 원두 누르기 → 원두 도착 → 컵 도착", [[["click", "원두"], ["reply", [[5, "케냐"]], false, true], ["reply", [[1, "머그컵"]], true], ["list"], ["has", "더 보기"]], ["컵", "원두"]], [["케냐"], "더 보기 없음"]),
          t("늦게 온 실패도 버리기", "컵 답이 오기 전에 원두 누르기 → 컵 실패", [[["click", "원두"], ["fail"], ["alert"], ["loading"]], ["컵", "원두"]], ["안 보임", "불러오는 중"]),
        ],
        hints: [
          "종류를 고르는 부분과 목록을 불러오는 부분을 컴포넌트 둘로 나눠 보세요.",
          "목록 컴포넌트에 key={category}를 주면, 종류가 바뀔 때 상태가 모두 처음으로 돌아가요.",
          "이펙트를 정리할 때 ignore를 true로 바꾸고, then과 catch 양쪽에서 확인하면 늦게 온 답을 버릴 수 있어요.",
        ],
        answer: `import { useEffect, useState } from "react";

function ProductList({ load, category }) {
  const [items, setItems] = useState([]);
  const [request, setRequest] = useState({ page: 1 }); // 새 객체를 넣으면 같은 쪽도 다시 불러온다
  const [status, setStatus] = useState("loading"); // loading | ready | end | error

  useEffect(() => {
    let ignore = false;
    load({ page: request.page, category })
      .then((data) => {
        if (ignore) return;
        setItems((prev) => [...prev, ...data.items.filter((item) => !prev.some((p) => p.id === item.id))]);
        setStatus(data.hasMore ? "ready" : "end");
      })
      .catch(() => {
        if (!ignore) setStatus("error");
      });
    return () => {
      ignore = true;
    };
  }, [load, category, request]);

  function go(page) {
    setRequest({ page });
    setStatus("loading");
  }

  return (
    <>
      <ul>
        {items.map((item) => (
          <li key={item.id}>{item.name}</li>
        ))}
      </ul>
      {status === "loading" && <p>불러오는 중</p>}
      {status === "ready" && <button onClick={() => go(request.page + 1)}>더 보기</button>}
      {status === "error" && (
        <>
          <p role="alert">불러오지 못했어요</p>
          <button onClick={() => go(request.page)}>다시 시도</button>
        </>
      )}
    </>
  );
}

export default function Feed({ load, categories = [] }) {
  const [category, setCategory] = useState(categories[0]);

  return (
    <section>
      {categories.map((name) => (
        <button key={name} aria-pressed={name === category} onClick={() => setCategory(name)}>
          {name}
        </button>
      ))}
      <ProductList key={category} load={load} category={category} />
    </section>
  );
}
`,
      },
    ],
    outro: "지하철에서도 끝까지 볼 수 있게 됐어요. 종류를 바꿔도 섞이지 않네요. 고맙습니다!",
    review: [
      ["늦게 온 답 버리기", "요청을 보낸 순서와 답이 오는 순서는 다를 수 있습니다. 이펙트를 정리할 때 표시해 두면 옛 답이 새 화면을 덮지 않습니다."],
      ["key로 처음부터 시작하기", "종류가 바뀔 때 상태를 하나씩 비우는 대신 key를 바꾸면, 빠뜨리는 것 없이 모두 처음으로 돌아갑니다."],
      ["상태는 한 단어로", "isLoading, isError, isEnd를 따로 두면 동시에 켜질 수 있습니다. 글자 하나로 두면 늘 한 가지만 보입니다."],
    ],
  },
];
