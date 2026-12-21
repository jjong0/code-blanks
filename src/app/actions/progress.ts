"use server";

import { headers } from "next/headers";
import type { PoolClient } from "pg";
import { auth } from "@/lib/auth";
import { pool } from "@/lib/db";
import { getLesson, lessonKey, lessonXp, modes, normalizeDone, type Mode } from "@/lib/lessons";

export type ServerProgress = { xp: number; done: Record<string, number>; mode: Mode };

type Row = { xp: number; done: unknown; mode: string };

const isMode = (m: unknown): m is Mode => modes.some((x) => x.id === m);

async function userId() {
  const session = await auth.api.getSession({ headers: await headers() });
  return session?.user.id ?? null;
}

function toProgress(row: Row): ServerProgress {
  // done은 JSONB라 객체로 돌아온다
  return { xp: row.xp, done: normalizeDone(row.done), mode: isMode(row.mode) ? row.mode : "mix" };
}

async function load(db: PoolClient | typeof pool, id: string, lock = false) {
  const { rows } = await db.query<Row>(
    `SELECT xp, done, mode FROM progress WHERE user_id = $1${lock ? " FOR UPDATE" : ""}`,
    [id],
  );
  return rows[0] ? toProgress(rows[0]) : null;
}

async function save(db: PoolClient | typeof pool, id: string, p: ServerProgress) {
  await db.query(
    `INSERT INTO progress (user_id, xp, done, mode, updated_at)
     VALUES ($1, $2, $3::jsonb, $4, now())
     ON CONFLICT (user_id) DO UPDATE
       SET xp = EXCLUDED.xp, done = EXCLUDED.done, mode = EXCLUDED.mode, updated_at = now()`,
    [id, p.xp, JSON.stringify(p.done), p.mode],
  );
}

/** 한 사용자의 기록을 읽고-고치고-쓰는 동안 다른 요청이 끼어들지 않게 잠근다 */
async function update(id: string, change: (p: ServerProgress) => ServerProgress) {
  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    const current = (await load(client, id, true)) ?? { xp: 0, done: {}, mode: "mix" as Mode };
    const next = change(current);
    await save(client, id, next);
    await client.query("COMMIT");
    return next;
  } catch (e) {
    await client.query("ROLLBACK");
    throw e;
  } finally {
    client.release();
  }
}

/**
 * 로그인한 사용자의 기록을 가져온다.
 * 처음 로그인했고 서버에 기록이 없으면, 이 브라우저에서 쌓은 기록(guest)을 옮겨 담는다.
 * guest XP는 풀었다고 한 문제 수로 계산할 수 있는 만큼만 받는다 (재도전 고려해 5배까지).
 */
export async function loadProgress(guest?: ServerProgress): Promise<ServerProgress | null> {
  const id = await userId();
  if (!id) return null;
  const existing = await load(pool, id);
  if (existing) return existing;

  const done = normalizeDone(guest?.done);
  const maxXp = Object.values(done).reduce((n, solved) => n + lessonXp(solved, 0), 0) * 5;
  const fresh: ServerProgress = {
    xp: Math.min(Math.max(0, Math.floor(Number(guest?.xp) || 0)), maxXp),
    done,
    mode: isMode(guest?.mode) ? guest.mode : "mix",
  };
  // 동시에 두 탭에서 처음 로그인해도 한 번만 들어가게
  await pool.query(
    `INSERT INTO progress (user_id, xp, done, mode) VALUES ($1, $2, $3::jsonb, $4)
     ON CONFLICT (user_id) DO NOTHING`,
    [id, fresh.xp, JSON.stringify(fresh.done), fresh.mode],
  );
  return (await load(pool, id)) ?? fresh;
}

/** 레슨을 끝냈을 때 기록. XP는 서버가 계산한다. 로그인 안 했으면 아무것도 하지 않는다 */
export async function recordLesson(
  lang: string,
  tier: number,
  lesson: number,
  right: number,
  miss: number,
): Promise<ServerProgress | null> {
  const id = await userId();
  const questions = getLesson(lang, tier, lesson);
  if (!id || !questions || !Number.isInteger(right) || !Number.isInteger(miss)) return null;
  const r = Math.min(Math.max(0, right), questions.length);
  const m = Math.max(0, miss);
  const key = lessonKey(lang, tier, lesson);

  return update(id, (p) => ({
    ...p,
    xp: p.xp + lessonXp(r, m),
    done: { ...p.done, [key]: Math.max(p.done[key] ?? 0, r) },
  }));
}

export async function saveMode(mode: Mode): Promise<void> {
  const id = await userId();
  if (!id || !isMode(mode)) return;
  await update(id, (p) => ({ ...p, mode }));
}
