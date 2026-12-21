import { timingSafeEqual } from "node:crypto";
import { pool } from "@/lib/db";

/**
 * 카카오 연결 해제 웹훅.
 * 사용자가 카카오 쪽에서 이 서비스와 연결을 끊거나 카카오계정을 지우면 카카오가 이 주소를 부른다.
 * 그 카카오 계정으로 만든 사용자를 지운다 (세션·연결 정보·학습 기록은 ON DELETE CASCADE로 함께 지워진다).
 *
 * - 인증: Authorization: KakaoAK <대표 어드민 키> (Vercel 환경 변수 KAKAO_ADMIN_KEY)
 * - 카카오는 GET(쿼리) 또는 POST(폼)로 app_id, user_id, referrer_type 을 보낸다
 * - 3초 안에 200을 돌려줘야 하며, 사용자가 없어도 200이다
 */
async function handle(request: Request) {
  const adminKey = process.env.KAKAO_ADMIN_KEY;
  if (!adminKey || !sameText(request.headers.get("authorization") ?? "", `KakaoAK ${adminKey}`)) {
    return new Response(null, { status: 401 });
  }

  const params =
    request.method === "POST" ? new URLSearchParams(await request.text()) : new URL(request.url).searchParams;
  const kakaoId = params.get("user_id");
  if (!kakaoId) return new Response(null, { status: 200 });

  try {
    await pool.query(
      `DELETE FROM "user" WHERE id IN (SELECT "userId" FROM account WHERE "providerId" = 'kakao' AND "accountId" = $1)`,
      [kakaoId],
    );
  } catch (error) {
    console.error("kakao unlink: 사용자 삭제 실패", error);
  }
  return new Response(null, { status: 200 });
}

function sameText(a: string, b: string) {
  const x = Buffer.from(a);
  const y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
}

export { handle as GET, handle as POST };
