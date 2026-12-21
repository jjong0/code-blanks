import { q, type Language } from "./q";

export const next: Language = {
  name: "Next.js",
  ext: "tsx",
  file: "app/page.tsx",
  color: "#16171a",
  topics: "App Router부터 서버 액션까지",
  tiers: [
    {
      title: "App Router 기초",
      questions: [
        q("/blog/어떤-글 주소를 처리할 파일 경로를 완성하세요", "app/blog/[@@0@@]/@@1@@.tsx", ["slug", "page"], ["slug", "page", "index", "route", "...slug"], "대괄호 폴더는 동적 세그먼트이고, 그 안의 page.tsx가 화면이 됩니다."),
        q("모든 페이지를 감싸는 레이아웃을 완성하세요", "export default function RootLayout({ @@0@@ }) {\n  return (\n    <html>\n      <body>{children}</body>\n    </html>\n  );\n}", ["children"], ["children", "page", "props", "slot"], "레이아웃은 그 아래 페이지를 children으로 받아 감쌉니다."),
        q("페이지 이동 링크를 만드세요", 'import @@0@@ from "next/@@1@@";\n\n<Link href="/about">소개</Link>', ["Link", "link"], ["Link", "link", "router", "a", "navigation"], "next/link의 Link 컴포넌트는 미리 불러오기와 클라이언트 이동을 해 줍니다."),
        q("이 컴포넌트를 클라이언트 컴포넌트로 만드세요", '"@@0@@";\n\nimport { useState } from "react";', ["use client"], ["use client", "use server", "use strict", "client"], 'App Router는 기본이 서버 컴포넌트라, 상태를 쓰려면 파일 맨 위에 "use client"가 필요합니다.'),
        q("페이지 제목을 정하세요", 'export const @@0@@ = {\n  title: "소개",\n};', ["metadata"], ["metadata", "head", "meta", "config"], "page나 layout에서 metadata 객체를 내보내면 <title> 등이 만들어집니다."),
        q("크기를 자동으로 최적화하는 이미지를 쓰세요", 'import @@0@@ from "next/image";\n\n<Image src="/logo.png" alt="로고" width={120} height={40} />', ["Image"], ["Image", "Img", "Picture", "image"], "next/image의 Image는 크기 조절, 지연 로딩, 최신 포맷 변환을 해 줍니다."),
      ],
    },
    {
      title: "라우팅",
      questions: [
        q("Next.js 15부터 params는 Promise입니다. 값을 꺼내세요", "export default @@0@@ function Page({ params }) {\n  const { slug } = @@1@@ params;\n  return <h1>{slug}</h1>;\n}", ["async", "await"], ["async", "await", "static", "then"], "서버 컴포넌트는 async 함수가 될 수 있고, params를 await으로 풀어 씁니다."),
        q("코드로 /login 페이지로 이동하세요", 'const router = @@0@@();\nrouter.@@1@@("/login");', ["useRouter", "push"], ["useRouter", "useNavigate", "push", "go", "navigate"], 'App Router에서는 "next/navigation"의 useRouter를 쓰고, push로 이동합니다.'),
        q("URL에 나타나지 않는 폴더로 묶으세요", "app/@@0@@marketing@@1@@/about/page.tsx", ["(", ")"], ["(", ")", "[", "]"], "괄호 폴더(route group)는 정리용이라 주소는 /about 이 됩니다."),
        q("/docs/a/b/c 처럼 여러 단계를 한 페이지로 받으세요", "app/docs/[@@0@@slug]/page.tsx", ["..."], ["...", "*", "**", ":"], "[...slug] 는 나머지 경로 전체를 배열로 받습니다."),
        q("글이 없으면 404 화면을 보여 주세요", "const post = await getPost(slug);\nif (!post) @@0@@();", ["notFound"], ["notFound", "redirect", "throw404", "error"], '"next/navigation"의 notFound()는 가장 가까운 not-found 화면을 보여 줍니다.'),
        q("불러오는 동안 보일 화면 파일 이름", "app/dashboard/@@0@@.tsx", ["loading"], ["loading", "spinner", "suspense", "wait"], "loading.tsx는 그 폴더의 페이지를 Suspense로 감싸 자동으로 보여 줍니다."),
      ],
    },
    {
      title: "데이터 가져오기",
      questions: [
        q("서버 컴포넌트에서 글 목록을 가져오세요", "export default @@0@@ function Page() {\n  const posts = await getPosts();\n  return <PostList posts={posts} />;\n}", ["async"], ["async", "await", "static", "server"], "서버 컴포넌트는 async 함수로 만들어 바로 await 할 수 있습니다."),
        q("빌드할 때 미리 만들 slug 목록을 알려 주세요", 'export async function @@0@@() {\n  return [{ slug: "hello" }, { slug: "world" }];\n}', ["generateStaticParams"], ["generateStaticParams", "getStaticPaths", "getStaticProps", "staticParams"], "App Router에서는 generateStaticParams 입니다. getStaticPaths는 예전 Pages Router."),
        q("?q=검색어 값을 읽으세요", "export default async function Page({ @@0@@ }) {\n  const { q } = await searchParams;\n}", ["searchParams"], ["searchParams", "params", "query", "router"], "쿼리 문자열은 searchParams, 경로 값은 params 로 들어옵니다."),
        q("로그인하지 않았으면 로그인 페이지로 보내세요", 'if (!session) @@0@@("/login");', ["redirect"], ["redirect", "notFound", "push", "navigate"], '서버에서는 "next/navigation"의 redirect()를 씁니다.'),
        q("댓글을 기다리는 동안 다른 부분은 먼저 보여 주세요", "<@@0@@ fallback={<p>불러오는 중…</p>}>\n  <Comments />\n</Suspense>", ["Suspense"], ["Suspense", "Loading", "Fallback", "Lazy"], "Suspense로 감싼 부분만 늦게 스트리밍되고 나머지는 바로 보입니다."),
        q("오류 화면에서 다시 시도 버튼을 만드세요", '"use client";\n\nexport default function Error({ error, @@0@@ }) {\n  return <button onClick={() => reset()}>다시 시도</button>;\n}', ["reset"], ["reset", "retry", "reload", "refresh"], "error.tsx는 클라이언트 컴포넌트이고, reset()으로 그 부분을 다시 그려 봅니다."),
      ],
    },
    {
      title: "서버 액션과 API",
      questions: [
        q("이 파일의 함수를 서버에서만 실행되게 하세요", '"@@0@@";\n\nexport async function createPost(formData) {\n  // DB에 저장\n}', ["use server"], ["use server", "use client", "server", "use action"], '"use server" 파일의 async 함수는 서버 액션이 되어 클라이언트에서 호출할 수 있습니다.'),
        q("폼을 제출하면 createPost를 실행하세요", '<form @@0@@={createPost}>\n  <input name="title" />\n  <button>저장</button>\n</form>', ["action"], ["action", "onSubmit", "method", "submit"], "form의 action에 서버 액션을 넘기면 자바스크립트 없이도 동작합니다."),
        q("폼에서 title 값을 꺼내세요", 'const title = formData.@@0@@("title");', ["get"], ["get", "value", "read", "find"], "FormData.get(이름) 으로 입력값을 읽습니다."),
        q("GET 요청에 JSON으로 답하는 API를 만드세요", "// app/api/hello/route.ts\nexport async function @@0@@() {\n  return Response.@@1@@({ ok: true });\n}", ["GET", "json"], ["GET", "get", "json", "send", "write"], "route.ts에서 HTTP 메서드 이름(대문자)으로 함수를 내보냅니다."),
        q("글을 저장한 뒤 /blog 화면을 새로 만드세요", 'await savePost(data);\n@@0@@("/blog");', ["revalidatePath"], ["revalidatePath", "refresh", "reload", "invalidate"], 'revalidatePath는 "next/cache"에서 가져오며, 그 경로의 캐시를 지웁니다.'),
        q("요청의 쿠키를 읽으세요", 'import { @@0@@ } from "next/headers";\n\nconst token = (await cookies()).get("token");', ["cookies"], ["cookies", "headers", "session", "storage"], '"next/headers"의 cookies()는 Promise라 await 해서 씁니다.'),
      ],
    },
    {
      title: "실전 구성",
      questions: [
        q("브라우저에서도 읽을 수 있는 환경 변수", "const url = process.env.@@0@@API_URL;", ["NEXT_PUBLIC_"], ["NEXT_PUBLIC_", "PUBLIC_", "REACT_APP_", "VITE_"], "NEXT_PUBLIC_ 로 시작하는 변수만 클라이언트 코드에 들어갑니다. 비밀 키에는 붙이지 마세요."),
        q("글마다 다른 제목을 만드세요", "export async function @@0@@({ params }) {\n  const { slug } = await params;\n  return { title: slug };\n}", ["generateMetadata"], ["generateMetadata", "metadata", "getMetadata", "head"], "동적인 메타데이터는 generateMetadata 함수로 만듭니다."),
        q("이 함수의 결과를 캐시하세요", 'async function getPosts() {\n  "@@0@@";\n  return db.post.findMany();\n}', ["use cache"], ["use cache", "use server", "use client", "cache"], 'Cache Components에서는 함수 맨 위의 "use cache"로 결과를 캐시합니다.'),
        q("구글 폰트 Inter를 불러오세요", 'import { @@0@@ } from "next/font/google";\n\nconst inter = Inter({ subsets: ["latin"] });', ["Inter"], ["Inter", "Font", "GoogleFont", "inter"], "next/font는 빌드할 때 폰트를 내려받아 같은 도메인에서 제공합니다."),
        q("지도 컴포넌트는 브라우저에서만 불러오세요", 'const Map = @@0@@(() => import("./Map"), { ssr: false });', ["dynamic"], ["dynamic", "lazy", "load", "importAsync"], '"next/dynamic"의 dynamic()으로 나눠 불러오고, ssr: false로 서버 렌더링을 끕니다.'),
        q("없는 주소일 때 보여 줄 파일 이름", "app/@@0@@.tsx", ["not-found"], ["not-found", "404", "error", "missing"], "app/not-found.tsx 가 404 화면이 됩니다."),
      ],
    },
  ],
};
