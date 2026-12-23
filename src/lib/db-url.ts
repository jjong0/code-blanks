/**
 * DB 연결 주소 고르기. 앱(db.ts)과 마이그레이션(scripts/migrate.ts)이 함께 쓴다.
 *
 * - 직접 넣은 DATABASE_URL이 있으면 그것을 쓴다.
 * - 없으면 Supabase 연동이 넣어 주는 POSTGRES_URL을 쓴다. (Neon 연동은 DATABASE_URL을 바로 넣어 준다)
 * - 마이그레이션(DDL)은 풀러를 거치지 않는 주소(POSTGRES_URL_NON_POOLING)가 있으면 그것을 쓴다.
 *
 * TLS를 쓰는 주소는 서버 인증서와 이름까지 확인한다(verify-full). 확인하지 않으면 중간에서 DB인 척하는 서버를 알아챌 수 없다.
 * Supabase만 예외: 자체 서명 인증서라 "self-signed certificate in certificate chain"으로 실패하므로 암호화만 한다.
 */
export function databaseUrl(kind: "app" | "migrate" = "app"): string {
  const env = process.env;
  const url =
    kind === "migrate"
      ? (env.DATABASE_URL_UNPOOLED ?? env.POSTGRES_URL_NON_POOLING ?? env.DATABASE_URL ?? env.POSTGRES_URL)
      : (env.DATABASE_URL ?? env.POSTGRES_URL);
  if (!url) {
    throw new Error("DB 주소가 없어요. .env.local에 DATABASE_URL을 넣거나 Vercel에서 DB를 연결해 주세요.");
  }
  return withTls(url);
}

function withTls(url: string) {
  const u = new URL(url);
  const mode = u.searchParams.get("sslmode");
  if (mode && mode !== "disable") {
    if (/\.supabase\.(com|co)$/.test(u.hostname)) {
      u.searchParams.set("uselibpqcompat", "true");
    } else {
      u.searchParams.delete("uselibpqcompat");
      u.searchParams.set("sslmode", "verify-full");
    }
  }
  return u.toString();
}
