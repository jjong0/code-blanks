import { b, type Build } from "../q";

/** 단계마다 4개 (레슨마다 하나씩 마지막 문제로 나온다). 블록은 ¦ 로 나눈다 */
export const nextBuilds: Build[][] = [
  // 1단계 App Router 기초
  [
    b("app/page.tsx에 홈 페이지를 만드세요", "export¦ default¦ function¦ Page()¦ {¦\n  return <h1>홈</h1>;¦\n}", ["export const", "module.exports", "render"], "page.tsx는 기본 내보내기(export default) 한 컴포넌트를 그 주소의 페이지로 씁니다."),
    b("모든 페이지를 감싸는 루트 레이아웃을 만드세요", "export default function¦ RootLayout(¦{ children }¦) {¦\n  return <html><body>{children}</body></html>;¦\n}", ["{ page }", "<slot />", "props.page"], "layout은 children으로 그 아래 페이지를 받아 감쌉니다. 루트 레이아웃에는 html과 body가 필요해요."),
    b("다른 페이지로 가는 링크를 만드세요", '<Link¦ href¦=¦"/about"¦>소개</Link>', ["to", "<a href", "src"], "next/link의 Link는 href로 이동할 주소를 받습니다."),
    b("브라우저에서 동작하는 컴포넌트로 표시하세요", '"use client"¦;¦\nimport { useState } from "react";', ['"use server"', "'client'", "export client"], "파일 맨 위에 \"use client\"를 쓰면 상태와 이벤트를 쓰는 클라이언트 컴포넌트가 됩니다."),
  ],
  // 2단계 라우팅
  [
    b("주소의 slug 값을 읽는 동적 페이지를 만드세요", "export default async function¦ Page(¦{ params }¦) {¦\n  const { slug } = await params;¦\n}", ["{ query }", "useRouter()", "{ slug }"], "동적 경로 [slug]의 값은 params로 들어오며, 지금 버전에서는 await로 꺼냅니다."),
    b("버튼을 누르면 /done 으로 이동하세요", "const¦ router¦ =¦ useRouter()¦;¦\nrouter.push(\"/done\");", ["useNavigate()", "redirect", "useLink()"], "클라이언트 컴포넌트에서는 next/navigation의 useRouter().push()로 이동합니다."),
    b("로그인하지 않았으면 /login 으로 보내세요", 'if¦ (!user)¦ {¦\n  redirect(¦"/login"¦);¦\n}', ["router.push(", "return", "navigate("], "서버 컴포넌트에서는 redirect()로 바로 다른 주소로 보냅니다."),
    b("찾는 글이 없으면 404 페이지를 보여 주세요", "if¦ (!post)¦ {¦\n  notFound()¦;¦\n}", ["throw 404", "redirect(\"/404\")", "return null"], "notFound()를 부르면 가장 가까운 not-found 화면이 나옵니다."),
  ],
  // 3단계 데이터 가져오기
  [
    b("async 서버 컴포넌트에서 getPosts()로 글을 불러오세요", "export default async function¦ Page() {¦\n  const posts =¦ await¦ getPosts();¦\n}", ["useEffect", "useState", "then"], "서버 컴포넌트는 async 함수로 만들 수 있어서 데이터를 바로 await 합니다."),
    b("기다리는 동안 \"불러오는 중\"을 보여 주세요", "<Suspense¦ fallback¦={<p>불러오는 중</p>}¦>¦\n  <Posts />¦\n</Suspense>", ["loading", "placeholder", "<Loading"], "Suspense의 fallback은 안쪽이 준비될 때까지 대신 보여 줄 화면입니다."),
    b("결과를 캐시해 두는 함수로 표시하세요", 'async function¦ getPosts()¦ {¦\n  "use cache"¦;¦\n  return db.posts();¦\n}', ['"use client"', '"use server"', "cache:"], "Cache Components에서는 함수 맨 위에 \"use cache\"를 써서 결과를 캐시합니다."),
    b("페이지 제목을 정하는 metadata를 내보내세요", 'export¦ const¦ metadata¦ =¦ {¦\n  title: "소개"¦\n};', ["head", "export default", "<title>"], "page나 layout에서 metadata 객체를 내보내면 <title> 등이 만들어집니다."),
  ],
  // 4단계 서버 액션과 API
  [
    b("폼에서 부를 서버 액션 save를 만드세요", 'async function¦ save(formData)¦ {¦\n  "use server"¦;¦\n}', ['"use client"', "await", "export const"], "함수 안 맨 위에 \"use server\"를 쓰면 클라이언트에서 부를 수 있는 서버 액션이 됩니다."),
    b("폼 제출 때 서버 액션 save를 부르세요", "<form¦ action¦={save}¦>¦\n  <button>저장</button>¦\n</form>", ["onSubmit", "method", "href"], "form의 action에 서버 액션을 넣으면 제출 때 서버에서 실행됩니다."),
    b("GET 요청에 JSON을 돌려주는 라우트 핸들러를 만드세요", "export¦ async¦ function¦ GET()¦ {¦\n  return Response.json({ ok: true });¦\n}", ["get", "default", "handler"], "route.ts에서 HTTP 메서드 이름(GET, POST…)으로 함수를 내보냅니다."),
    b("저장한 뒤 posts 태그의 캐시를 새로 고치세요", 'await¦ savePost(data)¦;¦\nupdateTag(¦"posts"¦);', ["router.refresh(", "reload(", "clearCache("], "서버 액션에서 updateTag()를 부르면 그 태그의 캐시가 바로 새로 고쳐집니다."),
  ],
  // 5단계 실전 구성
  [
    b("화면 맨 위 이미지를 먼저 불러오게 하세요", '<Image¦\n  src="/hero.png"¦\n  alt="대표 이미지"¦\n  preload¦\n/>', ["priority", "lazy", "eager"], "지금 버전에서는 preload 속성으로 중요한 이미지를 먼저 불러옵니다 (예전 priority)."),
    b("서버에서만 쓰는 비밀 키를 읽으세요", "const¦ key¦ =¦ process.env¦.API_SECRET¦;", ["NEXT_PUBLIC_", "window.env", "import.meta.env"], "NEXT_PUBLIC_ 이 없는 환경 변수는 서버에서만 읽히고 브라우저로 가지 않습니다."),
    b("요청마다 실행되는 proxy 함수를 만드세요", "export¦ function¦ proxy(¦request¦)¦ {¦\n  return NextResponse.next();¦\n}", ["middleware", "default", "handler"], "지금 버전에서는 middleware 대신 proxy.ts의 proxy 함수를 씁니다."),
    b("error.tsx 컴포넌트를 retry 버튼과 함께 만드세요", "export default function¦ Error(¦{ retry }¦) {¦\n  return <button onClick={() => retry()}>다시</button>;¦\n}", ["{ reload }", "{ again }", "throw"], "error.tsx는 retry 함수를 받아 같은 화면을 다시 그려 볼 수 있습니다."),
  ],
];
