import { b, o, q, x, type LessonItem } from "../q";

/** 유닛마다 두 번째 레슨: [단계][유닛][문제]. 빈칸 5개 + 출력 맞히기, 버그 찾기, 코드 만들기 하나씩 */
export const nextMore: LessonItem[][][] = [
  // 1단계 페이지와 레이아웃
  [
    // 실행과 페이지 주소
    [
      q("개발 서버를 3001번 포트로 켜세요", "npx next dev @@0@@ 3001", ["-p"], ["-p", "-n", "--open", "port"], "3000번을 다른 프로그램이 쓰고 있을 때 포트를 바꿉니다."),
      q("/about 주소가 되도록 파일 위치를 완성하세요", "// app/@@0@@/page.tsx\nexport default function Page() {\n  return <h1>소개</h1>;\n}", ["about"], ["about", "page", "index", "routes"], "app 안의 폴더 이름이 그대로 주소가 됩니다."),
      q("첫 화면(/)의 파일 이름을 적으세요", "// app/@@0@@\nexport default function Home() {\n  return <h1>홈</h1>;\n}", ["page.tsx"], ["page.tsx", "index.tsx", "home.tsx", "layout.tsx"], "Next.js의 app 폴더에서는 page.tsx가 화면 파일입니다."),
      q("페이지 컴포넌트를 Next.js가 찾을 수 있게 내보내세요", "export @@0@@ function Page() {\n  return <p>안녕</p>;\n}", ["default"], ["default", "const", "page", "async"], "page 파일은 기본 내보내기(default) 컴포넌트를 화면으로 씁니다."),
      q("/shop/cart 주소가 되게 폴더를 나누세요", "// app/shop@@0@@cart/page.tsx", ["/"], ["/", ".", "-", "_"], "폴더 안에 폴더를 만들면 주소도 이어집니다."),
      o("이 파일은 어떤 주소에서 보일까요?", "// app/help/contact/page.tsx\nexport default function Page() {\n  return <h1>문의</h1>;\n}", "/help/contact", ["/contact", "/help/contact/page", "/help-contact"], "폴더 이름들이 차례로 주소가 되고 page는 주소에 들어가지 않습니다."),
      x("페이지를 열면 기본 내보내기가 React 컴포넌트가 아니라는 에러가 나요", '// app/news/page.tsx\nconst title = "새 소식";\n¦export default title;\n\nfunction Page() {\n  return <h1>{title}</h1>;\n}', "export default Page;", "page 파일은 글자가 아니라 컴포넌트를 기본으로 내보내야 합니다."),
      b("'할 일'이라는 제목을 보여 주는 페이지를 만드세요", "export default¦ function Page()¦ {¦\n  return¦ <h1>할 일</h1>¦;¦\n}", ["render", "page()", "export page"], "page 파일의 기본 컴포넌트가 화면이 됩니다."),
    ],
    // 레이아웃과 링크
    [
      q("모든 페이지를 감싸는 파일 이름을 적으세요", "// app/@@0@@\nexport default function RootLayout({ children }) {}", ["layout.tsx"], ["layout.tsx", "page.tsx", "wrapper.tsx", "app.tsx"], "layout은 페이지를 옮겨도 그대로 남습니다."),
      q("메뉴 아래에 페이지 내용을 넣으세요", "<body>\n  <Menu />\n  {@@0@@}\n</body>", ["children"], ["children", "page", "Page", "content"], "children 자리에 지금 주소의 페이지가 들어갑니다."),
      q("문서의 언어를 한국어로 정하세요", '<html lang=@@0@@>', ['"ko"'], ['"ko"', '"kr"', '"korea"', "ko"], "언어 코드는 ko, 나라 코드는 KR입니다. 스크린 리더가 이 값을 봅니다."),
      q("Link를 가져오세요", 'import Link from "@@0@@";', ["next/link"], ["next/link", "next/router", "react/link", "next"], "a 태그와 달리 새로고침 없이 페이지를 옮깁니다."),
      q("글 번호로 링크 주소를 만드세요", "<Link href={`/blog/@@0@@`}>{post.title}</Link>", ["${post.id}"], ["${post.id}", "{post.id}", "post.id", "$post.id"], "템플릿 문자열 안의 값은 ${ }로 넣습니다."),
      o("레이아웃이 겹치면 화면에 무엇이 보일까요?", "// app/layout.tsx의 body\n<body>[전체 {children}]</body>\n\n// app/shop/layout.tsx\n<div>[가게 {children}]</div>\n\n// app/shop/page.tsx\n<b>상품</b>", "[전체 [가게 상품]]", ["[가게 상품]", "[가게 [전체 상품]]", "[전체 상품]"], "바깥 레이아웃 안에 안쪽 레이아웃, 그 안에 페이지가 들어갑니다."),
      x("메뉴는 보이는데 페이지 내용이 안 보여요", '// app/docs/layout.tsx\nexport default function Layout({ children }: { children: React.ReactNode }) {\n  return (\n    <section>\n      <nav>문서 메뉴</nav>\n¦      <main></main>\n    </section>\n  );\n}', "      <main>{children}</main>", "레이아웃이 children을 그리지 않으면 페이지가 들어갈 자리가 없습니다."),
      b("/about으로 가는 '소개' 링크를 만드세요", '<Link¦ href="/about"¦>¦소개¦</Link>', ['to="/about"', 'src="/about"', "</a>"], "Link의 주소는 a 태그처럼 href에 적습니다."),
    ],
    // 이미지와 스타일
    [
      q("이미지 컴포넌트를 가져오세요", 'import @@0@@ from "next/image";', ["Image"], ["Image", "Img", "image", "Picture"], "크기를 줄이고 필요할 때 불러와 줍니다."),
      q("public/cat.png를 화면에 넣으세요", '<Image src=@@0@@ alt="고양이" width={200} height={200} />', ['"/cat.png"'], ['"/cat.png"', '"/public/cat.png"', '"cat.png"', '"public/cat.png"'], "public 폴더의 파일은 /부터 적고 public은 빼고 씁니다."),
      q("부모 상자를 가득 채우는 이미지를 만드세요", '<div style={{ position: "relative", height: 200 }}>\n  <Image src="/hero.png" alt="" @@0@@ />\n</div>', ["fill"], ["fill", "full", "cover", "stretch"], "fill을 쓰면 width와 height 대신 부모의 크기를 따릅니다."),
      q("전체에 쓸 스타일 파일을 가져오세요", '// app/layout.tsx\nimport @@0@@;', ['"./globals.css"'], ['"./globals.css"', "globals.css", '"globals"', "styles"], "맨 위 레이아웃에서 한 번만 가져오면 모든 페이지에 적용됩니다."),
      q("CSS 모듈의 card 클래스를 붙이세요", 'import styles from "./card.module.css";\n\n<div className={@@0@@}>카드</div>', ["styles.card"], ["styles.card", '"card"', "card", "css.card"], "이름이 겹치지 않게 바꿔 주므로 글자 대신 styles에서 꺼냅니다."),
      o("이 페이지의 HTML에서 img의 alt는 무엇일까요?", 'import Image from "next/image";\n\nexport default function Page() {\n  const name = "라떼";\n  return <Image src="/latte.png" alt={`${name} 사진`} width={100} height={80} />;\n}', "라떼 사진", ["name 사진", "/latte.png", "latte"], "alt도 다른 속성처럼 값을 넣어 만들 수 있습니다."),
      x("이미지 페이지를 열면 width가 없다는 에러가 나요", 'import Image from "next/image";\n\nexport default function Page() {\n¦  return <Image src="/logo.png" alt="로고" />;\n}', '  return <Image src="/logo.png" alt="로고" width={120} height={40} />;', "글자로 적은 주소는 크기를 알 수 없어서 width와 height를 적거나 fill을 써야 합니다."),
      b("너비 300, 높이 200인 고양이 사진을 넣으세요 (주소 먼저)", '<Image¦\n  src="/cat.png"¦\n  alt="고양이"¦\n  width={300}¦\n  height={200}¦\n/>', ['src="/public/cat.png"', "size={300}", "</Image>"], "크기를 알려 주면 이미지를 불러오는 동안 화면이 밀리지 않습니다."),
    ],
    // 클라이언트와 제목
    [
      q("이 파일을 브라우저에서도 실행하게 표시하세요", '"use @@0@@";\n\nimport { useState } from "react";', ["client"], ["client", "browser", "server", "state"], "파일 맨 위에 적어야 합니다."),
      q("페이지 제목을 정하는 객체의 이름을 적으세요", 'export const @@0@@ = { title: "소개" };', ["metadata"], ["metadata", "head", "meta", "title"], "이 이름으로 내보내면 탭 제목에 쓰입니다."),
      q("제목의 타입을 가져오세요", 'import type { @@0@@ } from "next";\n\nexport const metadata: Metadata = { title: "홈" };', ["Metadata"], ["Metadata", "Meta", "Head", "PageProps"], "잘못 쓴 속성 이름을 찾아 줍니다."),
      q("검색 결과에 나올 설명을 적으세요", 'export const metadata = {\n  title: "빈칸 카페",\n  @@0@@: "동네에서 가장 조용한 카페",\n};', ["description"], ["description", "content", "text", "summary"], "검색 결과에서 제목 아래에 나올 수 있는 글입니다."),
      q("서버 컴포넌트에서 버튼만 클라이언트 컴포넌트로 쓰세요", '// app/page.tsx (서버 컴포넌트)\nimport { LikeButton } from "./like-button";\n\nexport default function Page() {\n  return <main><h1>글</h1><@@0@@ /></main>;\n}', ["LikeButton"], ["LikeButton", "button", "useClient", "Client"], "움직이는 부분만 작게 나누면 브라우저로 보내는 코드가 줄어듭니다."),
      o("layout의 template이 있으면 탭 제목은 무엇일까요?", '// app/layout.tsx\nexport const metadata = {\n  title: { default: "빈칸 카페", template: "%s | 빈칸 카페" },\n};\n\n// app/menu/page.tsx\nexport const metadata = { title: "메뉴" };', "메뉴 | 빈칸 카페", ["메뉴", "빈칸 카페", "%s | 빈칸 카페"], "%s 자리에 페이지의 제목이 들어갑니다."),
      x("누르는 버튼을 넣었더니 이벤트 핸들러를 넘길 수 없다는 에러가 나요", '¦// 인사 버튼\nexport default function Page() {\n  return <button onClick={() => alert("안녕")}>인사</button>;\n}', '"use client";', "서버 컴포넌트에는 onClick을 쓸 수 없습니다. 브라우저에서 실행할 파일로 표시하세요."),
      b("탭 제목이 '메뉴'가 되게 만드세요", 'export const¦ metadata¦ =¦ {¦ title: "메뉴"¦ }¦;', ["meta", 'title = "메뉴"', "default"], "metadata라는 이름으로 내보내야 Next.js가 찾습니다."),
    ],
  ],
  // 2단계 라우팅
  [
    // 동적 주소
    [
      q("글 번호가 바뀌는 주소의 폴더 이름을 적으세요", "// app/blog/@@0@@/page.tsx\n// /blog/1, /blog/2 ...", ["[id]"], ["[id]", "{id}", ":id", "id"], "대괄호로 감싼 폴더는 어떤 값이든 받습니다."),
      q("주소의 값을 기다려 꺼내세요", "export default async function Page({ params }) {\n  const { id } = @@0@@ params;\n  return <p>{id}번 글</p>;\n}", ["await"], ["await", "use", "async", "return"], "params는 Promise라 서버 컴포넌트에서는 await로 꺼냅니다."),
      q("몇 단계든 모두 받는 폴더 이름을 적으세요", "// app/docs/@@0@@/page.tsx\n// /docs/a, /docs/a/b/c", ["[...slug]"], ["[...slug]", "[slug]", "[slug...]", "(slug)"], "slug는 [\"a\", \"b\", \"c\"]처럼 배열이 됩니다."),
      q("주소의 id를 숫자로 바꾸세요", "const { id } = await params;\nconst post = await getPost(@@0@@(id));", ["Number"], ["Number", "String", "int", "params"], "주소에서 온 값은 늘 문자열입니다."),
      q("params의 타입을 적으세요", "type Props = { params: @@0@@<{ id: string }> };", ["Promise"], ["Promise", "Params", "Partial", "Array"], "기다려야 하는 값이라 Promise로 감쌉니다."),
      o("/shop/shoes/42를 열면 무엇이 보일까요?", "// app/shop/[kind]/[id]/page.tsx\nexport default async function Page({ params }) {\n  const { kind, id } = await params;\n  return <p>{id}-{kind}</p>;\n}", "42-shoes", ["shoes-42", "id-kind", "42-shop"], "폴더 이름과 같은 이름으로 값을 꺼냅니다."),
      x("/user/minji를 열면 이름이 나와야 하는데 비어 있어요", "// app/user/[name]/page.tsx\nexport default async function Page({ params }) {\n  const values = await params;\n¦  const name = values.id;\n  return <p>안녕, {name}</p>;\n}", "  const name = values.name;", "폴더 이름이 [name]이면 값도 name이라는 이름으로 들어 있습니다."),
      b("주소에서 slug를 꺼내세요", "const¦ {¦ slug¦ }¦ =¦ await¦ params¦;", ["params()", "use", "[slug]"], "params를 기다린 뒤 폴더 이름과 같은 이름으로 꺼냅니다."),
    ],
    // 폴더 규칙
    [
      q("주소에 나타나지 않게 페이지를 묶는 폴더 이름을 적으세요", "// app/@@0@@/pricing/page.tsx → /pricing", ["(marketing)"], ["(marketing)", "[marketing]", "marketing", "@marketing"], "소괄호 폴더는 정리하고 레이아웃을 나누는 데만 쓰입니다."),
      q("주소로 열 수 없는 비공개 폴더를 만드세요", "// app/blog/@@0@@/card.tsx", ["_components"], ["_components", "[components]", "(components)", "#components"], "밑줄로 시작하는 폴더는 주소를 만들지 않습니다."),
      q("옆에 함께 그릴 자리를 만드는 폴더 이름을 적으세요", "// app/@@0@@/page.tsx\nexport default function Layout({ children, modal }) {}", ["@modal"], ["@modal", "(modal)", "[modal]", "_modal"], "@로 시작하는 폴더는 layout에 같은 이름의 props로 들어옵니다."),
      q("없는 페이지에서 보일 파일 이름을 적으세요", "// app/@@0@@\nexport default function NotFound() {\n  return <p>없는 페이지예요</p>;\n}", ["not-found.tsx"], ["not-found.tsx", "404.tsx", "error.tsx", "missing.tsx"], "맨 위 app 폴더에 두면 잘못된 주소에서도 보입니다."),
      q("값이 없어도 되는 여러 단계 주소의 폴더 이름을 적으세요", "// app/docs/@@0@@/page.tsx\n// /docs 와 /docs/a/b 모두", ["[[...slug]]"], ["[[...slug]]", "[...slug]", "[slug]", "(...slug)"], "대괄호를 두 번 쓰면 /docs처럼 값이 없는 주소도 받습니다."),
      o("이 파일은 어떤 주소에서 보일까요? (소괄호 폴더)", "// app/(shop)/items/new/page.tsx\nexport default function Page() {\n  return <h1>새 상품</h1>;\n}", "/items/new", ["/shop/items/new", "/(shop)/items/new", "/new"], "소괄호 폴더는 주소에서 빠집니다."),
      x("/docs/a/b를 열면 'a > b'가 나와야 하는데 에러가 나요", '// app/docs/[...slug]/page.tsx\nexport default async function Page({ params }) {\n  const { slug } = await params;\n¦  return <p>{slug.replace("/", " > ")}</p>;\n}', '  return <p>{slug.join(" > ")}</p>;', "[...slug]의 값은 글자가 아니라 배열입니다."),
      b("관리자 묶음의 레이아웃을 만드세요", "export default function AdminLayout(¦{ children }¦)¦ {¦\n  return¦ <section>{children}</section>¦;¦\n}", ["{ page }", "<section />", "children()"], "묶음 폴더마다 레이아웃을 따로 둘 수 있습니다."),
    ],
    // 코드로 이동하기
    [
      q("이동에 쓰는 훅을 가져오세요", 'import { useRouter } from "@@0@@";', ["next/navigation"], ["next/navigation", "next/router", "next/link", "react"], "app 폴더에서는 next/navigation을 씁니다. next/router는 예전 방식용입니다."),
      q("버튼을 누르면 /done으로 옮기세요", 'const router = useRouter();\n<button onClick={() => router.@@0@@("/done")}>완료</button>', ["push"], ["push", "go", "open", "link"], "push는 뒤로 가기로 돌아올 수 있게 기록을 남깁니다."),
      q("뒤로 가기 버튼을 만드세요", "<button onClick={() => router.@@0@@()}>뒤로</button>", ["back"], ["back", "prev", "return", "undo"], "브라우저의 뒤로 가기와 같습니다."),
      q("지금 주소를 읽어 메뉴를 표시하세요", 'const path = @@0@@();\nconst active = path === "/menu";', ["usePathname"], ["usePathname", "useRouter", "usePath", "useLocation"], "/menu?page=2처럼 뒤에 붙은 검색 값은 빼고 돌려줍니다."),
      q("주소의 검색 값을 읽으세요", '// /list?sort=new\nconst sort = useSearchParams().@@0@@("sort");', ["get"], ["get", "find", "read", "param"], "없는 값을 읽으면 null이 나옵니다."),
      o("/list?page=3에서 무엇이 보일까요?", '"use client";\nimport { usePathname, useSearchParams } from "next/navigation";\n\nexport function Info() {\n  const path = usePathname();\n  const page = useSearchParams().get("page");\n  return <p>{path} {page} {typeof page}</p>;\n}', "/list 3 string", ["/list?page=3 3 string", "/list 3 number", "/list page string"], "경로와 검색 값은 따로 읽고, 검색 값은 문자열입니다."),
      x("로그인 뒤 뒤로 가면 로그인 화면이 다시 나와요", '"use client";\nimport { useRouter } from "next/navigation";\n\nexport function Login() {\n  const router = useRouter();\n¦  const done = () => router.push("/home");\n  return <button onClick={done}>로그인</button>;\n}', '  const done = () => router.replace("/home");', "push는 기록을 쌓습니다. replace는 지금 기록을 바꿔서 로그인 화면이 남지 않아요."),
      b("검색어를 주소에 담아 /search로 옮기세요", "router¦.push(¦`/search?q=${¦encodeURIComponent(q)¦}`¦)¦;", [".link(", "q()", "{q}"], "검색어에 &나 빈칸이 있어도 안전하게 바꿔서 넣습니다."),
    ],
    // 돌려보내기와 proxy
    [
      q("이름이 바뀐 가게의 옛 주소를 새 주소로 영구히 보내세요", "if (shop.oldName === name) {\n  @@0@@(`/shop/${shop.name}`);\n}", ["permanentRedirect"], ["permanentRedirect", "redirect", "notFound", "foreverRedirect"], "redirect는 잠깐, permanentRedirect는 완전히 옮겼다고 알려 줍니다."),
      q("글이 없으면 없는 페이지로 보내세요", "const post = await getPost(id);\nif (!post) @@0@@();", ["notFound"], ["notFound", "redirect", "error", "return404"], "가장 가까운 not-found.tsx가 보입니다."),
      q("요청을 먼저 받는 proxy 파일의 함수를 내보내세요", "// proxy.ts\nexport function @@0@@(request: NextRequest) {}", ["proxy"], ["proxy", "handler", "GET", "route"], "Next.js 16부터 middleware가 proxy로 이름이 바뀌었습니다."),
      q("proxy가 /admin 아래에서만 실행되게 하세요", 'export const config = { @@0@@: "/admin/:path*" };', ["matcher"], ["matcher", "path", "route", "only"], "필요한 주소에만 실행해야 다른 페이지가 느려지지 않습니다."),
      q("요청을 그대로 지나가게 하세요", "return NextResponse.@@0@@();", ["next"], ["next", "pass", "continue", "ok"], "막을 이유가 없으면 원래 페이지로 보냅니다."),
      o("로그인하지 않고 /me를 열면 어디로 갈까요?", '// app/me/page.tsx\nimport { redirect } from "next/navigation";\n\nexport default function Page() {\n  const user = null;\n  if (!user) redirect("/login");\n  redirect("/home");\n}', "/login", ["/home", "/me", "/login 다음 /home"], "redirect를 부르면 바로 멈추므로 아래 줄은 실행되지 않습니다."),
      x("로그인하지 않아도 관리자 화면이 보여요", '// app/admin/page.tsx\nimport { redirect } from "next/navigation";\n\nexport default function Page() {\n  const user = null; // 로그인하지 않음\n¦  if (!user) redirect;\n  return <h1>관리자 화면</h1>;\n}', '  if (!user) redirect("/login");', "괄호로 부르지 않으면 함수 이름만 적은 것이라 아무 일도 일어나지 않습니다."),
      b("/old로 온 요청을 /new로 돌려보내세요", 'return¦ NextResponse¦.redirect(¦new URL("/new", request.url)¦)¦;', [".push(", '"/new"', ".next("], "proxy에서는 전체 주소가 필요해 new URL로 만듭니다."),
    ],
  ],
  // 3단계 데이터 불러오기
  [
    // 서버에서 읽기
    [
      q("서버 컴포넌트에서 데이터를 기다리세요", "export default @@0@@ function Page() {\n  const posts = await getPosts();\n}", ["async"], ["async", "await", "use", "client"], "서버 컴포넌트는 async 함수로 만들 수 있습니다."),
      q("응답을 JSON으로 바꾸세요", "const res = await fetch(url);\nconst posts = await res.@@0@@();", ["json"], ["json", "data", "parse", "body"], "json()도 기다려야 하는 함수입니다."),
      q("응답이 실패면 오류를 내세요", 'if (!res.@@0@@) throw new Error("불러오지 못했어요");', ["ok"], ["ok", "error", "success", "done"], "fetch는 404나 500에도 예외를 던지지 않아 직접 확인해야 합니다."),
      q("서로 상관없는 두 요청을 동시에 보내세요", "const [user, posts] = await @@0@@([\n  getUser(),\n  getPosts(),\n]);", ["Promise.all"], ["Promise.all", "Promise", "await", "Array.of"], "하나씩 기다리는 것보다 빠릅니다."),
      q("이 파일이 브라우저로 새어 나가지 않게 막으세요", 'import "@@0@@";\n\nexport async function getSecret() {}', ["server-only"], ["server-only", "use server", "server", "no-client"], "클라이언트 컴포넌트가 가져오면 빌드할 때 오류로 알려 줍니다."),
      o("서버 컴포넌트는 무엇을 보여 줄까요?", "async function getItems() {\n  return [\"사과\", \"배\"];\n}\n\nexport default async function Page() {\n  const items = await getItems();\n  return <p>{items.length}개: {items.join(\", \")}</p>;\n}", "2개: 사과, 배", ["개: ", "2개: 사과배", "[object Promise]"], "데이터를 다 받은 뒤 HTML을 만들어 보냅니다."),
      x("개수가 나와야 하는데 '개'만 보여요", 'async function getItems() {\n  return ["사과", "배"];\n}\n\nexport default async function Page() {\n¦  const items: any = getItems();\n  return <p>{items.length}개</p>;\n}', "  const items: any = await getItems();", "await가 없으면 items는 배열이 아니라 Promise입니다."),
      b("글 목록을 불러와 posts에 담으세요", "const¦ posts¦ =¦ await¦ getPosts()¦;", ["useEffect", "getPosts", "async"], "서버 컴포넌트에서는 이펙트 없이 바로 기다립니다."),
    ],
    // 요청 정보 읽기
    [
      q("쿠키를 읽는 함수를 가져오세요", 'import { cookies } from "@@0@@";', ["next/headers"], ["next/headers", "next/cookies", "next/server", "react"], "cookies와 headers는 모두 next/headers에 있습니다."),
      q("theme 쿠키의 값을 읽으세요", 'const store = await cookies();\nconst theme = store.get("theme")?.@@0@@;', ["value"], ["value", "text", "name", "data"], "get은 이름과 값을 담은 객체를 돌려줍니다."),
      q("주소의 검색 값을 서버에서 읽으세요", "// /list?sort=new\nexport default async function Page({ @@0@@ }) {\n  const { sort } = await searchParams;\n}", ["searchParams"], ["searchParams", "params", "query", "search"], "params는 폴더 이름의 값, searchParams는 ? 뒤의 값입니다."),
      q("정렬 값이 없으면 new를 쓰세요", 'const { sort = @@0@@ } = await searchParams;', ['"new"'], ['"new"', "new", "null", "sort"], "검색 값은 없을 수 있으니 기본값을 준비합니다."),
      q("브라우저 정보를 헤더에서 읽으세요", 'const list = await @@0@@();\nconst agent = list.get("user-agent");', ["headers"], ["headers", "cookies", "request", "params"], "요청할 때 브라우저가 함께 보내는 정보입니다."),
      o("/list?tag=a&tag=b에서 무엇이 보일까요?", "export default async function Page({ searchParams }) {\n  const { tag } = await searchParams;\n  return <p>{Array.isArray(tag) ? tag.length : tag}</p>;\n}", "2", ["a", "b", "a,b"], "같은 이름이 여러 번 나오면 배열로 들어옵니다."),
      x("/list?page=2에서 다음 쪽이 3이어야 하는데 21이 나와요", "export default async function Page({ searchParams }) {\n  const { page } = await searchParams;\n¦  const next = page + 1;\n  return <p>다음: {next}</p>;\n}", "  const next = Number(page) + 1;", "주소에서 온 값은 문자열이라 +로 이어 붙습니다."),
      b("쿠키 저장소를 기다려 store에 담으세요", "const¦ store¦ =¦ await¦ cookies()¦;", ["headers()", "document.cookie", "use"], "cookies는 Promise를 돌려주므로 기다려야 합니다."),
    ],
    // 로딩과 오류 화면
    [
      q("불러오는 동안 보일 파일 이름을 적으세요", "// app/blog/@@0@@\nexport default function Loading() {\n  return <p>불러오는 중</p>;\n}", ["loading.tsx"], ["loading.tsx", "wait.tsx", "spinner.tsx", "suspense.tsx"], "페이지가 준비될 때까지 저절로 보입니다."),
      q("오류가 났을 때 보일 파일의 첫 줄을 적으세요", "// app/blog/error.tsx\n@@0@@;", ['"use client"'], ['"use client"', '"use server"', '"use error"', "import"], "오류 화면은 클라이언트 컴포넌트여야 합니다."),
      q("느린 부분만 감싸 나머지를 먼저 보여 주세요", "<h1>상품</h1>\n<@@0@@ fallback={<p>리뷰 불러오는 중</p>}>\n  <Reviews />\n</Suspense>", ["Suspense"], ["Suspense", "Loading", "Wait", "Lazy"], "제목은 바로 보이고 리뷰는 준비되면 나타납니다."),
      q("오류 내용을 받아 보여 주세요", "export default function ErrorPage({ @@0@@ }) {\n  return <p>문제가 생겼어요: {error.message}</p>;\n}", ["error"], ["error", "message", "e", "children"], "배포한 뒤에는 서버 오류의 자세한 내용이 가려집니다."),
      q("전체 레이아웃의 오류까지 잡는 파일 이름을 적으세요", "// app/@@0@@", ["global-error.tsx"], ["global-error.tsx", "error.tsx", "root-error.tsx", "layout-error.tsx"], "맨 위 레이아웃을 대신하므로 html과 body도 직접 그려야 합니다."),
      o("Suspense 안쪽이 끝나면 무엇이 보일까요?", 'import { Suspense } from "react";\n\nasync function Slow() {\n  await new Promise((r) => setTimeout(r, 500));\n  return <b>리뷰 3개</b>;\n}\n\nexport default function Page() {\n  return <p>상품 <Suspense fallback="로딩">{<Slow />}</Suspense></p>;\n}\n// 1초 뒤 화면', "상품 리뷰 3개", ["상품 로딩", "상품 로딩 리뷰 3개", "리뷰 3개"], "안쪽이 준비되면 fallback이 진짜 내용으로 바뀝니다."),
      x("제목이 바로 떠야 하는데 느린 목록까지 기다려요", 'import { Suspense } from "react";\nimport { SlowList } from "./slow-list";\n\nexport default function Page() {\n¦  return <Suspense fallback="로딩"><h1>목록</h1><SlowList /></Suspense>;\n}', '  return <><h1>목록</h1><Suspense fallback="로딩"><SlowList /></Suspense></>;', "Suspense는 감싼 것 전체를 기다립니다. 느린 부분만 감싸세요."),
      b("느린 Chart만 로딩 글과 함께 감싸세요", "<Suspense¦ fallback={<p>로딩</p>}¦>¦\n  <Chart />¦\n</Suspense>", ["loading={<p>로딩</p>}", "<Loading>", "await"], "준비되기 전까지 fallback이 보입니다."),
    ],
    // 캐시와 미리 만들기
    [
      q("이 fetch의 결과를 저장해 두고 다시 쓰세요", 'await fetch(url, { cache: "@@0@@" });', ["force-cache"], ["force-cache", "no-store", "save", "always"], "no-store는 요청할 때마다 새로 받습니다."),
      q("받은 결과를 60초마다 새로 받게 하세요", "await fetch(url, { next: { @@0@@: 60 } });", ["revalidate"], ["revalidate", "timeout", "refresh", "cache"], "60초가 지나면 다음 요청 때 뒤에서 새로 받아 옵니다."),
      q("미리 만들 글 번호를 알려 주는 함수를 내보내세요", 'export async function @@0@@() {\n  return [{ id: "1" }, { id: "2" }];\n}', ["generateStaticParams"], ["generateStaticParams", "getStaticPaths", "generateMetadata", "staticParams"], "빌드할 때 이 주소들의 페이지를 미리 만들어 둡니다."),
      q("한 요청 안에서 같은 조회를 한 번만 하게 하세요", 'import { cache } from "react";\n\nexport const getUser = @@0@@(async (id) => db.user(id));', ["cache"], ["cache", "memo", "once", "useMemo"], "여러 컴포넌트가 불러도 같은 요청에서는 결과를 함께 씁니다."),
      q("fetch 결과에 이름표를 붙이세요", 'await fetch(url, { next: { @@0@@: ["posts"] } });', ["tags"], ["tags", "name", "keys", "label"], "나중에 이 이름표로 저장된 결과를 새로 고칠 수 있습니다."),
      o("React의 cache로 감싸면 몇 번 실행될까요?", 'import { cache } from "react";\nlet runs = 0;\nconst getName = cache(async (id: number) => { runs++; return `사용자${id}`; });\n\nexport default async function Page() {\n  await getName(1);\n  await getName(1);\n  await getName(2);\n  return <p>{runs}번</p>;\n}\n// 처음 연 화면', "2번", ["1번", "3번", "0번"], "같은 값으로 부르면 다시 쓰고, 다른 값이면 새로 실행합니다."),
      x("한 번만 불러와야 하는데 두 번 불러와요", 'import { cache } from "react";\nlet runs = 0;\nconst load = async () => { runs++; return "글"; };\nconst getPost = cache(load);\n\nexport default async function Page() {\n  const [a, b] = await Promise.all([getPost(),\n¦    load()]);\n  return <p>{runs}번 불러옴</p>; }', "    getPost()]);", "cache로 감싼 함수를 불러야 결과를 함께 씁니다. 원래 함수를 부르면 다시 실행돼요."),
      b("항상 새로 받는 fetch를 만드세요", 'const res¦ =¦ await¦ fetch(¦url¦, { cache: "no-store" }¦)¦;', ['{ cache: "force-cache" }', "use(", "{ fresh: true }"], "주식 가격처럼 늘 최신이어야 하는 데이터에 씁니다."),
    ],
  ],
  // 4단계 서버 액션과 API
  [
    // 서버 액션과 폼
    [
      q("이 파일의 함수들을 서버 액션으로 만드세요", '"use @@0@@";\n\nexport async function addPost(formData: FormData) {}', ["server"], ["server", "client", "action", "form"], "브라우저에서 불러도 서버에서 실행됩니다."),
      q("폼을 서버 액션에 연결하세요", "<form @@0@@={addPost}>\n  <button>저장</button>\n</form>", ["action"], ["action", "onSubmit", "method", "submit"], "자바스크립트를 아직 불러오지 못했어도 폼이 동작합니다."),
      q("폼에서 체크한 태그를 모두 꺼내세요", 'const tags = formData.@@0@@("tag");', ["getAll"], ["getAll", "get", "all", "values"], "이름이 같은 체크박스가 여러 개면 get은 첫 번째 값만 줍니다."),
      q("서버에서도 빈 제목을 막으세요", 'const title = String(formData.get("title")).@@0@@();\nif (!title) return { error: "제목을 쓰세요" };', ["trim"], ["trim", "cut", "clean", "check"], "브라우저의 검사는 건너뛸 수 있어 서버에서 꼭 다시 확인합니다."),
      q("글 번호를 미리 넣어 둔 액션을 만드세요", "const removeThis = removePost.@@0@@(null, post.id);\n\n<form action={removeThis}><button>삭제</button></form>", ["bind"], ["bind", "call", "with", "apply"], "액션의 첫 번째 인자로 post.id가 들어갑니다."),
      o("액션은 어떤 값을 돌려줄까요?", '"use server";\n\nexport async function check(formData: FormData) {\n  const age = Number(formData.get("age"));\n  if (!age) return "나이를 쓰세요";\n  return age >= 14 ? "가입" : "보호자 동의";\n}\n// age 칸을 비우고 보냄', "나이를 쓰세요", ["가입", "보호자 동의", "null"], '빈 칸은 ""이고 Number("")는 0이라 첫 조건에서 걸립니다.'),
      x("폼을 보냈는데 저장된 제목이 null이에요", '// 폼: <input name="title" />\n"use server";\n\nexport async function addPost(formData: FormData) {\n¦  const title = formData.get("name");\n  await db.post.create({ title });\n}', '  const title = formData.get("title");', "입력칸의 name 속성에 적은 이름으로 꺼내야 합니다."),
      b("폼 데이터를 받는 서버 액션의 첫 줄을 만드세요", "export¦ async¦ function¦ addTodo(¦formData: FormData¦)¦ {", ["event", "client", "await"], "서버 액션은 꼭 async 함수여야 합니다."),
    ],
    // 저장한 다음
    [
      q("저장한 뒤 글 목록 페이지를 새로 만들게 하세요", 'await savePost();\n@@0@@("/posts");', ["revalidatePath"], ["revalidatePath", "refreshPath", "redirect", "reload"], "저장해 둔 옛 화면 대신 새 데이터로 다시 그립니다."),
      q("저장한 글의 페이지로 보내세요", "const post = await savePost();\n@@0@@(`/posts/${post.id}`);", ["redirect"], ["redirect", "push", "Link", "navigate"], "서버 액션에서도 redirect로 옮길 수 있습니다."),
      q("보내는 동안 버튼 글자를 바꾸세요", 'const { pending } = @@0@@();\nreturn <button disabled={pending}>{pending ? "저장 중" : "저장"}</button>;', ["useFormStatus"], ["useFormStatus", "useFormState", "usePending", "useStatus"], "form 안쪽에 있는 컴포넌트에서 불러야 합니다."),
      q("액션의 결과를 화면에 보여 주세요", "const [state, action] = @@0@@(save, null);\n<form action={action}>{state?.error}</form>", ["useActionState"], ["useActionState", "useState", "useAction", "useFormStatus"], "액션이 돌려준 값이 state에 담깁니다."),
      q("내가 바꾼 결과를 바로 다음 화면에서 보게 하세요", '"use server";\nimport { @@0@@ } from "next/cache";\n\nexport async function save() {\n  await db.save();\n  updateTag("posts");\n}', ["updateTag"], ["updateTag", "cacheTag", "refreshTag", "useTag"], "서버 액션 안에서만 쓰며, 이름표가 붙은 캐시를 바로 버립니다."),
      o("액션 다음 줄은 실행될까요?", '"use server";\nimport { redirect } from "next/navigation";\n\nexport async function save() {\n  console.log("저장");\n  redirect("/done");\n  console.log("끝");\n}\n// 서버 터미널에 나오는 것', "저장", ["저장\n끝", "끝", "/done"], "redirect를 부르면 함수가 거기서 멈춥니다. 필요한 일은 그 앞에 두세요."),
      x("저장한 뒤 목록을 새로 고쳐야 하는데 옛 목록이 보여요", '"use server";\nimport { revalidatePath } from "next/cache";\nimport { redirect } from "next/navigation";\n\nexport async function save() {\n  await db.save();\n¦  redirect("/posts"); revalidatePath("/posts");\n}', '  revalidatePath("/posts"); redirect("/posts");', "redirect 뒤의 코드는 실행되지 않습니다. 새로 고침을 먼저 부르세요."),
      b("저장하고, 목록을 새로 고친 뒤, 목록으로 보내세요", 'await savePost()¦;¦\nrevalidatePath("/posts")¦;¦\nredirect("/posts")¦;', ['router.push("/posts")', "return", 'useEffect("/posts")'], "redirect는 함수를 끝내므로 항상 마지막에 둡니다."),
    ],
    // API 만들기
    [
      q("/api/posts 주소가 되는 파일 이름을 적으세요", "// app/api/posts/@@0@@\nexport async function GET() {}", ["route.ts"], ["route.ts", "page.tsx", "api.ts", "index.ts"], "화면은 page, API는 route 파일로 만듭니다."),
      q("새 글을 받는 요청을 처리하세요", "export async function @@0@@(request: Request) {\n  const body = await request.json();\n}", ["POST"], ["POST", "post", "GET", "create"], "함수 이름은 HTTP 방식 이름을 대문자로 적습니다."),
      q("목록을 JSON으로 돌려주세요", "export async function GET() {\n  return Response.@@0@@(posts);\n}", ["json"], ["json", "send", "data", "text"], "객체와 배열을 JSON 글자로 바꿔 보냅니다."),
      q("새로 만들었다는 뜻의 상태 코드로 응답하세요", "return Response.json(post, { @@0@@: 201 });", ["status"], ["status", "code", "statusCode", "ok"], "200은 성공, 201은 새로 만들었다는 뜻입니다."),
      q("보낼 내용 없이 지웠다고 응답하세요", "export async function DELETE() {\n  await removePost();\n  return new Response(null, { status: @@0@@ });\n}", ["204"], ["204", "200", "404", "500"], "204는 성공했지만 보낼 내용이 없다는 뜻입니다."),
      o("이 API는 어떤 글자를 보낼까요?", '// app/api/sum/route.ts\nexport async function GET(request: Request) {\n  const url = new URL(request.url);\n  const a = Number(url.searchParams.get("a"));\n  const b = Number(url.searchParams.get("b"));\n  return Response.json({ sum: a + b });\n}\n// GET /api/sum?a=2&b=3', '{"sum":5}', ['{"sum":"23"}', "5", '{"a":2,"b":3}'], "숫자로 바꿔 더한 결과를 JSON 객체로 보냅니다."),
      x("GET으로 열면 405 에러가 나요", '// app/api/hello/route.ts\n¦export async function get() {\n  return Response.json({ message: "안녕" });\n}', "export async function GET() {", "함수 이름을 대문자로 적어야 그 요청을 처리합니다."),
      b("{ ok: true }를 JSON으로 돌려주는 GET을 만드세요", "export async function¦ GET()¦ {¦\n  return¦ Response.json(¦{ ok: true }¦);¦\n}", ["get()", "res.send(", "{ ok = true }"], "Response.json이 알맞은 헤더도 붙여 줍니다."),
    ],
    // 요청과 응답 다루기
    [
      q("요청 본문을 글자 그대로 읽으세요", "export async function POST(request: Request) {\n  const raw = await request.@@0@@();\n}", ["text"], ["text", "json", "string", "body"], "서명을 확인할 때처럼 원래 글자가 필요하면 json 대신 text를 씁니다."),
      q("API 주소의 id를 꺼내세요", "// app/api/posts/[id]/route.ts\nexport async function GET(request: Request, { @@0@@ }) {\n  const { id } = await params;\n}", ["params"], ["params", "query", "id", "searchParams"], "두 번째 인자에 주소의 값이 들어 있습니다."),
      q("잘못된 요청이라고 알려 주세요", 'if (!body.title) {\n  return Response.json({ error: "제목이 필요해요" }, { status: @@0@@ });\n}', ["400"], ["400", "200", "500", "302"], "400번대는 보낸 쪽, 500번대는 서버 쪽 문제입니다."),
      q("비밀 키가 다르면 막으세요", 'const key = request.headers.@@0@@("x-api-key");\nif (key !== process.env.API_KEY) return new Response(null, { status: @@1@@ });', ["get", "401"], ["get", "401", "find", "200"], "401은 누구인지 확인되지 않았다는 뜻입니다."),
      q("브라우저에 쿠키를 저장하세요", 'const store = await cookies();\nstore.@@0@@("theme", "dark");', ["set"], ["set", "add", "put", "save"], "쿠키 저장은 서버 액션이나 route 파일에서 할 수 있습니다."),
      o("제목 없이 보내면 상태 코드는 무엇일까요?", 'export async function POST(request: Request) {\n  const { title } = await request.json();\n  if (!title) return Response.json({ error: "제목" }, { status: 400 });\n  return Response.json({ title }, { status: 201 });\n}\n// 본문: {"title": ""}', "400", ["201", "200", "500"], "빈 문자열은 거짓이라 첫 조건에서 돌려보냅니다."),
      x("없는 글이면 404여야 하는데 200으로 응답해요", 'const posts: Record<string, string> = { "1": "첫 글" };\n\nexport async function GET(request: Request) {\n  const id = new URL(request.url).searchParams.get("id") ?? "";\n  if (!posts[id])\n¦    return Response.json({ error: "없어요", status: 404 });\n  return Response.json({ title: posts[id] });\n}', '    return Response.json({ error: "없어요" }, { status: 404 });', "상태 코드는 내용이 아니라 두 번째 인자에 적습니다."),
      b("요청 본문에서 title을 꺼내세요", "const¦ { title }¦ =¦ await¦ request¦.json()¦;", ["request.body", ".text", "[title]"], "본문을 읽을 때는 기다려야 합니다."),
    ],
  ],
  // 5단계 실전과 배포
  [
    // 설정과 배포
    [
      q("배포용으로 앱을 만드세요", "npm run @@0@@", ["build"], ["build", "dev", "start", "deploy"], "타입 오류도 이때 함께 찾아 줍니다."),
      q("서버에서 환경 변수를 읽으세요", "const url = process.@@0@@.DATABASE_URL;", ["env"], ["env", "config", "secret", "vars"], "비밀 값은 코드에 적지 않고 환경 변수에 둡니다."),
      q("비밀 값을 적는 파일 이름을 적으세요", "# @@0@@\nDATABASE_URL=...", [".env.local"], [".env.local", "env.txt", "secret.ts", "next.config.ts"], ".gitignore에 넣어 저장소에 올라가지 않게 하세요."),
      q("다른 사이트의 이미지를 쓰게 허용하세요", '// next.config.ts\nimages: {\n  @@0@@: [{ hostname: "cdn.example.com" }],\n}', ["remotePatterns"], ["remotePatterns", "domains", "allow", "hosts"], "허용한 곳의 이미지만 크기를 줄여 보여 줍니다."),
      q("옛 주소를 새 주소로 영구히 옮기세요", 'async redirects() {\n  return [{ source: "/old", destination: "/new", @@0@@: true }];\n}', ["permanent"], ["permanent", "forever", "status", "always"], "검색 엔진에도 주소가 완전히 바뀌었다고 알려 줍니다."),
      o("브라우저 코드에서 읽으면 무엇이 보일까요?", '// .env.local\n// API_KEY=abc\n// NEXT_PUBLIC_NAME=카페\n\n"use client";\nexport default function Page() {\n  return <p>[{process.env.API_KEY}] [{process.env.NEXT_PUBLIC_NAME}]</p>;\n}\n// 브라우저에서 다 그린 뒤', "[] [카페]", ["[abc] [카페]", "[abc] []", "[] []"], "NEXT_PUBLIC_으로 시작하는 값만 브라우저로 보냅니다."),
      x("비밀 키가 브라우저 코드에 그대로 들어 있어요", '// lib/pay.ts — 서버에서만 쓰는 파일\nimport "server-only";\n\n// .env.local의 이름도 똑같이 고친다\n¦const key = process.env.NEXT_PUBLIC_PAY_SECRET;\n\nexport const canPay = () => Boolean(key);', "const key = process.env.PAY_SECRET;", "NEXT_PUBLIC_을 붙이면 브라우저로 나가는 코드에 값이 들어갈 수 있습니다. 비밀 값에는 붙이지 마세요."),
      b("환경 변수가 없으면 바로 멈추게 하세요", 'if (¦!¦process.env.DATABASE_URL¦)¦ throw¦ new Error("DATABASE_URL이 없어요")¦;', ["return", "process.DATABASE_URL", "catch"], "나중에 이상한 곳에서 멈추는 것보다 원인을 찾기 쉽습니다."),
    ],
    // use cache
    [
      q("이 함수의 결과를 저장해 두게 하세요", 'async function getPosts() {\n  "use @@0@@";\n  return db.posts();\n}', ["cache"], ["cache", "client", "server", "memo"], "next.config에서 cacheComponents를 켜야 쓸 수 있습니다."),
      q("저장해 둘 시간을 정하세요", '"use cache";\n@@0@@("hours");', ["cacheLife"], ["cacheLife", "cacheTime", "revalidate", "cacheTag"], "seconds, minutes, hours, days 같은 이름을 쓸 수 있습니다."),
      q("저장한 결과에 이름표를 붙이세요", '"use cache";\n@@0@@("posts");', ["cacheTag"], ["cacheTag", "cacheName", "cacheLife", "updateTag"], "글을 고쳤을 때 이 이름표가 붙은 결과만 버릴 수 있습니다."),
      q("use cache를 쓸 수 있게 설정을 켜세요", "// next.config.ts\nconst nextConfig = {\n  @@0@@: true,\n};", ["cacheComponents"], ["cacheComponents", "useCache", "cache", "staticPages"], "이 설정을 켜면 저장할 부분을 직접 고르게 됩니다."),
      q("cacheLife와 cacheTag를 가져오세요", 'import { cacheLife, cacheTag } from "@@0@@";', ["next/cache"], ["next/cache", "next/headers", "react", "next/server"], "revalidatePath와 updateTag도 같은 곳에 있습니다."),
      o("같은 글을 두 번 부르면 서버에 몇 번 찍힐까요?", 'async function getPost(id: number) {\n  "use cache";\n  console.log("조회", id);\n  return `글 ${id}`;\n}\n\n// 저장된 것이 없는 상태에서\nawait getPost(1);\nawait getPost(1);', "조회 1", ["조회 1\n조회 1", "글 1\n글 1", "아무것도 안 나온다"], "두 번째는 저장된 결과를 돌려주고 함수 안을 실행하지 않습니다."),
      x("결과를 몇 시간 저장하려는데 모르는 cacheLife 이름이라는 에러가 나요", 'import { cacheLife } from "next/cache";\n\nasync function getMenu() {\n  "use cache";\n¦  cacheLife("hour");\n  return ["라떼", "모카"];\n}', '  cacheLife("hours");', "정해진 이름은 seconds, minutes, hours, days, weeks, max입니다."),
      b("하루 동안 저장하는 함수의 앞부분을 만드세요", 'async function getMenu()¦ {¦\n  "use cache"¦;¦\n  cacheLife("days")¦;', ['"use client"', "cacheTag(1)", 'revalidate("days")'], "함수 안 맨 첫 줄에 use cache를 적습니다."),
    ],
    // 빠르고 친절한 화면
    [
      q("무거운 컴포넌트를 필요할 때 불러오세요", 'import dynamic from "next/dynamic";\n\nconst Chart = @@0@@(() => import("./chart"));', ["dynamic"], ["dynamic", "import", "lazyLoad", "await"], "첫 화면에서 받는 코드가 줄어듭니다."),
      q("무거운 컴포넌트를 받는 동안 보일 것을 정하세요", 'const Map = dynamic(() => import("./map"), {\n  @@0@@: () => <p>지도 불러오는 중</p>,\n});', ["loading"], ["loading", "fallback", "wait", "pending"], "Suspense의 fallback과 같은 일을 합니다."),
      q("구글 글꼴을 가져오세요", 'import { Noto_Sans_KR } from "@@0@@";', ["next/font/google"], ["next/font/google", "next/google", "google/fonts", "next/font"], "글꼴 파일을 우리 사이트에서 직접 보내 줍니다."),
      q("방문 통계 스크립트는 화면이 뜬 뒤 불러오세요", '<Script src="/stats.js" strategy=@@0@@ />', ['"lazyOnload"'], ['"lazyOnload"', '"beforeInteractive"', '"first"', '"async"'], "급하지 않은 스크립트를 미루면 화면이 빨리 뜹니다."),
      q("화면에 보이는 링크도 미리 불러오지 않게 하세요", '<Link href="/huge" @@0@@={false}>자료실</Link>', ["prefetch"], ["prefetch", "preload", "cache", "lazy"], "Link는 보통 화면에 보이면 다음 페이지를 미리 받아 둡니다."),
      o("서버가 만든 HTML에는 무엇이 있을까요?", '// app/page.tsx\nimport dynamic from "next/dynamic";\nconst Heavy = dynamic(() => import("./heavy"));\n\nexport default function Page() {\n  return <p>시작 <Heavy /></p>;\n}\n\n// app/heavy.tsx\nexport default function Heavy() { return <b>차트</b>; }', "시작 차트", ["시작", "시작 Heavy", "차트"], "dynamic은 코드를 나눌 뿐, 서버에서는 여전히 내용을 함께 그립니다."),
      x("브라우저에서만 그리려는데 서버 컴포넌트에서 쓸 수 없다는 에러가 나요", '¦// 지도를 브라우저에서만 그린다\nimport dynamic from "next/dynamic";\n\nconst Map = dynamic(() => import("./map"), { ssr: false });\n\nexport default function MapBox() {\n  return <Map />;\n}', '"use client";', "ssr: false는 클라이언트 컴포넌트 안에서만 쓸 수 있습니다."),
      b("Editor 컴포넌트를 나눠서 불러오세요", 'const¦ Editor¦ =¦ dynamic(¦() =>¦ import("./editor")¦)¦;', ['require("./editor")', "await", "Suspense("], "누르기 전에는 필요 없는 편집기 같은 것에 알맞습니다."),
    ],
    // 검색과 공유
    [
      q("글마다 다른 제목을 만드는 함수를 내보내세요", "export async function @@0@@({ params }) {\n  const { id } = await params;\n  return { title: `${id}번 글` };\n}", ["generateMetadata"], ["generateMetadata", "metadata", "getTitle", "generateStaticParams"], "데이터에 따라 제목이 달라질 때 씁니다."),
      q("검색 엔진에 페이지 목록을 알려 주는 파일 이름을 적으세요", "// app/@@0@@\nexport default function sitemap() {\n  return [{ url: \"https://example.com\" }];\n}", ["sitemap.ts"], ["sitemap.ts", "sitemap.html", "pages.ts", "robots.ts"], "/sitemap.xml 주소가 저절로 만들어집니다."),
      q("검색 엔진이 관리자 페이지를 보지 않게 하세요", '// app/robots.ts\nreturn { rules: { userAgent: "*", @@0@@: "/admin" } };', ["disallow"], ["disallow", "block", "deny", "hide"], "부탁일 뿐 막는 것은 아니니 로그인 확인은 따로 해야 합니다."),
      q("링크를 공유할 때 보일 정보를 적으세요", 'export const metadata = {\n  @@0@@: { title: "빈칸 카페", images: ["/share.png"] },\n};', ["openGraph"], ["openGraph", "share", "social", "og"], "메신저에 링크를 보내면 이 제목과 그림이 보입니다."),
      q("상대 주소 앞에 붙을 사이트 주소를 정하세요", 'export const metadata = {\n  metadataBase: new @@0@@("https://example.com"),\n};', ["URL"], ["URL", "Link", "Base", "String"], "공유 이미지 주소는 전체 주소여야 해서 필요합니다."),
      o("/post/7을 열면 탭 제목은 무엇일까요?", '// app/post/[id]/page.tsx\nexport async function generateMetadata({ params }) {\n  const { id } = await params;\n  const title = Number(id) > 5 ? "새 글" : "옛 글";\n  return { title: `${title} ${id}` };\n}\n// (layout에 template 없음)', "새 글 7", ["옛 글 7", "새 글", "[id]"], "주소의 값으로 제목을 계산해 돌려줍니다."),
      x("탭 제목이 '메뉴'여야 하는데 바뀌지 않아요", '// app/menu/page.tsx\n¦const metadata = { title: "메뉴" };\n\nexport default function Page() {\n  return <h1>메뉴</h1>;\n}', 'export const metadata = { title: "메뉴" };', "내보내지 않으면 Next.js가 metadata를 찾을 수 없습니다."),
      b("글 제목을 탭 제목으로 돌려주세요", "const post¦ =¦ await¦ getPost(id)¦;¦\nreturn¦ { title: post.title }¦;", ["metadata", "document.title", "post.title()"], "generateMetadata 안에서 데이터를 불러와도 됩니다."),
    ],
  ],
];
