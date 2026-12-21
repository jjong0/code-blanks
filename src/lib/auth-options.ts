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

export function authOptions(pool: Pool) {
  return {
    baseURL: baseURL(),
    database: pool,
    emailAndPassword: {
      enabled: true,
      minPasswordLength: 8,
    },
  } satisfies BetterAuthOptions;
}
