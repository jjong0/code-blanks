import { b, p, q, x, type Task } from "../q";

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
];
