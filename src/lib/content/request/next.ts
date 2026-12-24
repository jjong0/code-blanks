import type { ClientRequest } from "../q";
import { compared } from "./compared";

/** Next.js는 서버가 있어야 돌아가서 블록을 비교해 채점한다 */
export const nextRequests: (ClientRequest | undefined)[] = [
  undefined,
  undefined,
  compared({
    title: "상품 검색 화면",
    file: "app/products/page.tsx",
    stages: [
      {
        say: "상품 검색 화면을 만들어 주세요. 주소가 /products?q=원두&page=2처럼 생겨서 링크를 그대로 공유할 수 있어야 해요. 상품 서버가 약해서 같은 검색은 1분에 한 번만 물어봐 주세요. 상품 서버가 실패하면 빈 목록 대신 오류 화면이 나와야 해요.",
        code: `import Link from "next/link";

type Props = { searchParams: Promise<{ q?: string; page?: string }> };
type Result = { items: { id: number; name: string }[]; hasNext: boolean };

export default async function ProductsPage({ searchParams }: Props) {
  const { q = "", page = "1" } = @@0@@;
  const query = new URLSearchParams({ q, page });

  const res = await fetch(\`https://api.shop.test/products?\${query}\`, @@1@@);
  if (@@2@@) throw new Error("상품을 불러오지 못했어요");
  const { items, hasNext }: Result = @@3@@;

  const next = new URLSearchParams({ q, page: String(Number(page) + 1) });
  return (
    <main>
      <h1>상품 검색</h1>
      <ul>
        {items.map((item) => (
          <li key={item.id}>{item.name}</li>
        ))}
      </ul>
      {hasNext && <Link href={\`/products?\${next}\`}>다음</Link>}
    </main>
  );
}`,
        answers: ["await searchParams", "{ next: { revalidate: 60 } }", "!res.ok", "await res.json()"],
        wrong: {
          searchParams: [0, "searchParams는 Promise라 기다리지 않으면 검색어가 없는 것처럼 보여서, 무엇을 찾든 전체 상품의 1쪽만 나와요."],
          '{ cache: "no-store" }': [1, "열 때마다 상품 서버에 물어봐서, 1분에 한 번만 묻는다는 약속을 어겨요."],
          "{ next: { revalidate: 60000 } }": [1, "단위가 초라서 60000이면 16시간이 넘게 옛 상품을 보여 줘요."],
          "res.ok": [2, "조건이 거꾸로라 잘 받아 왔을 때 오류 화면이 나와요."],
          "res.json()": [3, "기다리지 않아서 items가 비어 있고, map을 부르는 줄에서 멈춰요."],
        },
        checks: [
          { name: "주소의 검색어로 찾기", given: "/products?q=원두 열기", want: "원두 상품만 나와요", blanks: [0] },
          { name: "다음 쪽 링크", given: "/products?q=원두&page=2 열기", want: "원두의 3쪽으로 가요", blanks: [0] },
          { name: "1분에 한 번만 물어보기", given: "1분 안에 세 번 열고, 2분 뒤에 다시 열기", want: "상품 서버에 두 번만 물어봐요", blanks: [1] },
          { name: "실패하면 오류 화면", given: "상품 서버가 500으로 답함", want: "error.tsx 화면이 나와요", blanks: [2] },
          { name: "받은 상품 그리기", given: "상품 서버가 상품 두 개를 보냄", want: "두 상품의 이름이 나와요", blanks: [2, 3] },
        ],
        hints: [
          "지금 Next.js에서 searchParams와 params는 Promise예요. 값을 꺼내기 전에 기다려야 해요.",
          "fetch는 404나 500을 받아도 예외를 던지지 않아요. ok를 직접 확인해야 해요.",
        ],
      },
      {
        say: "추천 상품도 아래에 넣었는데, 상품 서버가 느린 날에는 화면이 한참 하얗게 있어요. 제목이라도 먼저 보이고, 검색 결과와 추천은 준비되는 대로 나오게 해 주세요. 다른 말로 다시 찾으면 찾는 중이라는 말도 다시 보여야 해요. 추천이 실패해도 검색 결과는 보여야 하고요.",
        code: `import { Suspense } from "react";

type Props = { searchParams: Promise<{ q?: string }> };
type Result = { items: { id: number; name: string }[] };

export default async function ProductsPage({ searchParams }: Props) {
  const { q = "" } = await searchParams;
  return (
    <main>
      <h1>상품 검색</h1>
      <Suspense @@0@@ fallback={<p>상품을 찾는 중이에요</p>}>
        @@1@@
      </Suspense>
      <Suspense fallback={<p>추천을 고르는 중이에요</p>}>
        <Picks />
      </Suspense>
    </main>
  );
}

async function getProducts(path: string): Promise<Result> {
  const res = await fetch(\`https://api.shop.test\${path}\`, { next: { revalidate: 60 } });
  if (!res.ok) throw new Error("상품을 불러오지 못했어요");
  return res.json();
}

async function Products({ q }: { q: string }) {
  const { items } = await getProducts(\`/products?\${new URLSearchParams({ q })}\`);
  return <List items={items} />;
}

async function Picks() {
  let items: Result["items"];
  try {
    const [best, fresh] = @@2@@;
    items = [...best.items, ...fresh.items];
  } catch {
    @@3@@;
  }
  return <List items={items} />;
}

function List({ items }: Result) {
  return (
    <ul>
      {items.map((item) => (
        <li key={item.id}>{item.name}</li>
      ))}
    </ul>
  );
}`,
        answers: ["key={q}", "<Products q={q} />", 'await Promise.all([getProducts("/best"), getProducts("/new")])', "return null"],
        wrong: {
          'key="products"': [0, "key가 늘 같아서, 다시 찾는 동안 앞의 검색 결과가 그대로 남아 있어요."],
          "{await Products({ q })}": [1, "페이지가 여기서 기다려서, 상품이 올 때까지 제목도 나오지 않아요."],
          '[await getProducts("/best"), await getProducts("/new")]': [2, "하나를 다 받은 뒤에야 다음을 받아서 두 배로 걸려요."],
          'throw new Error("추천 실패")': [3, "추천이 실패했을 뿐인데 페이지 전체가 오류 화면으로 바뀌어요."],
        },
        checks: [
          { name: "제목부터 보여 주기", given: "상품 서버가 3초 걸림", want: "제목과 '상품을 찾는 중이에요'가 먼저 나와요", blanks: [1] },
          { name: "다시 찾으면 찾는 중 보여 주기", given: "원두를 찾은 화면에서 컵으로 다시 찾기", want: "'상품을 찾는 중이에요'가 다시 나와요", blanks: [0, 1] },
          { name: "추천은 한꺼번에 받기", given: "인기 상품 2초, 새 상품 2초", want: "2초 뒤에 추천이 나와요", blanks: [2] },
          { name: "추천이 실패해도 검색은 보이기", given: "인기 상품 요청이 500으로 답함", want: "추천만 빠지고 검색 결과가 나와요", blanks: [3] },
        ],
        hints: [
          "Suspense는 안쪽 컴포넌트가 기다리는 동안만 fallback을 보여 줘요. 페이지에서 직접 기다리면 소용이 없어요.",
          "key가 바뀌면 React는 그 부분을 새것으로 보고 처음부터 다시 그려요.",
        ],
      },
    ],
    outro: "상품 서버가 느린 날에도 화면이 하얗게 멈추지 않아요. 검색 링크를 그대로 보내는 손님도 늘었어요.",
    review: [
      ["검색 상태는 주소에", "검색어와 쪽 번호를 주소에 두면 새로고침, 뒤로 가기, 공유가 모두 됩니다."],
      ["기다리는 곳을 안쪽으로", "느린 요청을 작은 컴포넌트로 옮기고 Suspense로 감싸면 나머지는 먼저 나옵니다."],
      ["꼭 필요한 것과 아닌 것", "검색은 실패를 알리고, 추천은 조용히 빠집니다. 실패를 다루는 방법이 중요도에 따라 다릅니다."],
    ],
  }),
  compared({
    title: "배송 상태 받는 API",
    file: "app/api/orders/[id]/route.ts",
    stages: [
      {
        say: "배송 업체가 우리 서버로 배송 상태를 보내 주기로 했어요. /api/orders/7 주소에 PATCH로 { \"state\": \"배송 중\" }을 보내요. 아무나 바꾸면 안 되니 약속한 비밀 키를 확인해 주세요. 없는 주문이면 404, 이상한 상태면 400으로 답해 주세요.",
        code: `import { db } from "@/lib/db";

const STATES = ["출고", "배송 중", "배송 완료"];

type Context = { params: Promise<{ id: string }> };

export async function @@0@@(request: Request, { params }: Context) {
  if (request.headers.get("authorization") !== \`Bearer \${@@1@@}\`) {
    return Response.json({ error: "키가 달라요" }, { status: 401 });
  }

  const { id } = @@2@@;
  const { state } = @@3@@;
  if (!STATES.includes(state)) {
    return Response.json({ error: "모르는 상태예요" }, { status: 400 });
  }

  const order = await db.order.find(id);
  if (!order) {
    return Response.json({ error: "없는 주문이에요" }, @@4@@);
  }

  await db.order.update(id, { state });
  return Response.json({ id, state });
}`,
        answers: ["PATCH", "process.env.DELIVERY_KEY", "await params", "await request.json()", "{ status: 404 }"],
        wrong: {
          POST: [0, "파일에 PATCH 함수가 없어서 배송 업체는 405 응답만 받아요."],
          "process.env.NEXT_PUBLIC_DELIVERY_KEY": [1, "이름이 달라 약속한 키를 읽지 못해요. NEXT_PUBLIC_을 붙인 값은 브라우저 코드에도 들어가니 비밀 키에 쓰면 안 돼요."],
          params: [2, "params는 Promise라 기다리지 않으면 id가 undefined예요. 있는 주문도 찾지 못해요."],
          "request.body": [3, "body는 아직 읽지 않은 데이터예요. state가 없어서 모든 요청에 400으로 답해요."],
          "{ status: 200 }": [4, "성공했다는 뜻이라, 배송 업체는 없는 주문인 줄 모르고 넘어가요."],
        },
        checks: [
          { name: "PATCH 요청 받기", given: "PATCH /api/orders/7", want: "이 함수가 요청을 받아요", blanks: [0] },
          { name: "비밀 키 확인하기", given: "약속한 키를 넣어 보냄", want: "맞는 키로 알아봐요", blanks: [0, 1] },
          { name: "주소의 주문 번호 읽기", given: "/api/orders/7에 '배송 중'을 보냄", want: "7번 주문을 찾아요", blanks: [2] },
          { name: "상태 저장하기", given: '{ "state": "배송 중" }을 보냄', want: "200, 배송 중으로 바뀌어요", blanks: [2, 3] },
          { name: "없는 주문 알려 주기", given: "/api/orders/999에 '배송 중'을 보냄", want: "404로 답해요", blanks: [3, 4] },
        ],
        hints: [
          "route.ts에서는 함수 이름이 곧 요청 방식이에요.",
          "서버에서만 읽는 값에는 NEXT_PUBLIC_을 붙이지 않아요.",
        ],
      },
      {
        say: "잘 쓰고 있어요. 그런데 같은 알림이 두 번 올 때가 있어서 손님에게 문자가 두 통 갔어요. 상태가 바뀔 때만 보내 주세요. 문자 회사가 느려서 배송 업체가 기다리다 끊기도 하니, 답은 먼저 해 주세요. 상태가 바뀌면 손님의 주문 화면도 새로 보여야 하고, 깨진 내용이 오면 500 말고 400으로 답해 주세요.",
        code: `import { revalidatePath } from "next/cache";
import { after } from "next/server";
import { db } from "@/lib/db";
import { sendText } from "@/lib/text";

const STATES = ["출고", "배송 중", "배송 완료"];

type Context = { params: Promise<{ id: string }> };

export async function PATCH(request: Request, { params }: Context) {
  if (request.headers.get("authorization") !== \`Bearer \${process.env.DELIVERY_KEY}\`) {
    return Response.json({ error: "키가 달라요" }, { status: 401 });
  }

  const { id } = await params;
  const body = @@0@@;
  const state = body?.state;
  if (!STATES.includes(state)) {
    return Response.json({ error: "모르는 상태예요" }, { status: 400 });
  }

  const order = await db.order.find(id);
  if (!order) {
    return Response.json({ error: "없는 주문이에요" }, { status: 404 });
  }
  if (@@1@@) return Response.json({ id, state });

  await db.order.update(id, { state });
  @@2@@;
  @@3@@;
  return Response.json({ id, state });
}`,
        answers: ["await request.json().catch(() => null)", "order.state === state", "revalidatePath(`/orders/${id}`)", "after(() => sendText(order.phone, state))"],
        wrong: {
          "await request.json()": [0, "JSON이 깨져 있으면 여기서 예외가 나서 500으로 답해요."],
          "order.state !== state": [1, "조건이 거꾸로라, 상태가 바뀌었을 때 저장도 문자도 없이 끝나요."],
          "redirect(`/orders/${id}`)": [2, "배송 업체의 요청을 주문 화면으로 보내 버려요. 손님의 화면은 새로 만들어지지 않아요."],
          "await sendText(order.phone, state)": [3, "문자를 다 보낼 때까지 답을 못 해서 배송 업체가 또 기다려요."],
        },
        checks: [
          { name: "깨진 내용에 400으로 답하기", given: "내용으로 '{state:'를 보냄", want: "400으로 답해요", blanks: [0] },
          { name: "같은 알림에는 문자 안 보내기", given: "'배송 중'을 두 번 보냄", want: "문자는 한 통만 가요", blanks: [1] },
          { name: "주문 화면 새로 만들기", given: "출고에서 '배송 중'으로 바뀜", want: "/orders/7을 다시 열면 '배송 중'이 보여요", blanks: [1, 2] },
          { name: "답부터 하기", given: "문자 보내기가 3초 걸림", want: "3초를 기다리지 않고 답해요", blanks: [3] },
        ],
        hints: [
          "같은 요청이 두 번 와도 결과가 한 번과 같아야 해요. 이미 그 상태면 할 일이 없어요.",
          "after에 넘긴 일은 응답을 보낸 뒤에 해요.",
        ],
      },
    ],
    outro: "문자가 두 번 갔다는 문의가 없어졌어요. 배송 업체도 응답이 빨라졌대요.",
    review: [
      ["먼저 확인하고 나중에 바꾸기", "키, 내용, 주문을 차례로 확인한 뒤에만 저장해서 잘못된 요청이 자료를 건드리지 않습니다."],
      ["두 번 와도 괜찮게", "다른 회사가 보내는 알림은 같은 것이 또 올 수 있어서, 이미 처리했는지부터 봅니다."],
      ["답과 뒷일 나누기", "상대가 기다릴 필요 없는 일은 after로 미루면 응답이 빨라집니다."],
    ],
  }),
  compared({
    title: "빠르고 공유하기 좋은 상품 화면",
    file: "app/products/[id]/page.tsx",
    stages: [
      {
        say: "상품 화면을 열 때마다 DB에 물어보니 느리고 비용도 커요. 상품 정보는 거의 안 바뀌니 몇 시간 저장해 두고 써 주세요. 대신 관리자가 상품 하나를 고치면 그 상품만 새로 만들 수 있어야 해요. 없는 상품이면 404 화면이 나와야 하고요.",
        code: `import { cacheLife, cacheTag } from "next/cache";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";

type Props = { params: Promise<{ id: string }> };

async function getProduct(id: string) {
  @@0@@;
  @@1@@;
  @@2@@;
  return db.product.find(id);
}

export async function generateStaticParams() {
  const best = await db.product.best();
  return best.map(({ id }) => ({ id }));
}

export default async function ProductPage({ params }: Props) {
  const { id } = await params;
  const product = await getProduct(id);
  if (!product) @@3@@;

  return (
    <main>
      <h1>{product.name}</h1>
      <p>{product.price.toLocaleString("ko-KR")}원</p>
    </main>
  );
}`,
        answers: ['"use cache"', 'cacheLife("hours")', "cacheTag(`product-${id}`)", "notFound()"],
        wrong: {
          '"use server"': [0, "브라우저에서 부를 수 있는 서버 함수를 만드는 표시예요. cacheLife는 저장하는 함수 안에서만 쓸 수 있어서 오류가 나요."],
          'cacheLife("hour")': [1, "정해진 이름에 hour가 없어서 오류가 나요. hours처럼 s가 붙은 이름이에요."],
          'cacheTag("product")': [2, "모든 상품이 같은 이름표를 달아서, 고친 상품 하나만 골라 비울 수 없어요."],
          "return null": [3, "빈 화면이 나와서 손님은 고장 난 줄 알아요. 404 화면이 나오지 않아요."],
        },
        checks: [
          { name: "저장해 둔 상품 쓰기", given: "/products/7을 잇달아 세 번 열기", want: "DB에는 한 번만 물어봐요", blanks: [0, 1] },
          { name: "몇 시간 동안 저장하기", given: "npm run build", want: "오류 없이 시간 단위로 저장해요", blanks: [1] },
          { name: "고친 상품만 새로 만들기", given: 'revalidateTag("product-7", "max")를 부름', want: "7번 상품만 새로 가져와요", blanks: [2] },
          { name: "없는 상품은 404", given: "/products/999 열기", want: "404 화면이 나와요", blanks: [3] },
        ],
        hints: [
          "저장할 함수의 첫 줄에 표시를 적고, 얼마나 둘지와 이름표를 이어서 적어요.",
          "이름표에 번호를 넣으면 상품마다 따로 비울 수 있어요.",
        ],
      },
      {
        say: "메신저에 링크를 보내면 상품 이름과 사진이 보이면 좋겠어요. 그것 때문에 DB에 한 번 더 묻지는 말아 주세요. 큰 사진은 화면이 열리자마자 받게 하고요. 남은 수량은 저장해 둔 값 말고 열 때마다 진짜 재고여야 하는데, 그것 때문에 다른 부분이 늦어지면 안 돼요.",
        code: `import type { Metadata } from "next";
import { cacheLife, cacheTag } from "next/cache";
import Image from "next/image";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { Suspense } from "react";
import { db } from "@/lib/db";

type Props = { params: Promise<{ id: string }> };

async function getProduct(id: string) {
  "use cache";
  cacheLife("hours");
  cacheTag(\`product-\${id}\`);
  return db.product.find(id);
}

export async function generateStaticParams() {
  const best = await db.product.best();
  return best.map(({ id }) => ({ id }));
}

export async function @@0@@({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const product = @@1@@;
  if (!product) return {};
  return { title: product.name, openGraph: { images: [product.photo] } };
}

export default async function ProductPage({ params }: Props) {
  const { id } = await params;
  const product = await getProduct(id);
  if (!product) notFound();

  return (
    <main>
      <Image src={product.photo} alt={product.name} width={800} height={600} @@2@@ />
      <h1>{product.name}</h1>
      <p>{product.price.toLocaleString("ko-KR")}원</p>
      @@3@@
    </main>
  );
}

async function Stock({ id }: { id: string }) {
  @@4@@;
  const left = await db.stock.count(id);
  return <p>{left > 0 ? \`\${left}개 남았어요\` : "다 팔렸어요"}</p>;
}`,
        answers: ["generateMetadata", "await getProduct(id)", "preload", "<Suspense fallback={<p>재고를 확인하는 중이에요</p>}><Stock id={id} /></Suspense>", "await connection()"],
        wrong: {
          metadata: [0, "metadata는 늘 같은 값을 적는 이름이라, 함수를 넣으면 빌드에서 오류가 나요."],
          "await db.product.find(id)": [1, "저장해 둔 상품을 두고 DB에 다시 물어봐요."],
          'loading="lazy"': [2, "사진 자리가 화면에 보일 때가 되어서야 받기 시작해서 큰 사진이 늦게 나와요."],
          "<Stock id={id} />": [3, "재고를 다 셀 때까지 보여 줄 것이 없어서, 페이지를 미리 만들지 못하고 빌드에서 오류가 나요."],
          '"use cache"': [4, "재고까지 저장해 버려서, 다 팔린 뒤에도 남았다고 나와요."],
        },
        checks: [
          { name: "상품마다 다른 제목과 사진", given: "/products/7 링크를 메신저에 보냄", want: "7번 상품의 이름과 사진이 보여요", blanks: [0] },
          { name: "DB에 다시 묻지 않기", given: "제목과 화면이 같은 상품을 씀", want: "저장해 둔 상품을 함께 써요", blanks: [1] },
          { name: "큰 사진 먼저 받기", given: "/products/7 열기", want: "HTML의 head에 사진을 미리 받으라는 표시가 있어요", blanks: [2] },
          { name: "재고만 나중에 보여 주기", given: "재고 세기가 2초 걸림", want: "이름과 가격이 먼저 나와요", blanks: [3] },
          { name: "열 때마다 진짜 재고", given: "3개 남았을 때 열고, 다 팔린 뒤 다시 열기", want: "'다 팔렸어요'로 바뀌어요", blanks: [4] },
        ],
        hints: [
          "주소마다 다른 제목은 함수로 만들고, 늘 같은 제목은 값으로 적어요.",
          "connection()을 기다리면 그 아래는 손님이 실제로 열 때 실행돼요.",
          "미리 만들 수 없는 부분은 Suspense로 감싸서, 기다리는 동안 보여 줄 것을 정해요.",
        ],
      },
    ],
    outro: "메신저에서 상품 사진이 보이니까 누르는 분이 많아졌어요. 다 팔린 상품을 주문하는 일도 없어졌고요.",
    review: [
      ["저장할 것과 아닌 것 나누기", "잘 안 바뀌는 상품은 몇 시간 저장하고, 계속 바뀌는 재고는 열 때마다 셉니다."],
      ["번호가 든 이름표", "product-7처럼 이름표를 나누면 고친 상품만 새로 만들 수 있습니다."],
      ["같은 함수를 함께 쓰기", "제목과 화면이 getProduct 하나를 같이 써서, 저장한 결과를 나눠 씁니다."],
    ],
  }),
];
