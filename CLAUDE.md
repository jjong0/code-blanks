@AGENTS.md

# 빈칸 코딩

코드의 빈칸을 블록으로 고르거나 직접 써서 채우는 학습 사이트. Next.js 16 + Better Auth + Postgres(`pg`).
이 저장소는 **공개(public)** 저장소다.

## 비밀 정보 — 절대 커밋하지 않는다

- `.env.local`, `.env`, `.env.production` 등 실제 값이 든 env 파일은 커밋하지 않는다. 커밋해도 되는 건 값이 빈 `.env.example`뿐이다.
- `BETTER_AUTH_SECRET`, `DATABASE_URL`(비밀번호 포함), API 키, 토큰을 코드, 주석, README, 테스트, 커밋 메시지에 쓰지 않는다. 코드에서는 항상 `process.env.*`로 읽는다.
- `data/` 폴더(로컬 DB, `data/test-account.json`의 테스트 계정)는 커밋하지 않는다.
- `.gitignore`의 env, `/data/` 규칙을 지우거나 약하게 바꾸지 않는다.
- 커밋 전에 `git diff --cached`로 비밀 값이 없는지 확인한다. 비밀 값이 보이면 커밋하지 말고 사용자에게 알린다.
- 이미 푸시된 비밀 값은 기록에서 지워도 남는다. 지우는 것보다 먼저 **키를 새로 바꾸라고** 사용자에게 알린다.

## 실행

```bash
npm run db:local     # 로컬 Postgres (PGlite, 포트 54322) — 켜 둔 채로
npm run db:migrate   # 테이블 만들기 (여러 번 실행해도 안전)
npm run dev
```

## 검사 (변경 후)

```bash
npm run check:content   # 문제 데이터
npx tsc --noEmit
npm run lint
npm run build
```

## 구조 메모

