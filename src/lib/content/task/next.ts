import { b, m, p, q, w, x, type Task } from "../q";

/** 실무 과제: 단계마다 하나 */
export const nextTasks: (Task | undefined)[] = [
  // 1단계 페이지와 링크
  {
    title: "회사 소개 페이지 추가",
    brief: m("대표", "홈페이지에 회사 소개 페이지를 넣어 주세요. 주소는 /about이고, 모든 페이지 위에 메뉴가 보이면 좋겠어요."),
    steps: [
      {
        item: p(
          "/about 페이지를 어떻게 만드는 게 좋을까요?",
          [
            w("about 폴더에 page 파일을 둔다", "app/about/page.tsx", "폴더 이름이 곧 주소가 됩니다. 따로 등록할 것이 없어요."),
            w("첫 페이지에서 주소를 보고 나눈다", 'if (path === "/about") return <About />', "페이지가 늘수록 첫 페이지가 뒤엉키고, 제목 같은 정보도 나누기 어렵습니다."),
            w("html 파일을 따로 올린다", "public/about.html", "메뉴와 스타일을 함께 쓰지 못해 따로 관리해야 합니다."),
          ],
          "App Router에서는 폴더 구조가 주소 구조입니다.",
        ),
      },
      {
        file: "app/about/page.tsx",
        item: b(
          "소개 페이지 컴포넌트를 만들어 내보내세요",
          "export default function¦ AboutPage()¦ {¦\n  return <h1>우리 회사는요</h1>;¦\n}",
          ["export function", "=>", "<AboutPage />"],
          "page 파일은 컴포넌트를 default로 내보내야 합니다.",
        ),
      },
      {
        say: m("대표", "메뉴는 어느 페이지에서나 똑같아야 해요."),
        item: p(
          "메뉴를 어디에 두는 게 좋을까요?",
          [
            w("layout에 한 번 둔다", "app/layout.tsx", "모든 페이지를 감싸고, 페이지를 옮겨도 메뉴는 다시 그려지지 않습니다."),
            w("페이지마다 넣는다", "app/about/page.tsx, app/page.tsx ...", "새 페이지를 만들 때마다 메뉴를 빠뜨릴 수 있습니다."),
            w("첫 페이지에만 둔다", "app/page.tsx", "소개 페이지에 들어가면 메뉴가 사라집니다."),
          ],
          "여러 페이지가 함께 쓰는 틀은 layout에 두세요.",
        ),
      },
      {
        file: "app/layout.tsx",
        item: q(
          "메뉴 아래에 지금 페이지가 보이게 하세요",
          "export default function RootLayout({ @@0@@ }) {\n  return (\n    <html lang=\"ko\">\n      <body>\n        <nav>메뉴</nav>\n        {children}\n      </@@1@@>\n    </html>\n  );\n}",
          ["children", "body"],
          ["children", "body", "page", "head"],
          "지금 주소의 page가 children 자리에 들어옵니다.",
        ),
      },
      {
        say: m("QA 담당", "메뉴에서 '소개'를 누르면 화면이 하얘졌다가 전체가 새로고침돼요."),
        file: "app/menu.tsx",
        item: x(
          "페이지를 통째로 다시 불러오게 만든 줄을 찾으세요",
          'import Link from "next/link";\n\nconst Menu = () => (\n  <nav>\n    <Link href="/">홈</Link>\n¦    <a href="/about">소개</a>\n  </nav>\n);',
          '<Link href="/about">소개</Link>',
          "사이트 안에서 옮겨 다닐 때는 Link를 쓰세요. 바뀌는 부분만 새로 그리고, 미리 불러오기도 합니다.",
        ),
      },
      {
        say: m("마케팅 담당", "검색 결과에 '회사 소개'라고 나오면 좋겠어요."),
        file: "app/about/page.tsx",
        item: q(
          "소개 페이지의 제목을 정하세요",
          'export const @@0@@ = { @@1@@: "회사 소개" };',
          ["metadata", "title"],
          ["metadata", "title", "head", "name"],
          "page나 layout에서 metadata를 내보내면 Next.js가 <title>을 만들어 줍니다.",
        ),
      },
    ],
    code: `// app/layout.tsx
import Link from "next/link";

export default function RootLayout({ children }) {
  return (
    <html lang="ko">
      <body>
        <nav>
          <Link href="/">홈</Link>
          <Link href="/about">소개</Link>
        </nav>
        {children}
      </body>
    </html>
  );
}

// app/about/page.tsx
export const metadata = { title: "회사 소개" };

export default function AboutPage() {
  return <h1>우리 회사는요</h1>;
}`,
    outro: m("대표", "링크를 바로 거래처에 보냈어요. 다음에는 채용 페이지도 부탁해요!"),
  },
  // 2단계 동적 경로와 클라이언트 컴포넌트
  {
    title: "상품 상세 페이지",
    brief: m("팀장", "상품을 누르면 상세 화면이 나오게 해 주세요. 상품은 3,000개이고, 하트를 누르는 기능도 필요해요."),
    steps: [
      {
        item: p(
          "상품 3,000개의 페이지를 어떻게 만드는 게 좋을까요?",
          [
            w("[id] 폴더 하나로 만든다", "app/products/[id]/page.tsx", "파일 하나가 모든 상품을 맡고, 상품이 늘어도 고칠 것이 없습니다."),
            w("상품마다 폴더를 만든다", "app/products/1/page.tsx", "3,000개를 만들고 상품이 늘 때마다 배포해야 합니다."),
            w("한 페이지에 모두 넣고 숨긴다", "display: none", "하나를 보려고 3,000개를 모두 내려받습니다."),
          ],
          "바뀌는 부분은 [ ]로 감싼 폴더 이름이 받습니다.",
        ),
      },
      {
        file: "app/products/[id]/page.tsx",
        item: q(
          "주소에서 상품 id를 꺼내세요",
          "export default async function ProductPage({ @@0@@ }) {\n  const { id } = @@1@@ params;\n  return <p>{id}</p>;\n}",
          ["params", "await"],
          ["params", "await", "query", "use", "new"],
          "params는 Promise라서 await로 기다린 뒤 꺼냅니다.",
        ),
      },
      {
        item: p(
          "없는 상품의 주소로 들어오면 어떻게 하는 게 좋을까요?",
          [
            w("찾을 수 없다고 알린다", "notFound();", "사람에게는 안내 화면이 나오고, 검색 엔진도 없는 페이지로 압니다."),
            w("말없이 첫 화면으로 보낸다", 'redirect("/");', "왜 옮겨졌는지 몰라 같은 링크를 또 누르게 됩니다."),
            w("빈 상품을 보여 준다", "<h1>{product?.name}</h1>", "제목 없는 빈 화면이 검색 결과에도 올라갑니다."),
          ],
          "없는 것은 없다고 분명히 알려 주세요.",
        ),
      },
      {
        file: "app/products/[id]/page.tsx",
        item: b(
          "상품을 불러오고, 없으면 404 화면을 보여 주세요",
          "const product =¦ await¦ getProduct(¦id¦);¦\nif (!product)¦ notFound();",
          ["if (product)", "return null;", "params"],
          "notFound()는 그 자리에서 멈추므로 아래에서는 상품이 꼭 있습니다.",
        ),
      },
      {
        say: m("동료 개발자", "하트 버튼을 넣었더니 빌드가 안 돼요!"),
        file: "app/products/[id]/like-button.tsx",
        item: x(
          "버튼이 화면에서 움직이지 못하게 만든 줄을 찾으세요",
          '¦"use server";\nimport { useState } from "react";\n\nexport function LikeButton() {\n  const [liked, setLiked] = useState(false);\n  return <button onClick={() => setLiked(!liked)}>{liked ? "♥" : "♡"}</button>;\n}',
          '"use client";',
          '"use server"는 서버 액션 파일에 씁니다. useState와 onClick은 브라우저에서 움직이니 "use client"가 필요해요.',
        ),
      },
      {
        say: m("동료 개발자", "그럼 상세 페이지 전체에 \"use client\"를 붙일까요?"),
        item: p(
          "하트 기능이 있는 페이지를 어떻게 나누는 게 좋을까요?",
          [
            w("버튼만 클라이언트로 둔다", "<h1>...</h1>\n<LikeButton />", "상품은 서버에서 바로 그려지고, 브라우저는 버튼 코드만 받습니다."),
            w("페이지 전체를 클라이언트로 둔다", '"use client"; // page.tsx', "페이지에서 서버 데이터를 바로 읽지 못하고, 받는 코드도 늘어납니다."),
            w("하트를 누를 때마다 새로고침한다", "location.reload()", "누를 때마다 화면이 깜빡이고 처음부터 다시 불러옵니다."),
          ],
          '"use client"는 꼭 필요한 가장 작은 곳에 붙이세요.',
        ),
      },
    ],
    code: `// app/products/[id]/like-button.tsx
"use client";
import { useState } from "react";

export function LikeButton() {
  const [liked, setLiked] = useState(false);
  return <button onClick={() => setLiked(!liked)}>{liked ? "♥" : "♡"}</button>;
}

// app/products/[id]/page.tsx
import { notFound } from "next/navigation";
import { getProduct } from "@/lib/products";
import { LikeButton } from "./like-button";

export default async function ProductPage({ params }) {
  const { id } = await params;
  const product = await getProduct(id);
  if (!product) notFound();

  return (
    <main>
      <h1>{product.name}</h1>
      <LikeButton />
    </main>
  );
}`,
    outro: m("팀장", "3,000개가 한 번에 열리네요. 하트는 다음 주에 저장까지 붙여 봐요."),
  },
  // 3단계 데이터와 로딩
  {
    title: "느린 첫 화면 고치기",
    brief: m("팀장", "첫 화면이 뜨는 데 4초나 걸려요. 추천 상품을 계산하는 게 느린데, 공지와 행사까지 같이 늦게 떠요."),
    steps: [
      {
        item: p(
          "느린 추천 때문에 전체가 늦는 문제를 어떻게 푸는 게 좋을까요?",
          [
            w("추천만 나중에 보여 준다", "<Suspense fallback={...}>\n  <Recommend />\n</Suspense>", "공지와 행사는 바로 보이고, 추천은 준비되면 채워집니다."),
            w("전체 로딩 화면을 보여 준다", "불러오는 중...", "4초 동안 아무것도 못 보는 건 그대로입니다."),
            w("추천을 없앤다", "// <Recommend />", "빨라지지만 필요한 기능이 사라집니다."),
          ],
          "느린 것이 빠른 것을 붙잡지 않게 나누세요.",
        ),
      },
      {
        item: b(
          "추천이 준비될 때까지 안내 문구를 보여 주세요",
          "<Suspense¦ fallback={¦<p>추천을 고르는 중</p>¦}>¦\n  <Recommend items={items} />¦\n</Suspense>",
          ["loading={", "</Recommend>", "<Loading>"],
          "안의 컴포넌트가 기다리는 동안 fallback이 대신 보입니다.",
        ),
      },
      {
        say: m("QA 담당", "Suspense를 넣었는데도 여전히 전부 4초 뒤에 떠요!"),
        item: x(
          "페이지 전체를 기다리게 만든 줄을 찾으세요",
          "export default async function HomePage() {\n¦  const items = await getRecommend();\n  return (\n    <Suspense fallback={<p>추천을 고르는 중</p>}>\n      <Recommend items={items} />\n    </Suspense>\n  );\n}",
          "const items = getRecommend();",
          "페이지에서 await하면 Suspense에 닿기도 전에 멈춥니다. 약속(Promise)만 넘기고 안에서 기다리세요.",
        ),
      },
      {
        item: q(
          "넘겨받은 추천을 이 컴포넌트 안에서 기다리세요",
          "@@0@@ function Recommend({ items }) {\n  const list = @@1@@ items;\n  return <ul>{list.map((i) => <li key={i.id}>{i.name}</li>)}</ul>;\n}",
          ["async", "await"],
          ["async", "await", "use client", "Suspense"],
          "서버 컴포넌트는 async 함수로 만들 수 있습니다. 여기서 기다리면 바깥 Suspense가 알아챕니다.",
        ),
      },
      {
        say: m("팀장", "공지와 행사도 각각 0.5초씩, 합쳐서 1초가 걸려요."),
        item: p(
          "서로 상관없는 공지와 행사를 어떻게 불러오는 게 좋을까요?",
          [
            w("동시에 불러온다", "await Promise.all([getNotice(), getEvents()])", "둘 중 오래 걸리는 0.5초만 기다리면 됩니다."),
            w("차례로 불러온다", "await getNotice();\nawait getEvents();", "앞의 것이 끝나야 뒤의 것이 시작돼 시간이 더해집니다."),
            w("기다리지 않고 바로 쓴다", "const notice = getNotice();\nnotice.title", "아직 Promise라서 title이 undefined입니다."),
          ],
          "앞의 결과가 필요 없는 요청은 함께 시작하세요.",
        ),
      },
      {
        item: q(
          "공지와 행사를 동시에 불러와 나눠 담으세요",
          "const [notice, events] = await Promise.@@0@@([\n  getNotice(),\n  @@1@@,\n]);",
          ["all", "getEvents()"],
          ["all", "getEvents()", "any", "await getEvents()"],
          "배열 안에서 await를 쓰면 다시 차례로 기다리게 되니 넣지 마세요.",
        ),
      },
    ],
    code: `// app/page.tsx
import { Suspense } from "react";
import { getEvents, getNotice, getRecommend } from "@/lib/home";

async function Recommend({ items }) {
  const list = await items;
  return <ul>{list.map((i) => <li key={i.id}>{i.name}</li>)}</ul>;
}

export default async function HomePage() {
  const items = getRecommend();
  const [notice, events] = await Promise.all([
    getNotice(),
    getEvents(),
  ]);

  return (
    <main>
      <h1>{notice.title}</h1>
      <p>진행 중인 행사 {events.length}개</p>
      <Suspense fallback={<p>추천을 고르는 중</p>}>
        <Recommend items={items} />
      </Suspense>
    </main>
  );
}`,
    outro: m("팀장", "4초 걸리던 화면이 0.5초 만에 떠요. 체감이 완전히 달라요!"),
  },
  // 4단계 서버 액션과 폼
  {
    title: "문의 남기기",
    brief: m("CS 담당", "고객이 홈페이지에서 문의를 남길 수 있게 해 주세요. 빈 문의나 똑같은 문의가 두 번 오는 일은 없었으면 해요."),
    steps: [
      {
        item: p(
          "문의를 어떻게 저장하는 게 좋을까요?",
          [
            w("서버 액션으로 보낸다", "<form action={action}>", "저장은 서버에서만 일어나고, 따로 API 주소를 만들지 않아도 됩니다."),
            w("브라우저에서 DB에 바로 쓴다", "new Client(DATABASE_URL)", "DB 비밀번호가 모든 방문자에게 드러납니다."),
            w("주소에 담아 보낸다", "/inquiry?message=...", "문의 내용이 주소와 방문 기록, 서버 로그에 그대로 남습니다."),
          ],
          "데이터를 바꾸는 일은 서버에 맡기세요.",
        ),
      },
      {
        file: "app/inquiry/actions.ts",
        item: q(
          "서버에서 실행되는 파일로 만들고 내용을 꺼내세요",
          '@@0@@;\n\nexport async function sendInquiry(prev, formData) {\n  const message = String(formData.@@1@@("message") ?? "").trim();\n}',
          ['"use server"', "get"],
          ['"use server"', "get", '"use client"', "find"],
          "formData.get은 입력칸의 name으로 값을 찾습니다. 없으면 null이라 빈 글자로 바꿔요.",
        ),
      },
      {
        item: p(
          "빈 문의를 어디에서 막는 게 좋을까요?",
          [
            w("서버에서 꼭 확인한다", 'if (!message) return { text: "내용을 써 주세요" };', "어떤 방법으로 보내도 막힙니다. 화면에서도 막으면 더 친절해요."),
            w("입력칸에서만 막는다", "<textarea required />", "공백만 써도 통과하고, 브라우저를 거치지 않은 요청은 막지 못합니다."),
            w("저장한 뒤 나중에 지운다", "DELETE ... WHERE message = ''", "담당자는 이미 빈 문의 알림을 받은 뒤입니다."),
          ],
          "화면의 검사는 친절, 서버의 검사는 안전을 위한 것입니다.",
        ),
      },
      {
        file: "app/inquiry/actions.ts",
        item: b(
          "내용이 없으면 안내를 돌려주고, 있으면 저장하세요",
          'if (!message)¦ {¦\n  return { text: "내용을 써 주세요" };¦\n}¦\nawait¦ saveInquiry(message);',
          ["if (message)", "throw", "saveInquiry(formData);"],
          "먼저 돌려보내면 그 아래에서는 내용이 꼭 있습니다.",
        ),
      },
      {
        say: m("CS 담당", "내용을 썼는데도 자꾸 '내용을 써 주세요'라고 나와요!"),
        file: "app/inquiry/form.tsx",
        item: x(
          "서버가 내용을 찾지 못하게 만든 줄을 찾으세요",
          '// 서버: formData.get("message")\n<form action={action}>\n  <label htmlFor="message">문의 내용</label>\n¦  <textarea id="message" name="content" />\n  <button>보내기</button>\n  <p>{state.text}</p>\n</form>',
          '<textarea id="message" name="message" />',
          "formData에는 id가 아니라 name으로 담깁니다. 양쪽 이름이 같아야 해요.",
        ),
      },
      {
        say: m("CS 담당", "보내기를 두 번 눌러 똑같은 문의가 두 개씩 와요."),
        file: "app/inquiry/form.tsx",
        item: q(
          "보내는 동안에는 버튼을 누를 수 없게 하세요",
          'const [state, action, pending] = @@0@@(sendInquiry, { text: "" });\n\n<button @@1@@={pending}>보내기</button>',
          ["useActionState", "disabled"],
          ["useActionState", "disabled", "useState", "hidden"],
          "useActionState는 결과, 폼에 넣을 액션, 보내는 중인지를 함께 알려 줍니다.",
        ),
      },
    ],
    code: `// app/inquiry/actions.ts
"use server";
import { saveInquiry } from "@/lib/inquiry";

export async function sendInquiry(prev, formData) {
  const message = String(formData.get("message") ?? "").trim();
  if (!message) {
    return { text: "내용을 써 주세요" };
  }
  await saveInquiry(message);
  return { text: "문의를 잘 받았어요" };
}

// app/inquiry/form.tsx
"use client";
import { useActionState } from "react";
import { sendInquiry } from "./actions";

export function InquiryForm() {
  const [state, action, pending] = useActionState(sendInquiry, { text: "" });
  return (
    <form action={action}>
      <label htmlFor="message">문의 내용</label>
      <textarea id="message" name="message" required />
      <button disabled={pending}>보내기</button>
      <p aria-live="polite">{state.text}</p>
    </form>
  );
}`,
    outro: m("CS 담당", "빈 문의도 중복 문의도 사라졌어요. 이제 답장에만 집중할 수 있어요!"),
  },
  // 5단계 최적화와 배포
  {
    title: "관리자 페이지 잠그기",
    brief: m("보안 담당", "/admin 주소만 알면 누구나 매출을 볼 수 있어요. 관리자만 들어오게 막아 주세요. 급해요!"),
    steps: [
      {
        item: p(
          "관리자인지를 어디에서 확인하는 게 좋을까요?",
          [
            w("서버에서 데이터를 읽기 전에", "await requireAdmin();\nconst sales = await getSales();", "관리자가 아니면 매출이 서버 밖으로 나가지 않습니다."),
            w("브라우저에서 화면이 뜬 뒤에", 'useEffect(() => { if (!isAdmin) router.push("/") })', "이미 매출이 브라우저에 도착한 뒤라 개발자 도구로 볼 수 있습니다."),
            w("메뉴만 숨긴다", "{isAdmin && <Link href=\"/admin\" />}", "주소를 직접 치면 그대로 들어갑니다. 지금 문제와 똑같아요."),
          ],
          "보안 검사는 데이터가 나가기 전에 서버에서 하세요.",
        ),
      },
      {
        file: "lib/admin.ts",
        item: b(
          "로그인 정보를 읽고, 관리자가 아니면 로그인 화면으로 보내세요",
          'const session =¦ await¦ getSession();¦\nif (¦session?.role !== "admin"¦)¦ redirect("/login");',
          ['session?.role = "admin"', "notFound(", "useSession();"],
          "로그인하지 않았으면 session이 없으니 ?.로 안전하게 꺼냅니다.",
        ),
      },
      {
        say: m("보안 담당", "로그인도 안 한 사람은 페이지를 그리기 전에 걸러 주세요."),
        file: "proxy.ts",
        item: q(
          "로그인 쿠키가 없으면 로그인 화면으로 보내세요",
          'export function proxy(request) {\n  if (!request.@@0@@.has("session")) {\n    return NextResponse.@@1@@(new URL("/login", request.url));\n  }\n}',
          ["cookies", "redirect"],
          ["cookies", "redirect", "headers", "json"],
          "proxy.ts는 페이지를 그리기 전에 실행됩니다.",
        ),
      },
      {
        say: m("QA 담당", "로그인 화면도 안 열려요. '리디렉션한 횟수가 너무 많습니다'래요!"),
        file: "proxy.ts",
        item: x(
          "로그인 화면까지 막아 버린 줄을 찾으세요",
          'export function proxy(request) {\n  if (!request.cookies.has("session")) {\n    return NextResponse.redirect(new URL("/login", request.url));\n  }\n}\n\n¦export const config = { matcher: ["/:path*"] };',
          'export const config = { matcher: ["/admin/:path*"] };',
          "/login도 검사에 걸려 다시 /login으로 보내는 일이 끝없이 이어졌습니다. 필요한 주소만 고르세요.",
        ),
      },
      {
        say: m("동료 개발자", "proxy에서 막았으니 페이지의 검사는 지워도 되죠?"),
        item: p(
          "페이지의 관리자 검사를 어떻게 하는 게 좋을까요?",
          [
            w("그대로 둔다", "await requireAdmin();", "proxy는 쿠키가 있는지만 봅니다. 일반 회원이나 가짜 쿠키는 여기서 막아야 해요."),
            w("지운다", "// await requireAdmin();", '쿠키에 session이라고 아무 값이나 넣으면 들어올 수 있습니다.'),
            w("화면에 경고만 띄운다", "<p>관리자만 보세요</p>", "부탁일 뿐 아무것도 막지 못합니다."),
          ],
          "proxy는 빠른 첫 관문이고, 진짜 확인은 데이터 가까이에서 합니다.",
        ),
      },
      {
        say: m("보안 담당", "매출 서버의 API 키는 어디에 두나요?"),
        file: "lib/sales.ts",
        item: q(
          "서버에서만 읽히는 환경 변수에서 키를 꺼내세요",
          "const key = process.@@0@@.@@1@@;",
          ["env", "SALES_API_KEY"],
          ["env", "SALES_API_KEY", "NEXT_PUBLIC_SALES_API_KEY", "config"],
          "이름이 NEXT_PUBLIC_으로 시작하면 브라우저로 보내는 코드에 값이 그대로 들어갈 수 있습니다.",
        ),
      },
    ],
    code: `// proxy.ts
import { NextResponse } from "next/server";

export function proxy(request) {
  if (!request.cookies.has("session")) {
    return NextResponse.redirect(new URL("/login", request.url));
  }
}

export const config = { matcher: ["/admin/:path*"] };

// lib/admin.ts
import { redirect } from "next/navigation";
import { getSession } from "./session";

export async function requireAdmin() {
  const session = await getSession();
  if (session?.role !== "admin") redirect("/login");
}

// app/admin/page.tsx
import { requireAdmin } from "@/lib/admin";
import { getSales } from "@/lib/sales";

export default async function AdminPage() {
  await requireAdmin();
  const sales = await getSales();
  return <h1>오늘 매출 {sales.toLocaleString()}원</h1>;
}`,
    outro: m("보안 담당", "두 겹으로 막혀 있네요. 이제 안심하고 잘 수 있겠어요."),
  },
];
