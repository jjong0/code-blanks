import "server-only";
import { Pool } from "pg";
import { databaseUrl } from "./db-url";

/**
 * Postgres 연결 풀.
 * - 배포: Vercel에서 Supabase를 연결하면 POSTGRES_URL이 자동으로 들어온다 (db-url.ts)
 * - 로컬: `npm run db:local` 로 PGlite 서버를 띄우고 그 주소를 쓴다
 * 개발 중 코드가 다시 불려도 풀이 하나만 생기도록 globalThis에 보관한다.
 */
const g = globalThis as unknown as { __pool?: Pool };

function createPool() {
  return new Pool({
    connectionString: databaseUrl(),
    max: Number(process.env.DATABASE_POOL_MAX ?? 5),
  });
}

export const pool = (g.__pool ??= createPool());
