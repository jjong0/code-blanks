"use server";

import { headers } from "next/headers";
import type { PoolClient } from "pg";
import { auth } from "@/lib/auth";
import { pool } from "@/lib/db";
import { lessonSize, modes, normalizeDone, type Mode } from "@/lib/lessons";
import { EMPTY, withAnswer, withLesson, withReview, type Progress as ServerProgress } from "@/lib/record";
import { normalizeReview, REVIEW_SIZE, reviewItem, today } from "@/lib/review";

/** 처음 로그인할 때 이 브라우저에서 옮겨 받는 XP의 한도. 순위표가 없어서 터무니없는 값만 막는다 */
const MAX_GUEST_XP = 100_000;

type Row = { xp: number; done: unknown; mode: string; review: unknown };

const isMode = (m: unknown): m is Mode => modes.some((x) => x.id === m);

async function userId() {
  const session = await auth.api.getSession({ headers: await headers() });
  return session?.user.id ?? null;
}

function toProgress(row: Row): ServerProgress {
  // done과 review는 JSONB라 객체로 돌아온다
  return {
    xp: row.xp,
    done: normalizeDone(row.done),
    mode: isMode(row.mode) ? row.mode : "mix",
    review: normalizeReview(row.review, today()),
  };
}

async function load(db: PoolClient | typeof pool, id: string, lock = false) {
  const { rows } = await db.query<Row>(
    `SELECT xp, done, mode, review FROM progress WHERE user_id = $1${lock ? " FOR UPDATE" : ""}`,
    [id],
  );
  return rows[0] ? toProgress(rows[0]) : null;
}

async function save(db: PoolClient | typeof pool, id: string, p: ServerProgress) {
  await db.query(
    `INSERT INTO progress (user_id, xp, done, mode, review, updated_at)
     VALUES ($1, $2, $3::jsonb, $4, $5::jsonb, now())
     ON CONFLICT (user_id) DO UPDATE
       SET xp = EXCLUDED.xp, done = EXCLUDED.done, mode = EXCLUDED.mode, review = EXCLUDED.review, updated_at = now()`,
    [id, p.xp, JSON.stringify(p.done), p.mode, JSON.stringify(p.review)],
  );
}

/** 한 사용자의 기록을 읽고-고치고-쓰는 동안 다른 요청이 끼어들지 않게 잠근다 */
async function update(id: string, change: (p: ServerProgress) => ServerProgress) {
  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    const current = (await load(client, id, true)) ?? EMPTY;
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
 */
export async function loadProgress(guest?: ServerProgress): Promise<ServerProgress | null> {
  const id = await userId();
  if (!id) return null;
  const existing = await load(pool, id);
  if (existing) return existing;

  const done = normalizeDone(guest?.done);
  const fresh: ServerProgress = {
    xp: Math.min(Math.max(0, Math.floor(Number(guest?.xp) || 0)), MAX_GUEST_XP),
    done,
    mode: isMode(guest?.mode) ? guest.mode : "mix",
    review: normalizeReview(guest?.review, today()),
  };
  // 동시에 두 탭에서 처음 로그인해도 한 번만 들어가게
  await pool.query(
    `INSERT INTO progress (user_id, xp, done, mode, review) VALUES ($1, $2, $3::jsonb, $4, $5::jsonb)
     ON CONFLICT (user_id) DO NOTHING`,
    [id, fresh.xp, JSON.stringify(fresh.done), fresh.mode, JSON.stringify(fresh.review)],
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
  const size = lessonSize(lang, tier, lesson);
  if (!id || !size || !Number.isInteger(right) || !Number.isInteger(miss)) return null;
  const r = Math.min(Math.max(0, right), size);
  const m = Math.max(0, miss);
  return update(id, (p) => withLesson(p, lang, tier, lesson, r, m, today()));
}

/** 문제를 처음 풀었을 때의 결과. 틀린 문제를 모으고 다시 나올 날을 정한다 */
export async function recordAnswer(key: string, ok: boolean): Promise<ServerProgress | null> {
  const id = await userId();
  if (!id || typeof key !== "string" || typeof ok !== "boolean" || !reviewItem(key)) return null;
  return update(id, (p) => withAnswer(p, key, ok, today()));
}

/** 복습을 끝냈을 때. started는 풀기 시작한 날로, 자정을 넘긴 경우만 어제로 친다 */
export async function recordReview(daily: boolean, keys: string[], miss: number, started: number): Promise<ServerProgress | null> {
  const id = await userId();
  if (!id || typeof daily !== "boolean" || !Array.isArray(keys) || keys.length > REVIEW_SIZE || !Number.isInteger(miss) || !Number.isInteger(started)) return null;
  const known = [...new Set(keys)].filter((k) => typeof k === "string" && reviewItem(k));
  if (!known.length) return null;
  const day = Math.min(today(), Math.max(today() - 1, started));
  return update(id, (p) => withReview(p, daily, known, Math.max(0, miss), day));
}

export async function saveMode(mode: Mode): Promise<ServerProgress | null> {
  const id = await userId();
  if (!id || !isMode(mode)) return null;
  return update(id, (p) => ({ ...p, mode }));
}
