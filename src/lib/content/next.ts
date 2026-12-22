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
      units: [
        ["실행과 페이지 주소", "서버를 켜고, 폴더로 주소 만들기"],
        ["레이아웃과 링크", "함께 쓰는 틀과 페이지 이동"],
        ["이미지와 스타일", "사진, public 폴더, CSS 모듈"],
        ["클라이언트와 제목", "use client와 metadata"],
      ],
      questions: [
        // 실행과 페이지 주소
        q("개발 서버를 켜세요", "npm run @@0@@", ["dev"], ["dev","start","build","serve"], "next dev는 코드를 고치면 바로 반영되는 개발 서버입니다."),
        q("/about 주소의 화면 파일 이름", "app/about/@@0@@.tsx", ["page"], ["page","index","route","about"], "App Router에서 주소가 되는 화면은 page.tsx 입니다. index는 예전 pages 폴더 방식입니다."),
        q("/blog/어떤-글 주소를 처리할 파일 경로를 완성하세요", "app/blog/[@@0@@]/@@1@@.tsx", ["slug", "page"], ["slug", "page", "index", "route", "...slug"], "대괄호 폴더는 동적 세그먼트이고, 그 안의 page.tsx가 화면이 됩니다."),
        q("브라우저 탭 아이콘 파일 이름", "app/@@0@@.ico", [["favicon","icon"]], ["favicon","logo","fav","shortcut"], "app 폴더에 favicon.ico를 두면 Next.js가 자동으로 연결합니다."),
        q("배포용으로 미리 만들어 두세요", "npm run @@0@@", ["build"], ["build","dev","compile","export"], "next build로 최적화된 결과를 만든 뒤 next start로 실행합니다."),
        // 레이아웃과 링크
        q("/dashboard 아래 모든 화면을 감싸는 파일", "app/dashboard/@@0@@.tsx", ["layout"], ["layout","template","wrapper","page"], "layout은 하위 페이지를 감싸고, 이동해도 상태를 유지합니다."),
        q("루트 레이아웃에 body를 채우세요", "<html lang=\"ko\">\n  <@@0@@>{children}</body>\n</html>", ["body"], ["body","main","div","head"], "루트 layout은 html과 body 태그를 직접 가져야 합니다."),
        q("모든 페이지를 감싸는 레이아웃을 완성하세요", "export default function RootLayout({ @@0@@ }) {\n  return (\n    <html>\n      <body>{children}</body>\n    </html>\n  );\n}", ["children"], ["children", "page", "props", "slot"], "레이아웃은 그 아래 페이지를 children으로 받아 감쌉니다."),
        q("페이지 이동 링크를 만드세요", 'import @@0@@ from "next/@@1@@";\n\n<Link href="/about">소개</Link>', ["Link", "link"], ["Link", "link", "router", "a", "navigation"], "next/link의 Link 컴포넌트는 미리 불러오기와 클라이언트 이동을 해 줍니다."),
        q("검색어를 붙여 이동하는 링크", "<Link href={{ pathname: \"/search\", @@0@@: { q: \"react\" } }}>검색</Link>", ["query"], ["query","params","search","searchParams"], "href에 객체를 주면 query가 ?q=react 로 바뀝니다."),
        // 이미지와 스타일
        q("크기를 자동으로 최적화하는 이미지를 쓰세요", 'import @@0@@ from "next/image";\n\n<Image src="/logo.png" alt="로고" width={120} height={40} />', ["Image"], ["Image", "Img", "Picture", "image"], "next/image의 Image는 크기 조절, 지연 로딩, 최신 포맷 변환을 해 줍니다."),
        q("이미지에 대체 글을 붙이세요 (필수)", "<Image src={src} @@0@@=\"프로필 사진\" width={64} height={64} />", ["alt"], ["alt","title","label","desc"], "next/image의 Image는 alt가 필수입니다. 꾸밈용이면 빈 문자열을 넣습니다."),
        q("public 폴더의 logo.png 주소를 쓰세요", "<Image src=\"@@0@@\" alt=\"로고\" width={120} height={40} />", ["/logo.png"], ["/logo.png","/public/logo.png","logo.png","./logo.png"], "public 안의 파일은 사이트 맨 앞(/)부터 시작하는 주소로 씁니다. public은 주소에 넣지 않습니다."),
        q("다른 사이트의 이미지를 허용하세요", "images: {\n  @@0@@: [{ protocol: \"https\", hostname: \"cdn.example.com\" }],\n},", ["remotePatterns"], ["remotePatterns","domains","hosts","allowed"], "외부 이미지는 next.config의 remotePatterns에 등록해야 합니다. domains는 더 이상 권장되지 않습니다."),
        q("이 화면에서만 쓰는 CSS 모듈을 가져오세요", "import styles from \"./page.@@0@@.css\";", ["module"], ["module","modules","scoped","local"], ".module.css 파일의 클래스 이름은 자동으로 고유하게 바뀌어 다른 화면과 겹치지 않습니다."),
        // 클라이언트와 제목
        q("이 컴포넌트를 클라이언트 컴포넌트로 만드세요", '"@@0@@";\n\nimport { useState } from "react";', ["use client"], ["use client", "use server", "use strict", "client"], 'App Router는 기본이 서버 컴포넌트라, 상태를 쓰려면 파일 맨 위에 "use client"가 필요합니다.'),
        q("지금 주소를 읽어 메뉴를 강조하세요", "\"use client\";\n\nconst pathname = @@0@@();", ["usePathname"], ["usePathname","useRouter","useLocation","usePath"], "usePathname은 next/navigation에서 가져오며, 클라이언트 컴포넌트에서만 씁니다."),
        q("외부 스크립트용 컴포넌트를 가져오세요", "import Script from \"next/@@0@@\";", ["script"], ["script","head","scripts","document"], "next/script는 외부 스크립트를 불러오는 시점을 조절할 수 있게 해 줍니다."),
        q("페이지 제목을 정하세요", 'export const @@0@@ = {\n  title: "소개",\n};', ["metadata"], ["metadata", "head", "meta", "config"], "page나 layout에서 metadata 객체를 내보내면 <title> 등이 만들어집니다."),
        q("검색 결과에 보일 설명을 넣으세요", "export const metadata = {\n  title: \"빈칸 코딩\",\n  @@0@@: \"코드의 빈칸을 채우며 배우기\",\n};", ["description"], ["description","desc","summary","content"], "metadata의 description은 <meta name=\"description\"> 이 됩니다."),
      ],
    },
    {
      title: "라우팅",
      units: [
        ["동적 주소", "[slug]로 여러 주소 받기"],
        ["폴더 규칙", "그룹, 비공개 폴더, 로딩 화면"],
        ["코드로 이동하기", "useRouter로 옮겨 다니기"],
        ["돌려보내기와 proxy", "리디렉션과 요청 전 검사"],
      ],
      questions: [
        // 동적 주소
        q("Next.js 15부터 params는 Promise입니다. 값을 꺼내세요", "export default @@0@@ function Page({ params }) {\n  const { slug } = @@1@@ params;\n  return <h1>{slug}</h1>;\n}", ["async", "await"], ["async", "await", "static", "then"], "서버 컴포넌트는 async 함수가 될 수 있고, params를 await으로 풀어 씁니다."),
        q("/docs/a/b/c 처럼 여러 단계를 한 페이지로 받으세요", "app/docs/[@@0@@slug]/page.tsx", ["..."], ["...", "*", "**", ":"], "[...slug] 는 나머지 경로 전체를 배열로 받습니다."),
        q("/shop 과 /shop/a/b 를 한 페이지에서 받으세요", "app/shop/@@0@@...slug@@1@@/page.tsx", ["[[","]]"], ["[[","]]","[","]","("], "[[...slug]] 는 선택적 catch-all이라 /shop 자체도 포함합니다. [...slug] 는 /shop 을 받지 않습니다."),
        q("클라이언트 컴포넌트에서 [id] 값을 읽으세요", "\"use client\";\n\nconst { id } = @@0@@();", ["useParams"], ["useParams","useSearchParams","useRouter","useQuery"], "useParams는 동적 세그먼트 값을, useSearchParams는 ?뒤의 값을 읽습니다."),
        q("글이 없으면 404 화면을 보여 주세요", "const post = await getPost(slug);\nif (!post) @@0@@();", ["notFound"], ["notFound", "redirect", "throw404", "error"], '"next/navigation"의 notFound()는 가장 가까운 not-found 화면을 보여 줍니다.'),
        // 폴더 규칙
        q("URL에 나타나지 않는 폴더로 묶으세요", "app/@@0@@marketing@@1@@/about/page.tsx", ["(", ")"], ["(", ")", "[", "]"], "괄호 폴더(route group)는 정리용이라 주소는 /about 이 됩니다."),
        q("주소가 되지 않는 비공개 폴더", "app/@@0@@components/Button.tsx", ["_"], ["_","@",".","~"], "밑줄(_)로 시작하는 폴더는 라우팅에서 빠집니다."),
        q("불러오는 동안 보일 화면 파일 이름", "app/dashboard/@@0@@.tsx", ["loading"], ["loading", "spinner", "suspense", "wait"], "loading.tsx는 그 폴더의 페이지를 Suspense로 감싸 자동으로 보여 줍니다."),
        q("이동할 때마다 새로 그려지는 레이아웃 파일", "app/@@0@@.tsx", ["template"], ["template","layout","page","reset"], "template은 layout과 비슷하지만 이동할 때마다 상태를 초기화합니다."),
        q("레이아웃에 동시에 보일 analytics 슬롯", "app/@@0@@analytics/page.tsx", ["@"], ["@","#","_","$"], "@이름 폴더는 병렬 라우트 슬롯이 되어 layout의 props로 들어옵니다."),
        // 코드로 이동하기
        q("App Router용 useRouter를 가져오세요", "import { useRouter } from \"next/@@0@@\";", ["navigation"], ["navigation","router","link","routing"], "App Router는 next/navigation, 예전 Pages Router는 next/router 입니다."),
        q("코드로 /login 페이지로 이동하세요", 'const router = @@0@@();\nrouter.@@1@@("/login");', ["useRouter", "push"], ["useRouter", "useNavigate", "push", "go", "navigate"], 'App Router에서는 "next/navigation"의 useRouter를 쓰고, push로 이동합니다.'),
        q("이전 화면으로 돌아가세요", "const router = useRouter();\nrouter.@@0@@();", ["back"], ["back","prev","return","pop"], "router.back()은 브라우저 뒤로 가기와 같습니다."),
        q("기록을 남기지 않고 이동하세요", "<Link href=\"/home\" @@0@@>홈</Link>", ["replace"], ["replace","push","noHistory","back"], "replace를 주면 뒤로 가기를 눌러도 이전 화면으로 돌아가지 않습니다."),
        q("서버에서 데이터를 다시 받아 화면을 새로 그리세요", "router.@@0@@();", ["refresh"], ["refresh","reload","update","fetch"], "router.refresh()는 클라이언트 상태는 두고 서버 컴포넌트만 다시 가져옵니다."),
        // 돌려보내기와 proxy
        q("주소가 영구히 옮겨졌다고 알리세요 (308)", "@@0@@(\"/new-blog\");", ["permanentRedirect"], ["permanentRedirect","redirect","moved","permanent"], "redirect는 임시 이동(307), permanentRedirect는 영구 이동(308)입니다."),
        q("옛 주소 /old를 /new로 옮기는 설정을 완성하세요", 'async redirects() {\n  return [\n    { source: "/old", @@0@@: "/new", permanent: true },\n  ];\n}', ["destination"], ["destination", "target", "to", "href"], "next.config의 redirects에 적으면 페이지를 만들지 않아도 옮겨집니다."),
        q("Next.js 16에서 요청 전에 실행되는 파일", "@@0@@.ts", ["proxy"], ["proxy","middleware","guard","edge"], "Next.js 16부터 middleware.ts는 proxy.ts로 이름이 바뀌었습니다."),
        q("/dashboard 아래에서만 proxy가 돌게 하세요", "export const config = {\n  @@0@@: [\"/dashboard/:path*\"],\n};", ["matcher"], ["matcher","paths","routes","match"], "config.matcher로 proxy가 실행될 경로를 좁힙니다."),
        q("proxy에서 문제가 없으면 요청을 그대로 보내세요", "export function proxy(request: NextRequest) {\n  return NextResponse.@@0@@();\n}", ["next"], ["next", "redirect", "json", "continue"], "NextResponse.next()는 원래 가려던 페이지로 계속 보냅니다."),
      ],
    },
    {
      title: "데이터 가져오기",
      units: [
        ["서버에서 읽기", "기다리고, 동시에 가져오기"],
        ["요청 정보 읽기", "검색어, 헤더, 로그인 확인"],
        ["로딩과 오류 화면", "Suspense와 error 파일"],
        ["캐시와 미리 만들기", "다시 쓰고 빌드 때 준비하기"],
      ],
      questions: [
        // 서버에서 읽기
        q("서버 컴포넌트에서 글 목록을 가져오세요", "export default @@0@@ function Page() {\n  const posts = await getPosts();\n  return <PostList posts={posts} />;\n}", ["async"], ["async", "await", "static", "server"], "서버 컴포넌트는 async 함수로 만들어 바로 await 할 수 있습니다."),
        q("서버 컴포넌트에서 DB를 바로 기다리세요", "export default @@0@@ function Page() {\n  const posts = await db.post.findMany();\n  return <List posts={posts} />;\n}", ["async"], ["async","await","server","static"], "서버 컴포넌트는 async 함수로 만들어 바로 await 할 수 있습니다."),
        q("사용자와 글을 동시에 가져오세요", "const [user, posts] = await Promise.@@0@@([getUser(), getPosts()]);", ["all"], ["all","race","each","both"], "await를 줄줄이 쓰면 하나씩 기다립니다. Promise.all로 동시에 보내면 더 빠릅니다."),
        q("같은 요청 안에서는 한 번만 조회하게 감싸세요", 'import { cache } from "react";\n\nconst getUser = @@0@@(async (id) => db.user.find(id));', ["cache"], ["cache", "memo", "useMemo", "async"], "여러 컴포넌트가 같은 값으로 불러도 한 요청 안에서는 한 번만 실행됩니다."),
        q("클라이언트에서 불러오면 빌드가 실패하게 막으세요", "import \"@@0@@\";\n\nexport async function getSecret() { /* ... */ }", ["server-only"], ["server-only","use server","server","node-only"], "server-only를 가져온 파일을 클라이언트 코드가 불러오면 빌드 오류가 납니다."),
        // 요청 정보 읽기
        q("?q=검색어 값을 읽으세요", "export default async function Page({ @@0@@ }) {\n  const { q } = await searchParams;\n}", ["searchParams"], ["searchParams", "params", "query", "router"], "쿼리 문자열은 searchParams, 경로 값은 params 로 들어옵니다."),
        q("?page= 값을 페이지에서 읽으세요", "export default async function Page({ searchParams }) {\n  const { page } = await @@0@@;\n}", ["searchParams"], ["searchParams","params","query","props"], "searchParams도 params처럼 Promise라서 await 합니다."),
        q("요청 헤더에서 user-agent를 읽으세요", "const ua = (await @@0@@()).get(\"user-agent\");", ["headers"], ["headers","cookies","request","userAgent"], "next/headers의 headers()는 Promise를 돌려주므로 await 한 뒤 get 합니다."),
        q("실제 요청이 올 때 렌더하도록 표시하세요", "import { connection } from \"next/server\";\n\nawait @@0@@();", ["connection"], ["connection","dynamic","headers","noStore"], "connection()을 기다리면 그 아래 코드는 빌드 때가 아니라 요청이 올 때 실행됩니다."),
        q("로그인하지 않았으면 로그인 페이지로 보내세요", 'if (!session) @@0@@("/login");', ["redirect"], ["redirect", "notFound", "push", "navigate"], '서버에서는 "next/navigation"의 redirect()를 씁니다.'),
        // 로딩과 오류 화면
        q("댓글을 기다리는 동안 다른 부분은 먼저 보여 주세요", "<@@0@@ fallback={<p>불러오는 중…</p>}>\n  <Comments />\n</Suspense>", ["Suspense"], ["Suspense", "Loading", "Fallback", "Lazy"], "Suspense로 감싼 부분만 늦게 스트리밍되고 나머지는 바로 보입니다."),
        q("검색어가 바뀌면 로딩 화면을 다시 보여 주세요", "<Suspense key={query} @@0@@={<Skeleton />}>\n  <Results query={query} />\n</Suspense>", ["fallback"], ["fallback","loading","placeholder","pending"], "Suspense의 fallback은 기다리는 동안 보일 화면입니다. key를 바꾸면 다시 처음부터 기다립니다."),
        q("서버가 넘긴 Promise를 클라이언트에서 풀어 쓰세요", "\"use client\";\n\nconst posts = @@0@@(postsPromise);", ["use"], ["use","await","useData","read"], "클라이언트 컴포넌트는 async일 수 없어서 React의 use로 Promise 값을 읽습니다."),
        q("오류가 나면 보여 줄 파일 이름", "app/blog/@@0@@.tsx", ["error"], ["error","catch","fail","500"], "error.tsx는 그 구간에서 난 오류를 잡는 경계가 됩니다. 클라이언트 컴포넌트여야 합니다."),
        q("오류 화면에서 다시 시도 버튼을 만드세요", '"use client";\n\nexport default function Error({ error, @@0@@ }) {\n  return <button onClick={() => retry()}>다시 시도</button>;\n}', ["retry"], ["retry", "reload", "refresh", "again"], "error.tsx는 클라이언트 컴포넌트입니다. Next.js 16의 retry()는 데이터를 다시 받아 그 부분을 다시 그립니다."),
        // 캐시와 미리 만들기
        q("매 요청마다 새로 가져오세요", "const res = await fetch(url, { cache: \"@@0@@\" });", ["no-store"], ["no-store","no-cache","none","dynamic"], "cache: \"no-store\"는 결과를 저장하지 않고 매번 요청합니다."),
        q("60초 동안만 캐시를 쓰세요", "fetch(url, { next: { @@0@@: 60 } });", ["revalidate"], ["revalidate","ttl","maxAge","expire"], "next.revalidate는 몇 초 뒤에 데이터를 새로 가져올지 정합니다."),
        q("posts 태그를 붙여 나중에 한꺼번에 비우세요", "fetch(url, { next: { @@0@@: [\"posts\"] } });", ["tags"], ["tags","tag","keys","labels"], "태그를 붙여 두면 revalidateTag나 updateTag로 그 태그의 캐시만 비울 수 있습니다."),
        q("빌드할 때 미리 만들 slug 목록을 알려 주세요", 'export async function @@0@@() {\n  return [{ slug: "hello" }, { slug: "world" }];\n}', ["generateStaticParams"], ["generateStaticParams", "getStaticPaths", "getStaticProps", "staticParams"], "App Router에서는 generateStaticParams 입니다. getStaticPaths는 예전 Pages Router."),
        q("[slug] 폴더에 맞게 미리 만들 값을 돌려주세요", "export async function generateStaticParams() {\n  const posts = await getPosts();\n  return posts.map((p) => ({ @@0@@: p.slug }));\n}", ["slug"], ["slug","id","params","path"], "돌려주는 객체의 키는 폴더 이름 [slug] 와 같아야 합니다."),
      ],
    },
    {
      title: "서버 액션과 API",
      units: [
        ["서버 액션과 폼", "폼을 서버 함수로 보내기"],
        ["저장한 다음", "캐시 비우고 이동하기"],
        ["API 만들기", "route 파일로 요청 받기"],
        ["요청과 응답 다루기", "상태 코드, 쿠키, 주소 값"],
      ],
      questions: [
        // 서버 액션과 폼
        q("이 파일의 함수를 서버에서만 실행되게 하세요", '"@@0@@";\n\nexport async function createPost(formData) {\n  // DB에 저장\n}', ["use server"], ["use server", "use client", "server", "use action"], '"use server" 파일의 async 함수는 서버 액션이 되어 클라이언트에서 호출할 수 있습니다.'),
        q("폼을 제출하면 createPost를 실행하세요", '<form @@0@@={createPost}>\n  <input name="title" />\n  <button>저장</button>\n</form>', ["action"], ["action", "onSubmit", "method", "submit"], "form의 action에 서버 액션을 넘기면 자바스크립트 없이도 동작합니다."),
        q("폼에서 title 값을 꺼내세요", 'const title = formData.@@0@@("title");', ["get"], ["get", "value", "read", "find"], "FormData.get(이름) 으로 입력값을 읽습니다."),
        q("컴포넌트 안의 함수를 서버 액션으로 만드세요", "async function save(formData: FormData) {\n  \"@@0@@\";\n  await db.insert(formData);\n}", ["use server"], ["use server","use client","server","use action"], "함수 맨 위에 \"use server\"를 쓰면 그 함수만 서버 액션이 됩니다."),
        q("이 버튼만 다른 액션을 실행하게 하세요", "<form action={savePost}>\n  <button>저장</button>\n  <button @@0@@={deletePost}>삭제</button>\n</form>", ["formAction"], ["formAction","onClick","action","submit"], "버튼의 formAction은 form의 action 대신 그 액션을 실행합니다."),
        // 저장한 다음
        q("글을 저장한 뒤 /blog 화면을 새로 만드세요", 'await savePost(data);\n@@0@@("/blog");', ["revalidatePath"], ["revalidatePath", "refresh", "reload", "invalidate"], 'revalidatePath는 "next/cache"에서 가져오며, 그 경로의 캐시를 지웁니다.'),
        q("서버 액션에서 posts 캐시를 바로 비우세요", "await createPost(data);\n@@0@@(\"posts\");", ["updateTag"], ["updateTag","refreshTag","clearTag","deleteTag"], "Next.js 16의 updateTag는 서버 액션에서 캐시를 바로 비워, 방금 쓴 글이 다음 화면에 보이게 합니다."),
        q("글을 만든 뒤 그 글 화면으로 보내세요", "const post = await createPost(data);\n@@0@@(`/posts/${post.id}`);", ["redirect"], ["redirect","navigate","goto","router.push"], "서버 액션 안에서는 next/navigation의 redirect로 이동합니다. router는 클라이언트용입니다."),
        q("액션에 id를 미리 넣어 두세요", "const remove = deletePost.@@0@@(null, id);\n<form action={remove}>", ["bind"], ["bind","call","apply","with"], "bind로 앞쪽 인자를 채워 둔 새 함수를 만듭니다. 첫 인자는 this 자리라 null을 넣습니다."),
        q("응답을 보낸 뒤 조회 기록을 남기세요", "import { after } from \"next/server\";\n\n@@0@@(() => logView(id));", ["after"], ["after","defer","later","waitUntil"], "after에 넘긴 함수는 응답을 보낸 뒤 실행되어 사용자를 기다리게 하지 않습니다."),
        // API 만들기
        q("/api/users 를 처리할 파일 이름", "app/api/users/@@0@@.ts", ["route"], ["route","page","api","handler"], "API는 route.ts 로 만듭니다. 같은 폴더에 page.tsx와 함께 둘 수 없습니다."),
        q("GET 요청에 JSON으로 답하는 API를 만드세요", "// app/api/hello/route.ts\nexport async function @@0@@() {\n  return Response.@@1@@({ ok: true });\n}", ["GET", "json"], ["GET", "get", "json", "send", "write"], "route.ts에서 HTTP 메서드 이름(대문자)으로 함수를 내보냅니다."),
        q("POST 요청을 처리하는 함수 이름", "export async function @@0@@(request: Request) {\n  return Response.json({ ok: true });\n}", ["POST"], ["POST","post","Post","handler"], "route.ts는 GET, POST 같은 대문자 HTTP 메서드 이름으로 함수를 내보냅니다."),
        q("요청 본문을 JSON으로 읽으세요", "const body = await request.@@0@@();", ["json"], ["json","body","data","parse"], "request.json()은 본문을 JSON으로 해석한 Promise를 돌려줍니다."),
        q("route.ts에서 [id] 값을 꺼내세요", "export async function GET(req: Request, { @@0@@ }: { params: Promise<{ id: string }> }) {\n  const { id } = await params;\n}", ["params"], ["params","query","props","id"], "라우트 핸들러의 두 번째 인자에 params가 Promise로 들어옵니다."),
        // 요청과 응답 다루기
        q("요청 주소의 ?q= 값을 읽으세요", "const q = request.nextUrl.searchParams.@@0@@(\"q\");", ["get"], ["get","read","param","query"], "NextRequest의 nextUrl.searchParams는 URLSearchParams라 get으로 꺼냅니다."),
        q("404 상태 코드로 답하세요", "return Response.json({ error: \"없음\" }, { @@0@@: 404 });", ["status"], ["status","code","statusCode","error"], "두 번째 인자의 status로 상태 코드를 정합니다."),
        q("요청의 쿠키를 읽으세요", 'import { @@0@@ } from "next/headers";\n\nconst token = (await cookies()).get("token");', ["cookies"], ["cookies", "headers", "session", "storage"], '"next/headers"의 cookies()는 Promise라 await 해서 씁니다.'),
        q("theme 쿠키를 dark로 저장하세요", "(await cookies()).@@0@@(\"theme\", \"dark\");", ["set"], ["set","add","put","write"], "쿠키는 서버 액션이나 라우트 핸들러에서만 set 할 수 있습니다."),
        q("로그인 페이지로 보내는 응답을 만드세요", "return NextResponse.@@0@@(new URL(\"/login\", request.url));", ["redirect"], ["redirect","rewrite","next","forward"], "redirect는 주소창이 바뀌고, rewrite는 주소는 그대로 두고 다른 화면을 보여 줍니다."),
      ],
    },
    {
      title: "실전 구성",
      units: [
        ["설정과 배포", "환경 변수와 빌드 방식"],
        ["use cache", "결과를 저장하고 다시 쓰기"],
        ["빠르고 친절한 화면", "이미지, 폰트, 404 화면"],
        ["검색과 공유", "제목, 미리보기, 사이트 지도"],
      ],
      questions: [
        // 설정과 배포
        q("내 컴퓨터에서만 쓰는 비밀 값 파일", ".env.@@0@@", ["local"], ["local","dev","secret","private"], ".env.local은 git에 올리지 않는 개인 설정 파일입니다."),
        q("브라우저에서도 읽을 수 있는 환경 변수", "const url = process.env.@@0@@API_URL;", ["NEXT_PUBLIC_"], ["NEXT_PUBLIC_", "PUBLIC_", "REACT_APP_", "VITE_"], "NEXT_PUBLIC_ 로 시작하는 변수만 클라이언트 코드에 들어갑니다. 비밀 키에는 붙이지 마세요."),
        q("서버 없이 HTML 파일로만 내보내세요", "const nextConfig = {\n  output: \"@@0@@\",\n};", ["export"], ["export","static","standalone","html"], "output: \"export\"는 정적 파일만 만듭니다. 서버 기능은 쓸 수 없습니다."),
        q("도커에 넣을 최소 서버로 빌드하세요", "const nextConfig = {\n  output: \"@@0@@\",\n};", ["standalone"], ["standalone","export","server","docker"], "output: \"standalone\"은 실행에 필요한 파일만 모은 폴더를 만듭니다."),
        q("서버가 켜질 때 한 번 실행할 함수", "// instrumentation.ts\nexport function @@0@@() {\n  initMonitoring();\n}", ["register"], ["register","init","setup","start"], "instrumentation.ts의 register는 서버 시작 시 한 번 실행됩니다."),
        // use cache
        q("Cache Components 기능을 켜세요", "const nextConfig = {\n  @@0@@: true,\n};", ["cacheComponents"], ["cacheComponents","useCache","ppr","dynamicIO"], "Next.js 16에서는 next.config의 cacheComponents로 'use cache'와 부분 사전 렌더링을 켭니다."),
        q("이 함수의 결과를 캐시하세요", 'async function getPosts() {\n  "@@0@@";\n  return db.post.findMany();\n}', ["use cache"], ["use cache", "use server", "use client", "cache"], 'Cache Components에서는 함수 맨 위의 "use cache"로 결과를 캐시합니다.'),
        q("'use cache' 결과를 몇 시간 단위로 두세요", "\"use cache\";\ncacheLife(\"@@0@@\");", ["hours"], ["hours","1h","hour","long"], "cacheLife에는 seconds, minutes, hours, days, weeks, max 같은 이름을 넘깁니다."),
        q("캐시된 결과에 posts 태그를 붙이세요", "\"use cache\";\n@@0@@(\"posts\");", ["cacheTag"], ["cacheTag","tag","revalidateTag","cacheKey"], "cacheTag로 붙인 태그는 updateTag나 revalidateTag로 비울 수 있습니다."),
        q("미리보기(초안) 모드인지 확인하세요", "const { isEnabled } = await @@0@@();", ["draftMode"], ["draftMode","preview","previewMode","draft"], "draftMode()로 CMS의 아직 공개되지 않은 글을 볼 수 있습니다."),
        // 빠르고 친절한 화면
        q("첫 화면의 큰 이미지를 먼저 불러오세요", "<Image src=\"/hero.jpg\" alt=\"\" width={1200} height={600} @@0@@ />", ["preload"], ["preload","priority","eager","first"], "Next.js 16부터 priority는 권장되지 않고 preload를 씁니다."),
        q("구글 폰트 Inter를 불러오세요", 'import { @@0@@ } from "next/font/google";\n\nconst inter = Inter({ subsets: ["latin"] });', ["Inter"], ["Inter", "Font", "GoogleFont", "inter"], "next/font는 빌드할 때 폰트를 내려받아 같은 도메인에서 제공합니다."),
        q("프로젝트 안의 폰트 파일을 불러오세요", "import localFont from \"next/font/@@0@@\";", ["local"], ["local","google","fonts","file"], "next/font/local은 직접 가진 폰트 파일을, next/font/google은 구글 폰트를 최적화해 불러옵니다."),
        q("지도 컴포넌트는 브라우저에서만 불러오세요", 'const Map = @@0@@(() => import("./Map"), { ssr: false });', ["dynamic"], ["dynamic", "lazy", "load", "importAsync"], '"next/dynamic"의 dynamic()으로 나눠 불러오고, ssr: false로 서버 렌더링을 끕니다.'),
        q("없는 주소일 때 보여 줄 파일 이름", "app/@@0@@.tsx", ["not-found"], ["not-found", "404", "error", "missing"], "app/not-found.tsx 가 404 화면이 됩니다."),
        // 검색과 공유
        q("글마다 다른 제목을 만드세요", "export async function @@0@@({ params }) {\n  const { slug } = await params;\n  return { title: slug };\n}", ["generateMetadata"], ["generateMetadata", "metadata", "getMetadata", "head"], "동적인 메타데이터는 generateMetadata 함수로 만듭니다."),
        q("글마다 공유 미리보기 이미지를 만드는 파일", "app/blog/[slug]/@@0@@.tsx", ["opengraph-image"], ["opengraph-image","og-image","social","preview"], "opengraph-image.tsx가 만든 이미지는 SNS 공유 미리보기에 쓰입니다."),
        q("검색 엔진용 사이트 지도 파일", "app/@@0@@.ts", ["sitemap"], ["sitemap","robots","routes","pages"], "sitemap.ts가 돌려준 목록이 /sitemap.xml 이 됩니다."),
        q("검색 로봇 규칙 파일", "app/@@0@@.ts", ["robots"], ["robots","sitemap","crawler","seo"], "robots.ts는 /robots.txt 를 만듭니다."),
        q("주소창 색을 정하는 내보내기", "export const @@0@@ = { themeColor: \"#111\" };", ["viewport"], ["viewport","metadata","theme","head"], "themeColor 같은 화면 설정은 metadata가 아니라 viewport로 내보냅니다."),
      ],
    },
  ],
};
