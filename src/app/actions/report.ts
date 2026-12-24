"use server";

import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { pool } from "@/lib/db";
import { GIVEN_MAX, isReason, NOTE_MAX, reportTarget, type Report } from "@/lib/report";

/** 한 사람이 마구 보내도 DB가 차지 않게: 하루에 받는 수와, 쌓아 두는 수 */
const DAY_LIMIT = 200;
const KEEP_LIMIT = 1000;
/** 관리 화면에서 한 번에 보고 지우는 수 */
const PAGE = 100;

const text = (v: unknown, max: number) => (typeof v === "string" ? v.replaceAll("\0", "").trim().slice(0, max) : "");

/**
 * 문제 오류를 신고한다. 로그인하지 않아도 된다. 누가 보냈는지는 저장하지 않는다.
 * "full": 받을 수 있는 수를 넘었다
 */
export async function sendReport(key: string, reason: string, note: string, given: string): Promise<"ok" | "full" | "bad"> {
  if (typeof key !== "string" || !isReason(reason)) return "bad";
  const target = reportTarget(key);
  const said = text(note, NOTE_MAX);
  if (!target || (reason === "etc" && !said)) return "bad";
  // 문제를 나중에 고쳐도 무엇을 신고했는지 알 수 있게 그때의 질문도 남긴다
  const { rowCount } = await pool.query(
    `INSERT INTO report (key, ask, reason, note, given)
     SELECT $1, $2, $3, $4, $5
     WHERE (SELECT count(*) FROM report) < $6
       AND (SELECT count(*) FROM report WHERE created_at > now() - interval '1 day') < $7`,
    [key, target.ask, reason, said, text(given, GIVEN_MAX), KEEP_LIMIT, DAY_LIMIT],
  );
  return rowCount ? "ok" : "full";
}

/** 관리자: ADMIN_EMAILS에 있고, 구글이 확인해 준 이메일로 로그인한 사람 */
async function isAdmin() {
  const admins = (process.env.ADMIN_EMAILS ?? "").toLowerCase().split(/[\s,]+/).filter(Boolean);
  if (!admins.length) return false;
  const session = await auth.api.getSession({ headers: await headers() });
  return !!session?.user.emailVerified && admins.includes(session.user.email.toLowerCase());
}

/** 받은 신고 수. 관리자가 아니면 null */
export async function countReports(): Promise<number | null> {
  if (!(await isAdmin())) return null;
  const { rows } = await pool.query<{ n: number }>(`SELECT count(*)::int AS n FROM report`);
  return rows[0].n;
}

/** 받은 신고. 오래된 것부터 PAGE개와 전체 수. 관리자가 아니면 null */
export async function listReports(): Promise<{ total: number; reports: Report[] } | null> {
  if (!(await isAdmin())) return null;
  const { rows } = await pool.query<{ id: string; key: string; ask: string; reason: string; note: string; given: string; created_at: Date; total: number }>(
    `SELECT id::text, key, ask, reason, note, given, created_at, count(*) OVER ()::int AS total FROM report ORDER BY id LIMIT ${PAGE}`,
  );
  const reports = rows.map(({ created_at, id, key, ask, reason, note, given }) => {
    const target = reportTarget(key);
    return { id, key, ask, reason, note, given, where: target?.where ?? "지금은 없는 문제", href: target?.href ?? "", at: created_at.toISOString() };
  });
  return { total: rows[0]?.total ?? 0, reports };
}

/** 처리한 신고를 지운다 */
export async function removeReports(ids: string[]): Promise<boolean> {
  if (!Array.isArray(ids) || ids.length > PAGE || !ids.every((id) => typeof id === "string" && /^\d{1,18}$/.test(id)) || !(await isAdmin())) return false;
  await pool.query(`DELETE FROM report WHERE id = ANY($1::bigint[])`, [ids]);
  return true;
}
