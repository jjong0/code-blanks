# 빈칸 코딩

코드의 빈칸을 블록으로 고르거나 직접 써서 채우며 언어를 익히는 학습 사이트. Next.js 16 (App Router) + TypeScript.

## 실행

```bash
npm install
cp .env.example .env.local   # BETTER_AUTH_SECRET 채우기
npm run db:local             # 터미널 1: 로컬 Postgres (PGlite, 설치 없음, 포트 54322)
npm run db:migrate           # 터미널 2: 테이블 만들기 (처음 한 번, 여러 번 돌려도 안전)
npm run dev                  # http://localhost:3000
```

Docker나 설치한 Postgres가 있으면 `db:local` 대신 그 주소를 `DATABASE_URL`에 넣으면 돼요.

## 구조

```
src/
  app/
    page.tsx                    홈: 소개, 문제 방식 선택, 언어 목록
    learn/[lang]/page.tsx       언어별 단계 지도 (입문 → 기초 → 중급 → 고급 → 실전)
    learn/[lang]/[tier]/page.tsx 단계 레슨 (언어 6개 × 단계 5개, 빌드 때 미리 생성)
    login/page.tsx              로그인·회원가입
    actions/progress.ts         진도 저장 서버 액션
  components/
    LessonRunner.tsx            레슨 진행: 하트, 채점, 오답 재출제, 결과 화면
    TierPath.tsx                아래로 구불구불 내려가는 유닛 지도 (유닛마다 레슨 2개, 첫 레슨을 끝내면 다음 유닛이 열림)
    CodeEditor.tsx              줄 번호·하이라이트가 있는 코드 블록과 빈칸
  lib/
    lessons.ts                  단계 이름, 채점·잠금 규칙 등 도우미
    content/<언어>.ts           언어별 빈칸 문제 (5단계 × 20문제, 주제별 유닛마다 5문제씩)
    content/more/<언어>.ts      유닛마다 두 번째 레슨 (유닛마다 8문제: 빈칸 5, 출력, 버그, 만들기)
    content/output/<언어>.ts    출력 맞히기 문제 (단계마다 4개, 레슨마다 하나씩)
    content/bug/<언어>.ts       버그 찾기 문제 (단계마다 4개, 레슨마다 하나씩)
    content/task/<언어>.ts      실무 과제 (업무 요청을 받고 코드 하나를 완성, 단계 끝에 하나)
    content/build/<언어>.ts     코드 만들기 문제 (단계마다 4개, 레슨 끝에 하나씩)
    progress.ts                 학습 기록 (로그인 전 localStorage, 로그인 후 서버)
scripts/check-content.ts        문제 데이터 검사
```

## 문제 추가하기

`src/lib/content/<언어>.ts`의 단계(`tiers`)마다 `questions` 배열에 추가합니다.

```ts
q(
  "카운터 상태를 만드세요",                      // 문제
  "const [count, setCount] = @@0@@(0);",         // @@n@@ = n번째 빈칸 (0부터 순서대로)
  ["useState"],                                  // 정답. 여러 답 허용: [["let", "var"]]
  ["useState", "useEffect", "useRef"],           // 블록 후보 (정답 + 오답 2개 이상)
  "useState는 [값, 바꾸는 함수]를 돌려줍니다.", // 해설
),
```

추가한 뒤에는 검사를 돌리세요. 빈칸 순서, 정답 수, 블록 후보 누락·중복을 확인합니다.

```bash
npm run check:content
```

진도는 `"언어/단계/레슨"` 키(예: `"java/2/3"`)에 맞힌 문제 수로 저장돼요. 예전 형식(`"java": 4`, `"java/2": 6`)은 그 단계 1번 레슨 기록으로 자동 변환됩니다.

## 로그인과 저장

