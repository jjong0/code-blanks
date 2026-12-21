import type { BetterAuthOptions } from "better-auth";
import type { Pool } from "pg";

/**
 * Better Auth 설정. 앱(auth.ts)과 마이그레이션 스크립트(scripts/migrate.ts)가 함께 쓴다.
 * 스키마에 영향을 주는 설정(플러그인, 추가 필드)은 반드시 여기에 둬야
 * 마이그레이션이 같은 테이블을 만든다.
 */
export function authOptions(pool: Pool) {
  return {
    database: pool,
    emailAndPassword: {
      enabled: true,
      minPasswordLength: 8,
    },
  } satisfies BetterAuthOptions;
}