- 문제: `src/lib/content/<언어>.ts`, 언어마다 5단계 × 20문제(단계당 5문제짜리 레슨 4개, `LESSON_SIZE`/`TIER_SIZE`). 빈칸은 `@@n@@`, 0부터 순서대로.
- 유닛: 레슨마다 주제가 있다. 단계의 `units: [주제, 설명][]` 4개가 레슨 1~4이고, 화면에서는 레슨을 "유닛"이라고 부른다. 문제는 **배열 순서**로 유닛에 들어간다(빈칸 0~4번이 유닛 1, 출력·버그·만들기는 n번째가 유닛 n). 문제를 넣거나 바꿀 때 그 유닛 주제에 맞춘다.
- 유닛마다 레슨이 2개다. 레슨 번호 1~4는 유닛 1~4의 첫 레슨(위의 문제들), 5~8은 유닛 1~4의 두 번째 레슨이고 `src/lib/content/more/<언어>.ts`의 `[단계][유닛]`에 8문제씩 있다(빈칸 5, `o`, `x`, `b` 순서). 번호를 바꾸면 저장된 진도가 어긋나니 바꾸지 않는다.
- 푸는 방법 안내는 보드가 아니라 `LessonRunner.tsx`의 `HINTS`에 있고 문제 제목 바로 아래에 나온다.
- 디자인: 얇은 선(1px)과 얕은 그림자, 글자 굵기는 400/600/700까지만 쓴다. 두꺼운 아래 테두리(키보드 키 모양)와 800 굵기는 투박해 보여서 뺐으니 다시 넣지 않는다. 노랑은 빈칸과 지금 할 곳, 언어 색은 지도와 아이콘, 가장 중요한 버튼은 무채색(`--go`).
- 첫 화면: `Hero.tsx`가 `src/lib/hero-puzzles.ts`의 코드를 무작위로 하나 보여 주고, 빈칸을 채우면 실행 결과만큼 `src/lib/tower.ts`(three.js)의 블록이 쌓인다. 코드를 넣을 때는 실제로 실행해 개수를 확인한다. three.js는 커서 첫 화면에서만 화면이 뜬 뒤 따로 불러오고, 다 멈추면 그리기도 멈춘다. 3D가 안 되면 글로 된 결과만 보인다. 넓은 노란 바탕은 첫 화면에만 쓴다. 문제 방식 고르기(`ModePicker`)는 첫 화면이 아니라 언어 지도 위쪽에 있다.
- 검색(SEO): 사이트 주소는 `src/lib/site.ts`. 새 페이지에는 `title`, `description`, `alternates.canonical`을 넣는다. `openGraph`는 루트 레이아웃에만 둔다(페이지에 쓰면 공유 이미지가 빠진다). 사이트맵은 문제 데이터에서 저절로 만들어진다. 공유 이미지는 `npx tsx scripts/og-image.tsx`로 다시 만든다.
- 보안 헤더(CSP)는 `next.config.ts`에 있다. 외부 스크립트·이미지·API를 새로 쓰면 거기에 주소를 넣어야 막히지 않는다. 서버 액션은 누구나 아무 값으로 부를 수 있으니 받은 값의 종류와 범위를 꼭 확인한다.
- 언어 로고: `public/logos/<언어>.svg`(Devicon 2.16.0에서 받은 각 언어의 로고, `LangLogo`로 표시). 로고의 색과 모양은 바꾸지 않는다.
- 지금 풀 레슨은 `currentLesson()`(`src/lib/lessons.ts`)이 정하고, 첫 화면 "이어서 풀기"와 지도가 같이 쓴다. 마지막으로 연 언어는 브라우저의 `code-blanks:last`에만 저장한다. 지도의 체크는 유닛의 레슨 2개를 다 끝냈을 때만 보인다.
- 잠금: 유닛의 첫 레슨을 끝내면 그 유닛의 두 번째 레슨과 다음 유닛이 함께 열린다. 단계 완료는 첫 레슨 4개만 본다(이미 끝낸 단계가 다시 잠기지 않게).
- 출력 맞히기 문제: `src/lib/content/output/<언어>.ts`, 단계마다 4개, 빈칸 문제 뒤에 하나씩. `o(제목, 코드, 정답 출력, 오답 2~3개, 설명)`. 정답은 실제로 실행해 확인하고 넣는다.
- 버그 찾기 문제: `src/lib/content/bug/<언어>.ts`, 단계마다 4개, 출력 맞히기 뒤에 하나씩. `x(증상, 코드, 고친 줄, 설명)`, 틀린 줄 맨 앞에 `¦`. 9줄 이하, 고칠 곳이 그 한 줄뿐이어야 한다. 버그 코드와 고친 코드를 둘 다 실행해 확인하고 넣는다.
- 실무 과제: `src/lib/content/task/<언어>.ts`, 단계마다 하나(모두 30개). 업무 요청 → 문제 5개 이상 → 완성 코드. 주소 `/learn/<언어>/<단계>/task`, 진도 키는 레슨 번호 0(`"react/1/0"`). 풀지 않아도 단계 완료에 영향이 없다. `p(질문, 보기, 설명)`(방법 고르기)은 첫 보기가 정답이고 보기마다 코드 리뷰를 쓴다. 완성 코드와 버그 코드는 실제로 실행해 확인하고 넣는다.
- 클라이언트 요청(중상급용): `src/lib/content/request/<언어>.ts`(지금은 JavaScript, TypeScript, Python, React). 배열의 n번째 단계에서 블록으로 채우고(`/request`, 진도 키 레슨 번호 -1), **다음 단계에서 같은 요청을 처음부터 직접 쓴다**(`/write`, 레슨 번호 -2). 단계 수준에 맞는 **직접 쓰기 전용 요청**은 `<언어>Solos`에 따로 넣는다(`/solo`, 레슨 번호 -3, 4단계부터: 직접 쓰기는 블록보다 한 단계 위에서 시작한다). 비동기 함수나 객체를 돌려주는 함수는 `check`(대신 불러 보고 비교할 값을 만드는 코드)로 검사하고, 검사마다 `given`에 상황을 글로 적는다. `blocks`가 없는 요구는 직접 쓸 때만 나온다. 실행 결과로 채점하고, 다 맞으면 요구가 더해지며 앞 요구의 검사도 계속 맞아야 한다. 요구에 없는 조건은 검사에 넣지 않는다. 오답 블록은 어디에 넣어도 검사에 걸려야 한다. 단계가 잠겨 있어도 풀 수 있다. 힌트를 다 열어야 모범 코드를 볼 수 있고, 보면 기록과 XP가 남지 않는다. 쓰던 코드는 브라우저의 `code-blanks:draft:<언어>/<단계>/<blocks|write|solo>`에 저장한다.
- 사용자 코드 실행: `public/run-worker.js`(워커)에서만 한다. 이 파일만 CSP가 다르다(실행은 되고 네트워크는 막힘). 페이지에서 `eval`을 쓰거나 사이트 전체 CSP에 `unsafe-eval`을 넣지 않는다. 2초가 지나면 워커를 꺼서 무한 반복을 멈춘다.
- React 요청은 값이 아니라 화면으로 채점한다. JSX는 `ts-worker.ts`가 `src/lib/jsx-compile.ts`로 바꾸고(반복문과 함수마다 `__tick`을 넣어 무한 반복을 멈춘다), 격리된 iframe `public/react-frame.html`이 실제 React로 그려 `check`의 `ui`(이름으로 찾아 누르고, 쓰고, 읽는 도구. 시계는 가짜라 `ui.wait`가 바로 끝난다)로 검사한 뒤 같은 자리에 `preview` props로 눌러 볼 화면을 띄운다. 검사 도구는 `src/lib/react-harness.ts`이고 check:content도 jsdom에서 같은 코드를 쓴다. 이 파일들이나 react 버전을 바꾸면 `npm run build:react-frame`을 다시 실행한다. iframe은 `allow-same-origin`을 주지 않고, 실행할 때마다 새로 연다. 끝나지 않는 요청을 만드는 검사는 `ui.onClose`에서 답해 준다. jsdom과 실제 브라우저가 다를 수 있으니(포커스 등) 새 `ui` 기능은 브라우저에서도 확인한다.
- Python 요청은 `public/py-worker.js`가 Pyodide(정식 Python, 처음 한 번 약 6MB)로 실행한다. 실행과 비교는 `src/lib/py-runner.ts`의 Python 코드가 하고 check:content도 같은 코드를 쓴다. 실행기 파일은 `scripts/copy-python.mjs`가 npm install 뒤와 배포할 때 `public/pyodide/<버전>/`에 복사하며 깃에는 올리지 않는다. 버전을 바꾸면 `PYODIDE_VERSION`도 바꾼다.
- TypeScript 요청은 타입도 채점한다: `src/lib/ts-worker.ts`가 브라우저에서 typescript를 불러와(TypeScript 요청 화면에서만) `src/lib/ts-check.ts`로 검사하고, 오류가 없으면 타입을 지운 코드를 실행한다. 타입 검사는 `typed`(통과해야 함)와 `rejects`(타입 오류가 나야 함)로 적는다. 기본 타입 선언과 한국어 오류 문구는 `public/ts-lib.json`에 있고, typescript 버전을 바꾸면 `npm run build:ts-lib`로 다시 만든다.
- 레슨 완료는 맞힌 수가 5(`LESSON_SIZE`) 이상인지로 본다. 기록은 레슨을 끝까지 풀었을 때만 남는다. 레슨 길이가 바뀌어도 완료가 풀리지 않게 하려는 것이니 길이 비교로 되돌리지 않는다.
- 코드 만들기 문제: `src/lib/content/build/<언어>.ts`, 단계마다 레슨 수(4)만큼, 레슨 끝에 하나씩 붙는다. `b(제목, 코드, 오답블록, 설명)`의 코드는 블록 사이를 `¦`로 나누고, 블록 앞 공백·줄바꿈은 블록에 붙인다. 실제로 여러 줄로 쓰는 코드(JSX 속성, 객체, map 등)는 꼭 줄을 나눈다.
- 진도 키는 `"언어/단계/레슨"`(예: `"java/2/3"`). 레슨 주소는 `/learn/<언어>/<단계>/<레슨>`. XP는 서버 액션 `src/app/actions/progress.ts`가 계산한다.
- 로그인은 구글·카카오만 쓴다 (카카오는 닉네임만, 이메일 칸에는 `<회원번호>@kakao.code-blanks.invalid`). 비밀번호 로그인은 로컬 개발 전용(`DEV_PASSWORD_LOGIN=1`, Vercel에서는 꺼짐)이고 새 가입은 막혀 있다.
- Better Auth 스키마에 영향을 주는 설정은 `src/lib/auth-options.ts`에 둔다 (마이그레이션 스크립트가 같이 씀).
- 사용자에게 보이는 글은 한국어로 쓴다.
