import type { BetterAuthOptions } from "better-auth";
import type { Pool } from "pg";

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

/** 구글 로그인: 두 키가 모두 있을 때만 켠다 (로컬에서는 없어도 이메일 로그인으로 동작) */
export const googleEnabled = Boolean(process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET);

export function authOptions(pool: Pool) {
  return {
    baseURL: baseURL(),
    database: pool,
    emailAndPassword: {
      enabled: true,
      minPasswordLength: 8,
    },
    // 계정 페이지에서 직접 탈퇴할 수 있게 한다.
    // 세션·계정 연결은 Better Auth가, 학습 기록은 progress 테이블의 ON DELETE CASCADE가 함께 지운다
    user: { deleteUser: { enabled: true } },
    socialProviders: googleEnabled
      ? {
          google: {
            clientId: process.env.GOOGLE_CLIENT_ID!,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
            prompt: "select_account" as const, // 여러 구글 계정 중 고르게
          },
        }
      : {},
    // 같은 이메일로 비밀번호 가입한 계정이 있으면, 그 이메일이 인증된 경우에만 구글을 이어 붙인다
    // (Better Auth 기본값). 이메일 인증이 없는 지금은 "이메일로 로그인해 주세요"로 안내된다.
  } satisfies BetterAuthOptions;
}
