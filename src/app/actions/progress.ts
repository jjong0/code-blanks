"use server";

import { headers } from "next/headers";
import type { PoolClient } from "pg";
import { auth } from "@/lib/auth";
import { pool } from "@/lib/db";
import { lessonSize, modes, normalizeDone, type Mode } from "@/lib/lessons";
import { EMPTY, withAnswer, withLesson, withReview, type Progress as ServerProgress } from "@/lib/record";
import { normalizeReview, REVIEW_SIZE, reviewItem, today } from "@/lib/review";
import { normalizeStreak } from "@/lib/streak";

/** 처음 로그인할 때 이 브라우저에서 옮겨 받는 XP의 한도. 순위표가 없어서 터무니없는 값만 막는다 */
const MAX_GUEST_XP = 100_000;

type Row = { xp: number; done: unknown; mode: string; review: unknown; streak: unknown };

const isMode = (m: unknown): m is Mode => modes.some((x) => x.id === m);

async function userId() {
  const session = await auth.api.getSession({ headers: await headers() });
  return session?.user.id ?? null;
}

function toProgress(row: Row): ServerProgress {
  // done, review, streak은 JSONB라 객체로 돌아온다
  return {
    xp: row.xp,
    done: normalizeDone(row.done),
    mode: isMode(row.mode) ? row.mode : "mix",
    review: normalizeReview(row.review, today()),
    streak: normalizeStreak(row.streak, today()),
  };
}

async function load(db: PoolClient | typeof pool, id: string, lock = false) {
  const { rows } = await db.query<Row>(
    `SELECT xp, done, mode, review, streak FROM progress WHERE user_id = $1${lock ? " FOR UPDATE" : ""}`,
    [id],
  );
  return rows[0] ? toProgress(rows[0]) : null;
}

async function save(db: PoolClient | typeof pool, id: string, p: ServerProgress) {
  await db.query(
    `INSERT INTO progress (user_id, xp, done, mode, review, streak, updated_at)
     VALUES ($1, $2, $3::jsonb, $4, $5::jsonb, $6::jsonb, now())
     ON CONFLICT (user_id) DO UPDATE
       SET xp = EXCLUDED.xp, done = EXCLUDED.done, mode = EXCLUDED.mode, review = EXCLUDED.review, streak = EXCLUDED.streak, updated_at = now()`,
    [id, p.xp, JSON.stringify(p.done), p.mode, JSON.stringify(p.review), JSON.stringify(p.streak)],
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
    streak: normalizeStreak(guest?.streak, today()),
  };
  // 동시에 두 탭에서 처음 로그인해도 한 번만 들어가게
  await pool.query(
    `INSERT INTO progress (user_id, xp, done, mode, review, streak) VALUES ($1, $2, $3::jsonb, $4, $5::jsonb, $6::jsonb)
     ON CONFLICT (user_id) DO NOTHING`,
    [id, fresh.xp, JSON.stringify(fresh.done), fresh.mode, JSON.stringify(fresh.review), JSON.stringify(fresh.streak)],
  );
  return (await load(pool, id)) ?? fresh;
}

/** 화면이 보낸 날. 자정을 넘겨 늦게 온 것은 어제까지만 믿는다. 값이 없으면 오늘 */
const dayFrom = (day: unknown) => (Number.isInteger(day) ? Math.min(today(), Math.max(today() - 1, day as number)) : today());

/*
 * 인자 수를 바꾸면 액션의 주소(ID)가 바뀌어, 배포 전에 열어 둔 화면이 보낸 기록을 받지 못한다.
 * 그래서 날짜는 새 인자로 더하지 않고 있던 인자에 함께 싣고, 옛 화면이 보내는 숫자 하나도 받는다.
 */

/** 레슨을 끝냈을 때 기록. XP는 서버가 계산한다. 로그인 안 했으면 아무것도 하지 않는다. miss 뒤에 끝낸 날을 함께 보낸다 */
export async function recordLesson(
  lang: string,
  tier: number,
  lesson: number,
  right: number,
  missAndDay: number | [miss: number, day: number],
): Promise<ServerProgress | null> {
  const id = await userId();
  const [miss, day] = [missAndDay].flat();
  const size = lessonSize(lang, tier, lesson);
  if (!id || !size || !Number.isInteger(right) || !Number.isInteger(miss)) return null;
  const r = Math.min(Math.max(0, right), size);
  const m = Math.max(0, miss);
  return update(id, (p) => withLesson(p, lang, tier, lesson, r, m, dayFrom(day)));
}

/** 문제를 처음 풀었을 때의 결과. 틀린 문제를 모으고 다시 나올 날을 정한다 */
export async function recordAnswer(key: string, ok: boolean): Promise<ServerProgress | null> {
  const id = await userId();
  if (!id || typeof key !== "string" || typeof ok !== "boolean" || !reviewItem(key)) return null;
  return update(id, (p) => withAnswer(p, key, ok, today()));
}

/** 복습을 끝냈을 때. days는 풀기 시작한 날과 끝낸 날 */
export async function recordReview(daily: boolean, keys: string[], miss: number, days: number | [started: number, ended: number]): Promise<ServerProgress | null> {
  const id = await userId();
  if (!id || typeof daily !== "boolean" || !Array.isArray(keys) || keys.length > REVIEW_SIZE || !Number.isInteger(miss)) return null;
  const [started, ended] = [days].flat();
  const known = [...new Set(keys)].filter((k) => typeof k === "string" && reviewItem(k));
  if (!known.length) return null;
  return update(id, (p) => withReview(p, daily, known, Math.max(0, miss), dayFrom(started), dayFrom(ended)));
}

export async function saveMode(mode: Mode): Promise<ServerProgress | null> {
  const id = await userId();
  if (!id || !isMode(mode)) return null;
  return update(id, (p) => ({ ...p, mode }));
}
