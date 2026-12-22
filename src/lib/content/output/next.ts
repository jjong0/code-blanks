import { o, type Output } from "../q";

/** 단계마다 4개 (레슨마다 하나씩, 빈칸 문제 뒤에 나온다). 답은 화면에 보이는 글자나 서버가 돌려주는 값 */
export const nextOutputs: Output[][] = [
  // 1단계 App Router 기초
  [
    o("이 파일은 어느 주소에서 열릴까요?", "// app/blog/page.tsx\nexport default function Page() {\n  return <h1>블로그</h1>;\n}", "/blog", ["/app/blog", "/blog/page", "/page"], "app 폴더 아래 폴더 이름이 주소가 되고, page.tsx가 그 주소의 화면입니다."),
    o("레이아웃과 페이지를 함께 그리면 무엇이 보일까요?", "// app/layout.tsx\nexport default function RootLayout({ children }) {\n  return (\n    <html><body>\n      <p>머리말</p>\n      {children}\n    </body></html>\n  );\n}\n\n// app/page.tsx\nexport default function Page() {\n  return <p>본문</p>;\n}", "머리말\n본문", ["본문", "머리말", "본문\n머리말"], "레이아웃이 페이지를 children으로 받아 감쌉니다."),
    o("이 이미지는 어느 주소에서 열릴까요?", "// 폴더 구조\n// app/page.tsx\n// public/images/logo.png", "/images/logo.png", ["/public/images/logo.png", "/app/images/logo.png", "/logo.png"], "public 폴더 안의 파일은 public을 뺀 주소로 열립니다."),
    o("브라우저 탭에 보이는 제목은 무엇일까요?", '// app/about/page.tsx\nexport const metadata = { title: "소개" };\n\nexport default function Page() {\n  return <h1>회사 이야기</h1>;\n}', "소개", ["회사 이야기", "about", "Page"], "metadata.title이 HTML의 <title>이 되어 탭에 보입니다."),
  ],
  // 2단계 라우팅
  [
    o("/posts/42 에 가면 무엇이 보일까요?", "// app/posts/[id]/page.tsx\nexport default async function Page({ params }) {\n  const { id } = await params;\n  return <p>글 {id}</p>;\n}", "글 42", ["글 [id]", "글 id", "글 undefined"], "[id] 폴더는 동적 경로라서 주소의 42가 params.id로 들어옵니다."),
    o("괄호 폴더 안의 페이지는 어느 주소일까요?", "// app/(shop)/cart/page.tsx\nexport default function Page() {\n  return <h1>장바구니</h1>;\n}", "/cart", ["/(shop)/cart", "/shop/cart", "/shop"], "(괄호) 폴더는 라우트 그룹이라 주소에 들어가지 않습니다."),
    o("차례로 이동하면 마지막에 어느 주소일까요?", '// 지금 주소는 /a. 한 줄씩, 이동이 끝난 뒤 다음 줄을 실행한다\nrouter.push("/b");\nrouter.replace("/c");\nrouter.back();', "/a", ["/b", "/c", "/"], "replace는 /b의 기록을 /c로 바꿉니다. 그래서 뒤로 가면 /b가 아니라 /a가 나와요."),
    o("이 proxy는 어느 주소에서 실행될까요?", '// proxy.ts\nexport const config = {\n  matcher: ["/dashboard/:path*"],\n};', "/dashboard/settings", ["/about", "/", "/login/dashboard"], ":path*는 /dashboard와 그 아래 모든 주소를 뜻합니다."),
  ],
  // 3단계 데이터 가져오기
  [
    o("서버에서 가져온 데이터로 무엇이 보일까요?", 'async function getPosts() {\n  return ["첫 글", "둘째 글"];\n}\n\nexport default async function Page() {\n  const posts = await getPosts();\n  return <p>글 {posts.length}개</p>;\n}', "글 2개", ["글 0개", "글 [object Promise]개", "글 undefined개"], "async 서버 컴포넌트는 데이터를 await로 기다린 뒤 그립니다."),
    o("/search?q=next 에 가면 무엇이 보일까요?", '// app/search/page.tsx\nexport default async function Page({ searchParams }) {\n  const { q } = await searchParams;\n  return <p>{q ?? "검색어 없음"}</p>;\n}', "next", ["검색어 없음", "q=next", "undefined"], "주소의 ?q=next 는 searchParams로 들어옵니다."),
    o("데이터가 오기 전 잠깐 보이는 글자는 무엇일까요?", "export default function Page() {\n  return (\n    <Suspense fallback={<p>불러오는 중</p>}>\n      <Posts />\n    </Suspense>\n  );\n}", "불러오는 중", ["(빈 화면)", "Posts", "Loading..."], "Suspense는 안쪽이 준비될 때까지 fallback을 보여 줍니다."),
    o("빌드할 때 미리 만드는 글 페이지는 몇 개일까요?", '// app/blog/[slug]/page.tsx\nexport async function generateStaticParams() {\n  return ["a", "b", "c"].map((slug) => ({ slug }));\n}', "3개", ["1개", "0개", "모든 글"], "돌려준 배열의 값마다 페이지를 하나씩, /blog/a, /blog/b, /blog/c를 만듭니다."),
  ],
  // 4단계 서버 액션과 API
  [
    o("이 액션은 무엇을 콘솔에 남길까요?", 'async function save(formData: FormData) {\n  "use server";\n  const title = String(formData.get("title")).trim();\n  console.log(`[${title}]`);\n}\n// 입력칸 title에 "  안녕 "을 쓰고 보냈다', "[안녕]", ["[  안녕 ]", "[title]", "[null]"], "name이 title인 입력칸의 값을 꺼내고, trim으로 앞뒤 공백을 없앱니다."),
    o("redirect 다음 줄은 어떻게 될까요?", '"use server";\n\nexport async function create() {\n  console.log("저장");\n  redirect("/posts");\n  console.log("끝");\n}', "저장", ["저장\n끝", "끝", "아무것도 안 나온다"], "redirect는 그 자리에서 함수를 끝냅니다. 뒤에 할 일이 있으면 앞에 쓰세요."),
    o("GET /api/users/7 은 무엇을 돌려줄까요?", "// app/api/users/[id]/route.ts\nexport async function GET(request: Request, { params }) {\n  const { id } = await params;\n  return Response.json({ id: Number(id) * 10 });\n}", '{"id":70}', ['{"id":"70"}', '{"id":"7"}', '{"id":"710"}'], "주소의 7은 문자열이라 Number()로 바꾼 뒤 10을 곱합니다."),
    o("이 응답의 상태 코드는 무엇일까요?", '// app/api/item/route.ts\nexport async function GET() {\n  return new Response("없음", { status: 404 });\n}', "404", ["200", "500", "없음"], "Response의 두 번째 인자로 상태 코드를 정합니다."),
  ],
  // 5단계 실전 구성
  [
    o("클라이언트 컴포넌트에서 비밀 키를 읽으면 무엇이 보일까요?", '"use client";\n\nexport function Key() {\n  return <p>{process.env.API_SECRET ?? "없음"}</p>;\n}', "없음", ["비밀 키 값", "API_SECRET", "undefined"], "NEXT_PUBLIC_ 이 없는 환경 변수는 브라우저 코드에 들어가지 않아 undefined입니다."),
    o("캐시한 함수를 두 번 부르면 콘솔에는 무엇이 나올까요?", 'async function getCount() {\n  "use cache";\n  console.log("계산");\n  return 1;\n}\n\n// 캐시가 비어 있을 때, 차례로 두 번 부른다\nawait getCount();\nawait getCount();', "계산", ["계산\n계산", "1\n1", "아무것도 안 나온다"], "두 번째는 저장해 둔 결과를 돌려주므로 함수 안쪽이 실행되지 않습니다."),
    o("없는 글을 열면 무엇이 보일까요?", '// app/posts/[id]/not-found.tsx\nexport default function NotFound() {\n  return <p>글이 없어요</p>;\n}\n\n// app/posts/[id]/page.tsx\nexport default async function Page({ params }) {\n  const post = await findPost((await params).id); // null\n  if (!post) notFound();\n  return <p>{post.title}</p>;\n}', "글이 없어요", ["404 This page could not be found.", "null", "(빈 화면)"], "notFound()를 부르면 가장 가까운 not-found.tsx가 그려집니다."),
    o("소개 페이지의 탭 제목은 무엇일까요?", '// app/layout.tsx\nexport const metadata = {\n  title: { template: "%s | 빈칸", default: "빈칸" },\n};\n\n// app/about/page.tsx\nexport const metadata = { title: "소개" };', "소개 | 빈칸", ["소개", "빈칸", "%s | 빈칸"], "페이지의 제목이 레이아웃 template의 %s 자리에 들어갑니다."),
  ],
];
