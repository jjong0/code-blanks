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
- 출력 맞히기 문제: `src/lib/content/output/<언어>.ts`, 단계마다 4개, 빈칸 문제 뒤에 하나씩. `o(제목, 코드, 정답 출력, 오답 2~3개, 설명)`. 정답은 실제로 실행해 확인하고 넣는다.
- 버그 찾기 문제: `src/lib/content/bug/<언어>.ts`, 단계마다 4개, 출력 맞히기 뒤에 하나씩. `x(증상, 코드, 고친 줄, 설명)`, 틀린 줄 맨 앞에 `¦`. 9줄 이하, 고칠 곳이 그 한 줄뿐이어야 한다. 버그 코드와 고친 코드를 둘 다 실행해 확인하고 넣는다.
- 실무 과제: `src/lib/content/task/<언어>.ts`, 단계마다 하나(모두 30개). 업무 요청 → 문제 5개 이상 → 완성 코드. 주소 `/learn/<언어>/<단계>/task`, 진도 키는 레슨 번호 0(`"react/1/0"`). 풀지 않아도 단계 완료에 영향이 없다. `p(질문, 보기, 설명)`(방법 고르기)은 첫 보기가 정답이고 보기마다 코드 리뷰를 쓴다. 완성 코드와 버그 코드는 실제로 실행해 확인하고 넣는다.
- 레슨 완료는 맞힌 수가 5(`LESSON_SIZE`) 이상인지로 본다. 기록은 레슨을 끝까지 풀었을 때만 남는다. 레슨 길이가 바뀌어도 완료가 풀리지 않게 하려는 것이니 길이 비교로 되돌리지 않는다.
- 코드 만들기 문제: `src/lib/content/build/<언어>.ts`, 단계마다 레슨 수(4)만큼, 레슨 끝에 하나씩 붙는다. `b(제목, 코드, 오답블록, 설명)`의 코드는 블록 사이를 `¦`로 나누고, 블록 앞 공백·줄바꿈은 블록에 붙인다. 실제로 여러 줄로 쓰는 코드(JSX 속성, 객체, map 등)는 꼭 줄을 나눈다.
- 진도 키는 `"언어/단계/레슨"`(예: `"java/2/3"`). 레슨 주소는 `/learn/<언어>/<단계>/<레슨>`. XP는 서버 액션 `src/app/actions/progress.ts`가 계산한다.
- 로그인은 구글·카카오만 쓴다 (카카오는 닉네임만, 이메일 칸에는 `<회원번호>@kakao.code-blanks.invalid`). 비밀번호 로그인은 로컬 개발 전용(`DEV_PASSWORD_LOGIN=1`, Vercel에서는 꺼짐)이고 새 가입은 막혀 있다.
- Better Auth 스키마에 영향을 주는 설정은 `src/lib/auth-options.ts`에 둔다 (마이그레이션 스크립트가 같이 씀).
- 사용자에게 보이는 글은 한국어로 쓴다.
