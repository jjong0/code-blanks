import "server-only";
import { betterAuth } from "better-auth";
import { nextCookies } from "better-auth/next-js";
import { authOptions } from "./auth-options";
import { pool } from "./db";

// 테이블은 `npm run db:migrate` 로 만든다 (scripts/migrate.ts)
export const auth = betterAuth({
  ...authOptions(pool),
  // 서버 액션 안에서 로그인/로그아웃해도 쿠키가 설정되게 (항상 마지막 플러그인)
  plugins: [nextCookies()],
});