- 인증: [Better Auth](https://www.better-auth.com) **구글·카카오 로그인**만 씁니다. 처음 로그인하면 계정이 만들어져요. 비밀번호는 받지 않아요.
  - 구글 로그인은 `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`이 둘 다 있을 때만 켜져요.
  - 예전에 이메일·비밀번호로 가입한 계정은 같은 이메일의 구글 로그인에 이어지고, 그때 예전 비밀번호와 세션은 지워져요 (`auth-options.ts`의 `databaseHooks`).
  - 로컬 개발에서 테스트 계정(`data/test-account.json`)으로 로그인하려면 `.env.local`에 `DEV_PASSWORD_LOGIN=1`. 새 가입은 막혀 있고, Vercel에서는 켜지지 않아요.
  - 카카오 로그인은 닉네임만 받아요 (비즈 앱이 아니라 이메일 없음). 카카오에서 연결을 끊으면 웹훅 `/api/kakao/unlink`가 계정을 지워요 (`KAKAO_ADMIN_KEY` 필요).
  - `/account`에서 계정을 직접 지울 수 있어요. `/privacy`는 개인정보처리방침이에요.
- DB: Postgres (`pg` 드라이버). 주소는 `DATABASE_URL` 하나로 정해요.
  - 로컬: `npm run db:local`이 [PGlite](https://pglite.dev)(Postgres를 Node 안에서 돌리는 것)를 띄워요. 데이터는 `data/pglite`.
  - 테이블: `npm run db:migrate` (`scripts/migrate.ts`) — Better Auth 테이블(user, session, account, verification) + `progress`.
- `progress` 테이블: `user_id`(user 삭제 시 함께 삭제), `xp`, `done`(JSONB, `{"java/2/3": 5}`), `mode`.
  레슨 결과는 행을 잠근 트랜잭션 안에서 더해서, 동시에 저장돼도 XP가 사라지지 않아요.

| 상태 | 기록 저장 위치 |
|---|---|
| 로그인 전 | 이 브라우저의 localStorage |
| 처음 로그인 | 브라우저 기록을 계정으로 옮기고 브라우저 쪽은 비움 |
| 로그인 후 | 서버 Postgres. XP는 서버 액션(`src/app/actions/progress.ts`)이 직접 계산 |
| 로그아웃 | 화면 기록을 비움 (계정 기록은 서버에 그대로) |

관련 파일: `src/lib/db.ts`, `src/lib/auth.ts`, `src/lib/auth-options.ts`, `src/lib/auth-client.ts`,
`src/app/api/auth/[...all]/route.ts`, `scripts/migrate.ts`, `src/components/Account.tsx`, `src/components/LoginForm.tsx`.

로컬 테스트 계정은 `data/test-account.json`에 있어요 (개발용, git 제외).

## 배포 (Vercel + Neon 예시)

1. [Neon](https://neon.tech)(또는 Supabase)에서 Postgres 프로젝트를 만들고 연결 문자열을 복사해요.
   서버리스에서는 **pooled** 주소(호스트에 `-pooler`)를 쓰고, 끝에 `?sslmode=require`가 있어야 해요.
2. GitHub에 올리고 Vercel에서 가져와요(Import).
3. Vercel 프로젝트의 환경 변수:

   | 이름 | 값 |
   |---|---|
   | `DATABASE_URL` | 1의 연결 문자열 |
   | `BETTER_AUTH_SECRET` | `openssl rand -base64 32`로 만든 값 (로컬 값과 다르게) |
   | `BETTER_AUTH_URL` | 배포 주소, 예: `https://code-blanks.vercel.app` |
   | `DATABASE_POOL_MAX` | `1`~`3` (선택) |
   | `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` | 구글 로그인 |
   | `KAKAO_CLIENT_ID`, `KAKAO_CLIENT_SECRET`, `KAKAO_ADMIN_KEY` | 카카오 로그인 (REST API 키, 그 키의 카카오 로그인 시크릿, 연결 해제 웹훅용 어드민 키) |

4. 배포하면 Vercel이 `vercel-build` 스크립트(`db:migrate` → `next build`)를 실행해서 테이블도 함께 만들어요.

다른 곳(Railway, Render, 자체 서버)도 같아요: 환경 변수 3개를 넣고, `npm run db:migrate` 후 `npm run build && npm start`.

## 아직 없는 것

- 네이버 로그인.
- 문제 DB: 지금 문제는 코드(`content/*.ts`)에 있어요. 관리 화면이 필요해지면 테이블로 옮기고 `getLanguage`/`getTier`를 DB 조회로 바꿉니다.
