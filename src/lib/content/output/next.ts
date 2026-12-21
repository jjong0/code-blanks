import { o, type Output } from "../q";

/** 단계마다 4개 (레슨마다 하나씩, 빈칸 문제 뒤에 나온다). 답은 화면에 보이는 글자나 서버가 돌려주는 값 */
export const nextOutputs: Output[][] = [
  // 1단계 App Router 기초
  [
    o("이 파일은 어느 주소에서 열릴까요?", "// app/blog/page.tsx\nexport default function Page() {\n  return <h1>블로그</h1>;\n}", "/blog", ["/app/blog", "/blog/page", "/page"], "app 폴더 아래 폴더 이름이 주소가 되고, page.tsx가 그 주소의 화면입니다."),
    o("레이아웃과 페이지를 함께 그리면 무엇이 보일까요?", "// app/layout.tsx\nexport default function RootLayout({ children }) {\n  return (\n    <html><body>\n      <p>머리말</p>\n      {children}\n    </body></html>\n  );\n}\n\n// app/page.tsx\nexport default function Page() {\n  return <p>본문</p>;\n}", "머리말\n본문", ["본문", "머리말", "본문\n머리말"], "레이아웃이 페이지를 children으로 받아 감쌉니다."),
    o("브라우저 탭에 보이는 제목은 무엇일까요?", '// app/about/page.tsx\nexport const metadata = { title: "소개" };\n\nexport default function Page() {\n  return <h1>회사 이야기</h1>;\n}', "소개", ["회사 이야기", "about", "Page"], "metadata.title이 HTML의 <title>이 되어 탭에 보입니다."),
    o("이 페이지에서 콘솔 출력은 어디에 나올까요?", '// app/page.tsx (서버 컴포넌트)\nexport default function Page() {\n  console.log("안녕");\n  return <p>홈</p>;\n}', "서버 터미널에만", ["브라우저 콘솔에만", "둘 다", "어디에도 안 나옴"], "\"use client\"가 없는 컴포넌트는 서버에서만 실행되므로 터미널에 찍힙니다."),
  ],
  // 2단계 라우팅
  [
    o("/posts/42 에 가면 무엇이 보일까요?", "// app/posts/[id]/page.tsx\nexport default async function Page({ params }) {\n  const { id } = await params;\n  return <p>글 {id}</p>;\n}", "글 42", ["글 [id]", "글 id", "글 undefined"], "[id] 폴더는 동적 경로라서 주소의 42가 params.id로 들어옵니다."),
    o("괄호 폴더 안의 페이지는 어느 주소일까요?", "// app/(shop)/cart/page.tsx\nexport default function Page() {\n  return <h1>장바구니</h1>;\n}", "/cart", ["/(shop)/cart", "/shop/cart", "/shop"], "(괄호) 폴더는 라우트 그룹이라 주소에 들어가지 않습니다."),
    o("/search?q=next 에 가면 무엇이 보일까요?", '// app/search/page.tsx\nexport default async function Page({ searchParams }) {\n  const { q } = await searchParams;\n  return <p>{q ?? "검색어 없음"}</p>;\n}', "next", ["검색어 없음", "q=next", "undefined"], "주소의 ?q=next 는 searchParams로 들어옵니다."),
    o("/docs/a/b 에 가면 무엇이 보일까요?", '// app/docs/[...slug]/page.tsx\nexport default async function Page({ params }) {\n  const { slug } = await params;\n  return <p>{slug.join(" > ")}</p>;\n}', "a > b", ["a/b", "b", "[...slug]"], "[...slug]는 나머지 주소 조각을 배열 [\"a\", \"b\"]로 받습니다."),
  ],
  // 3단계 데이터 가져오기
  [
    o("서버에서 가져온 데이터로 무엇이 보일까요?", 'async function getPosts() {\n  return ["첫 글", "둘째 글"];\n}\n\nexport default async function Page() {\n  const posts = await getPosts();\n  return <p>글 {posts.length}개</p>;\n}', "글 2개", ["글 0개", "글 [object Promise]개", "글 undefined개"], "async 서버 컴포넌트는 데이터를 await로 기다린 뒤 그립니다."),
    o("두 요청을 함께 기다리면 무엇이 보일까요?", 'const getName = async () => "민지";\nconst getAge = async () => 20;\n\nexport default async function Page() {\n  const [name, age] = await Promise.all([getName(), getAge()]);\n  return <p>{name} {age}살</p>;\n}', "민지 20살", ["20 민지살", "민지살", "[object Promise] 20살"], "Promise.all은 넣은 순서대로 결과를 배열로 돌려줍니다."),
    o("데이터가 오기 전 잠깐 보이는 글자는 무엇일까요?", "export default function Page() {\n  return (\n    <Suspense fallback={<p>불러오는 중</p>}>\n      <Posts />\n    </Suspense>\n  );\n}", "불러오는 중", ["(빈 화면)", "Posts", "Loading..."], "Suspense는 안쪽이 준비될 때까지 fallback을 보여 줍니다."),
    o("같은 글을 두 번 그리면 getUser는 몇 번 실행될까요?", 'import { cache } from "react";\n\nconst getUser = cache(async (id) => {\n  console.log("조회", id);\n  return { name: "민지" };\n});\n\n// 한 요청 안에서 두 컴포넌트가 getUser(1)을 부른다', "조회 1 (한 번)", ["조회 1 (두 번)", "출력 없음", "조회 undefined"], "React cache()는 한 요청 안에서 같은 인자로 부른 결과를 다시 씁니다."),
  ],
  // 4단계 서버 액션과 API
  [
    o("GET /api/hello 는 무엇을 돌려줄까요?", "// app/api/hello/route.ts\nexport async function GET() {\n  return Response.json({ ok: true, n: 1 + 1 });\n}", '{"ok":true,"n":2}', ['{"ok":true,"n":"1 + 1"}', "ok", '{"ok":"true","n":2}'], "Response.json은 객체를 JSON 문자열로 바꿔 돌려줍니다."),
    o("POST로 {\"name\":\"민지\"}를 보내면 무엇이 돌아올까요?", "// app/api/hi/route.ts\nexport async function POST(request: Request) {\n  const { name } = await request.json();\n  return Response.json({ hi: name });\n}", '{"hi":"민지"}', ['{"name":"민지"}', '{"hi":"name"}', "민지"], "request.json()으로 보낸 본문을 읽고 그 name을 담아 돌려줍니다."),
    o("이 응답의 상태 코드는 무엇일까요?", '// app/api/item/route.ts\nexport async function GET() {\n  return new Response("없음", { status: 404 });\n}', "404", ["200", "500", "없음"], "Response의 두 번째 인자로 상태 코드를 정합니다."),
    o("GET /api/users/7 은 무엇을 돌려줄까요?", "// app/api/users/[id]/route.ts\nexport async function GET(request: Request, { params }) {\n  const { id } = await params;\n  return Response.json({ id: Number(id) * 10 });\n}", '{"id":70}', ['{"id":"70"}', '{"id":"7"}', '{"id":"710"}'], "주소의 7은 문자열이라 Number()로 바꾼 뒤 10을 곱합니다."),
  ],
  // 5단계 실전 구성
  [
    o("클라이언트 컴포넌트에서 비밀 키를 읽으면 무엇이 보일까요?", '"use client";\n\nexport function Key() {\n  return <p>{process.env.API_SECRET ?? "없음"}</p>;\n}', "없음", ["비밀 키 값", "API_SECRET", "undefined"], "NEXT_PUBLIC_ 이 없는 환경 변수는 브라우저 코드에 들어가지 않아 undefined입니다."),
    o("없는 글을 열면 무엇이 보일까요?", '// app/posts/[id]/not-found.tsx\nexport default function NotFound() {\n  return <p>글이 없어요</p>;\n}\n\n// app/posts/[id]/page.tsx\nexport default async function Page({ params }) {\n  const post = await findPost((await params).id); // null\n  if (!post) notFound();\n  return <p>{post.title}</p>;\n}', "글이 없어요", ["404 This page could not be found.", "null", "(빈 화면)"], "notFound()를 부르면 가장 가까운 not-found.tsx가 그려집니다."),
    o("로그인하지 않고 /mypage 에 가면 주소는 어떻게 될까요?", '// app/mypage/page.tsx\nexport default async function Page() {\n  const user = await getUser(); // null\n  if (!user) redirect("/login");\n  return <p>내 페이지</p>;\n}', "/login", ["/mypage", "/mypage/login", "/"], "redirect()는 그 자리에서 렌더를 멈추고 다른 주소로 보냅니다."),
    o("페이지에서 에러가 나면 무엇이 보일까요?", '// app/error.tsx\n"use client";\nexport default function Error() {\n  return <p>문제가 생겼어요</p>;\n}\n\n// app/page.tsx\nexport default function Page() {\n  throw new Error("실패");\n}', "문제가 생겼어요", ["실패", "(빈 화면)", "Error: 실패"], "같은 경로의 error.tsx가 에러를 잡아 대신 그려 줍니다."),
  ],
];
