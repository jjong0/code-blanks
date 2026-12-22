import { x, type Bug } from "../q";

/** 단계마다 4개 (레슨마다 하나씩, 출력 맞히기 뒤에 나온다). 틀린 줄 맨 앞에 ¦ */
export const nextBugs: Bug[][] = [
  // 1단계 App Router 기초
  [
    x("/blog를 열면 404가 나와요", "¦// app/blog/index.tsx\nexport default function Blog() {\n  return <h1>블로그</h1>;\n}", "// app/blog/page.tsx", "App Router에서는 파일 이름이 page.tsx여야 그 주소의 화면이 됩니다."),
    x("소개 페이지로 가는 링크에서 에러가 나요", 'import Link from "next/link";\n\nexport default function Page() {\n¦  return <Link to="/about">소개</Link>;\n}', 'return <Link href="/about">소개</Link>;', "next/link는 주소를 href로 받습니다."),
    x("CSS 모듈의 card 스타일이 적용되지 않아요", 'import styles from "./card.module.css";\n\nexport default function Card() {\n¦  return <div className="styles.card">카드</div>;\n}', "  return <div className={styles.card}>카드</div>;", '따옴표로 감싸면 "styles.card"라는 글자일 뿐입니다. { }로 감싸 실제 클래스 이름을 넣으세요.'),
    x("useState를 쓰는 좋아요 버튼에서 에러가 나요", '¦"use server";\nimport { useState } from "react";\n\nexport function Like() {\n  const [n, setN] = useState(0);\n  return <button onClick={() => setN(n + 1)}>{n}</button>;\n}', '"use client";', "상태와 이벤트는 브라우저에서 동작하므로 클라이언트 컴포넌트여야 합니다."),
  ],
  // 2단계 라우팅
  [
    x("/posts/42를 열면 글 번호가 비어 있어요", "// app/posts/[id]/page.tsx\nexport default async function Page({ params }) {\n¦  const { id } = params;\n  return <p>글 {id}</p>;\n}", "const { id } = await params;", "params는 Promise입니다. await로 기다린 뒤 꺼내야 해요."),
    x("장바구니 링크를 누르면 404가 나와요", '// 페이지 파일: app/(shop)/cart/page.tsx\nimport Link from "next/link";\n\nexport default function Menu() {\n¦  return <Link href="/(shop)/cart">장바구니</Link>;\n}', '  return <Link href="/cart">장바구니</Link>;', "괄호로 감싼 폴더는 묶기만 할 뿐 주소에 나타나지 않습니다."),
    x("홈 버튼을 그릴 때 라우터가 연결되지 않았다는 에러가 나요", '"use client";\n¦import { useRouter } from "next/router";\n\nexport function GoHome() {\n  const router = useRouter();\n  return <button onClick={() => router.push("/")}>홈</button>;\n}', 'import { useRouter } from "next/navigation";', "App Router에서는 next/navigation의 useRouter를 씁니다. next/router는 예전 방식이에요."),
    x("proxy에서 보내려는데 절대 주소를 쓰라는 에러가 나요", 'import { NextResponse } from "next/server";\n\nexport function proxy(request) {\n  if (!request.cookies.has("session")) {\n¦    return NextResponse.redirect("/login");\n  }\n}', '    return NextResponse.redirect(new URL("/login", request.url));', "proxy에서는 전체 주소가 필요합니다. 요청 주소를 기준으로 new URL을 만드세요."),
  ],
  // 3단계 데이터 가져오기
  [
    x("글 목록을 기다려야 하는데 await를 쓸 수 없다는 에러가 나요", "¦export default function Page() {\n  const posts = await getPosts();\n  return <p>글 {posts.length}개</p>;\n}", "export default async function Page() {", "await는 async 함수 안에서만 쓸 수 있습니다. 서버 컴포넌트는 async로 만들 수 있어요."),
    x("검색어가 보여야 하는데 비어 있어요", "export default async function Page({ searchParams }) {\n¦  const { q } = searchParams;\n  return <p>검색어: {q}</p>;\n}", "  const { q } = await searchParams;", "searchParams는 Promise입니다. 기다린 뒤에 값을 꺼내세요."),
    x("기다리는 동안 안내가 보여야 하는데 아무것도 안 보여요", "export default function Page() {\n  return (\n¦    <Suspense loading={<p>불러오는 중</p>}>\n      <Posts />\n    </Suspense>\n  );\n}", "<Suspense fallback={<p>불러오는 중</p>}>", "Suspense가 기다리는 동안 보여 줄 화면은 fallback으로 넘깁니다."),
    x("문자열이 아니라 객체가 필요하다는 에러로 페이지가 안 열려요", '// app/blog/[slug]/page.tsx\nexport async function generateStaticParams() {\n  const posts = [{ slug: "a" }, { slug: "b" }];\n¦  return posts.map((p) => p.slug);\n}', "  return posts.map((p) => ({ slug: p.slug }));", "문자열이 아니라 폴더 이름 [slug]와 같은 키를 가진 객체를 돌려줘야 합니다."),
  ],
  // 4단계 서버 액션과 API
  [
    x("폼에서 보낸 제목이 undefined로 저장돼요", '"use server";\n\nexport async function addPost(formData: FormData) {\n¦  const title = formData.title;\n  await db.insert(title);\n}', 'const title = formData.get("title");', "FormData의 값은 점이 아니라 get(이름)으로 꺼냅니다."),
    x("글을 저장해도 /posts 목록이 예전 그대로예요", '"use server";\nimport { revalidatePath } from "next/cache";\n\nexport async function addPost(formData: FormData) {\n  await db.insert(formData.get("title"));\n¦  revalidatePath("/post");\n}', 'revalidatePath("/posts");', "주소가 정확히 맞아야 그 페이지의 캐시를 새로 만듭니다."),
    x("GET /api/hello를 열면 405 에러가 나요", "// app/api/hello/route.ts\n¦export default function handler() {\n  return Response.json({ ok: true });\n}", "export function GET() {", "route.ts는 GET, POST 같은 HTTP 메서드 이름으로 함수를 내보내야 합니다."),
    x("쿠키의 테마를 읽는데 get이 함수가 아니라는 에러가 나요", 'import { cookies } from "next/headers";\n\nexport default async function Page() {\n¦  const store = cookies();\n  return <p>{store.get("theme")?.value}</p>;\n}', "const store = await cookies();", "cookies()는 Promise를 돌려줍니다. await로 기다린 뒤 읽으세요."),
  ],
  // 5단계 실전 구성
  [
    x("브라우저에서 공개 API 주소가 undefined로 나와요", '"use client";\n\nexport function ApiInfo() {\n¦  const url = process.env.API_URL;\n  return <p>API 주소: {url}</p>;\n}', "const url = process.env.NEXT_PUBLIC_API_URL;", "브라우저에 보낼 환경 변수는 이름이 NEXT_PUBLIC_으로 시작해야 합니다. 비밀 값에는 쓰지 마세요."),
    x("글을 저장해도 캐시된 목록이 예전 그대로예요", 'async function getPosts() {\n  "use cache";\n¦  cacheTag("post");\n  return db.post.list();\n}\n\n// 저장한 뒤 실행: updateTag("posts")', '  cacheTag("posts");', "비울 때 쓰는 태그와 붙인 태그가 글자 하나까지 같아야 합니다."),
    x("고양이 사진을 보여 줘야 하는데 크기가 없다는 에러가 나요", 'import Image from "next/image";\n\nexport default function Page() {\n¦  return <Image src="/cat.png" alt="고양이" />;\n}', 'return <Image src="/cat.png" alt="고양이" width={400} height={300} />;', "주소로 넣는 이미지는 width와 height(또는 fill)가 있어야 자리를 미리 잡습니다."),
    x("글마다 탭 제목이 달라야 하는데 제목이 비어 있어요", '// app/blog/[slug]/page.tsx\nexport async function generateMetadata({ params }) {\n¦  const { slug } = params;\n  return { title: slug };\n}', "  const { slug } = await params;", "generateMetadata가 받는 params도 Promise입니다."),
  ],
];
