import type { BetterAuthOptions } from "better-auth";
import type { Pool } from "pg";
import { KAKAO_EMAIL_DOMAIN } from "./kakao";

/**
 * Better Auth 설정. 앱(auth.ts)과 마이그레이션 스크립트(scripts/migrate.ts)가 함께 쓴다.
 * 스키마에 영향을 주는 설정(플러그인, 추가 필드)은 반드시 여기에 둬야
 * 마이그레이션이 같은 테이블을 만든다.
 */
/**
 * 사이트 주소. BETTER_AUTH_URL이 있으면 그것을, Vercel이면 운영 도메인을 쓴다.
 * 둘 다 없으면 Better Auth가 요청 주소에서 알아낸다 (로컬 개발).
 */
function baseURL() {
  if (process.env.BETTER_AUTH_URL) return process.env.BETTER_AUTH_URL;
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  return vercel ? `https://${vercel}` : undefined;
}

/** 구글 로그인: 두 키가 모두 있을 때만 켠다 */
export const googleEnabled = Boolean(process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET);

/**
 * 카카오 로그인: REST API 키(KAKAO_CLIENT_ID)가 있을 때 켠다.
 * 클라이언트 시크릿은 카카오 앱에서 켰을 때만 필요하다 (켜 두는 것을 권장).
 */
export const kakaoEnabled = Boolean(process.env.KAKAO_CLIENT_ID);

/**
 * 비밀번호 로그인: 운영에서는 끈다 (가입·로그인은 구글로만).
 * 로컬 개발에서 data/test-account.json 계정을 쓰려면 .env.local에 DEV_PASSWORD_LOGIN=1.
 * Vercel에서는 값이 있어도 켜지지 않는다.
 */
export const passwordEnabled = process.env.DEV_PASSWORD_LOGIN === "1" && !process.env.VERCEL;

export function authOptions(pool: Pool) {
  return {
    baseURL: baseURL(),
    database: pool,
    emailAndPassword: {
      enabled: passwordEnabled,
      disableSignUp: true, // 개발용이라도 새 가입은 받지 않는다 (가입은 구글 로그인으로)
      minPasswordLength: 8,
    },
    // 계정 페이지에서 직접 탈퇴할 수 있게 한다.
    // 세션·계정 연결은 Better Auth가, 학습 기록은 progress 테이블의 ON DELETE CASCADE가 함께 지운다
    user: { deleteUser: { enabled: true } },
    socialProviders: {
      ...(googleEnabled && {
        google: {
          clientId: process.env.GOOGLE_CLIENT_ID!,
          clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
          prompt: "select_account" as const, // 여러 구글 계정 중 고르게
        },
      }),
      ...(kakaoEnabled && {
        kakao: {
          clientId: process.env.KAKAO_CLIENT_ID!,
          ...(process.env.KAKAO_CLIENT_SECRET && { clientSecret: process.env.KAKAO_CLIENT_SECRET }),
          disableDefaultScope: true,
          scope: ["profile_nickname"],
          mapProfileToUser: (profile) => ({
            name: profile.kakao_account?.profile?.nickname || "카카오 사용자",
            email: `${profile.id}@${KAKAO_EMAIL_DOMAIN}`,
            emailVerified: false,
            image: undefined,
          }),
        },
      }),
    },
    // 예전에 이메일+비밀번호로 가입한 계정은 같은 이메일의 구글 로그인에 이어 붙여 기록을 지킨다.
    // 그 이메일은 인증된 적이 없지만, 비밀번호 로그인을 꺼 두었으므로 미리 가입해 둔 사람이
    // 그 계정에 들어갈 길이 없다. 비밀번호 로그인이 켜진 로컬 개발에서는 기본값(인증 필요)을 쓴다.
    account: {
      accountLinking: { requireLocalEmailVerified: passwordEnabled },
      encryptOAuthTokens: true, // DB가 새어도 구글·카카오 토큰은 바로 쓸 수 없게
    },
    databaseHooks: {
      account: {
        create: {
          // 구글(또는 카카오) 로그인이 붙는 순간, 확인 전에 생긴 접근 수단은 지운다:
          // 예전 비밀번호(credential)와 그 계정에 남아 있던 세션. 새 구글 세션은 이 다음에 만들어진다.
          after: async (acc) => {
            if (passwordEnabled || acc.providerId === "credential") return;
            await pool.query(`DELETE FROM account WHERE "userId" = $1 AND "providerId" = 'credential'`, [acc.userId]);
            await pool.query(`DELETE FROM session WHERE "userId" = $1`, [acc.userId]);
          },
        },
      },
    },
  } satisfies BetterAuthOptions;
}
