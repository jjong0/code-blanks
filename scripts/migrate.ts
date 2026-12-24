/**
 * DB 테이블 만들기/갱신: npm run db:migrate
 * - Better Auth 테이블 (user, session, account, verification)
 * - 학습 기록 테이블 progress, 문제 신고 테이블 report
 * 여러 번 실행해도 안전하다 (없는 것만 만든다). 배포할 때 빌드 전에 한 번 실행한다.
 */
import { loadEnvConfig } from "@next/env";
import { getMigrations } from "better-auth/db/migration";
import { Pool } from "pg";
import { authOptions } from "../src/lib/auth-options";
import { databaseUrl } from "../src/lib/db-url";

loadEnvConfig(process.cwd()); // Next와 같은 규칙으로 .env.local 등을 읽는다

async function main() {
  const pool = new Pool({ connectionString: databaseUrl("migrate"), max: 1 });
  try {
    const { toBeCreated, toBeAdded, runMigrations } = await getMigrations(
      authOptions(pool),
    );
    if (toBeCreated.length || toBeAdded.length) {
      console.log(
        "Better Auth:",
        [
          ...toBeCreated.map((t) => `${t.table} 만들기`),
          ...toBeAdded.map((t) => `${t.table} 열 추가`),
        ].join(", "),
      );
      await runMigrations();
    } else {
      console.log("Better Auth: 이미 최신");
    }

    await pool.query(`
    CREATE TABLE IF NOT EXISTS progress (
      user_id    TEXT PRIMARY KEY REFERENCES "user"(id) ON DELETE CASCADE,
      xp         INTEGER     NOT NULL DEFAULT 0,
      done       JSONB       NOT NULL DEFAULT '{}'::jsonb,
      mode       TEXT        NOT NULL DEFAULT 'mix',
      updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
    )
  `);
    // 틀린 문제와 복습 날짜 (src/lib/review.ts)
    await pool.query(`ALTER TABLE progress ADD COLUMN IF NOT EXISTS review JSONB NOT NULL DEFAULT '{}'::jsonb`);
    // 연속 학습일 (src/lib/streak.ts)
    await pool.query(`ALTER TABLE progress ADD COLUMN IF NOT EXISTS streak JSONB NOT NULL DEFAULT '{}'::jsonb`);
    // 문제 오류 신고 (src/app/actions/report.ts). 누가 보냈는지는 저장하지 않는다
    await pool.query(`
    CREATE TABLE IF NOT EXISTS report (
      id         BIGINT      GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
      key        TEXT        NOT NULL,
      ask        TEXT        NOT NULL,
      reason     TEXT        NOT NULL,
      note       TEXT        NOT NULL DEFAULT '',
      given      TEXT        NOT NULL DEFAULT '',
      created_at TIMESTAMPTZ NOT NULL DEFAULT now()
    )
  `);
    console.log("progress, report: 준비됨");
  } finally {
    await pool.end();
  }
}

main().catch((e) => {
  console.error(e instanceof Error ? e.message : e);
  process.exit(1);
});
