import "server-only";
import { Pool } from "pg";

/**
 * Postgres 연결 풀.
 * - 배포: Neon, Supabase 등 Postgres 주소를 DATABASE_URL에 넣는다
 *   (서버리스에서는 풀러(pooler) 주소를 쓰는 게 좋다)
 * - 로컬: `npm run db:local` 로 PGlite 서버를 띄우고 그 주소를 쓴다
 * 개발 중 코드가 다시 불려도 풀이 하나만 생기도록 globalThis에 보관한다.
 */
const g = globalThis as unknown as { __pool?: Pool };

function createPool() {
  if (!process.env.DATABASE_URL) {
    throw new Error("DATABASE_URL이 없어요. .env.example을 보고 .env.local에 넣어 주세요.");
  }
  return new Pool({
    connectionString: process.env.DATABASE_URL,
    max: Number(process.env.DATABASE_POOL_MAX ?? 5),
  });
}

export const pool = (g.__pool ??= createPool());
