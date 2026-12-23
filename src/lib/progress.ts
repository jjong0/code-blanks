"use client";

import { useSyncExternalStore } from "react";
import { loadProgress, recordLesson, saveMode } from "@/app/actions/progress";
import { lessonKey, lessonXp, normalizeDone, type Mode } from "./lessons";

/**
 * 학습 기록 저장소.
 * - 로그인 전: 이 브라우저의 localStorage에 저장
 * - 로그인 후: 서버(Postgres)가 기준. 화면은 바로 바뀌고, 저장은 서버 액션으로 보낸다.
 *   처음 로그인하면 이 브라우저에서 쌓은 기록을 계정으로 옮긴다.
 */
export type Progress = { xp: number; done: Record<string, number>; mode: Mode };

const KEY = "code-blanks:progress";
const LAST = "code-blanks:last"; // 마지막으로 연 언어. 이 브라우저에만 저장한다
const EMPTY: Progress = { xp: 0, done: {}, mode: "mix" };

let state: Progress | null = null;
let account: string | null = null; // 로그인한 사용자 id
const listeners = new Set<() => void>();

function readGuest(): Progress {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return EMPTY;
    const p = { ...EMPTY, ...JSON.parse(raw) };
    return { ...p, done: normalizeDone(p.done) }; // 예전 형식("python": 4)도 1단계 기록으로 읽는다
  } catch {
    return EMPTY;
  }
}

function writeGuest(p: Progress) {
  try {
    localStorage.setItem(KEY, JSON.stringify(p));
  } catch {
    /* 저장이 막힌 브라우저에서도 화면은 계속 동작 */
  }
}

function get(): Progress {
  return (state ??= readGuest());
}

function set(next: Progress) {
  state = next;
  if (!account) writeGuest(next);
  listeners.forEach((l) => l());
}

function subscribe(l: () => void) {
  listeners.add(l);
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY && !account) {
      state = null;
      l();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(l);
    window.removeEventListener("storage", onStorage);
  };
}

export function useProgress(): Progress {
  return useSyncExternalStore(subscribe, get, () => EMPTY);
}

/** 첫 화면의 "이어서 풀기"가 가리킬 언어. 연 적이 없으면 null */
export function useLastLang(): string | null {
  return useSyncExternalStore(subscribe, getLast, () => null);
}

function getLast(): string | null {
  try {
    return localStorage.getItem(LAST);
  } catch {
    return null;
  }
}

export function setLastLang(lang: string) {
  try {
    localStorage.setItem(LAST, lang);
  } catch {}
  listeners.forEach((l) => l());
}

/** 로그인 상태가 바뀌면 AccountSync가 부른다 */
export async function syncAccount(userId: string | null) {
  if (userId === account) return;
  if (!userId) {
    // 로그아웃: 계정 기록은 화면에서 지우고, 빈 게스트 상태로
    account = null;
    try {
      localStorage.removeItem(LAST);
      localStorage.removeItem(KEY);
    } catch {}
    return set(EMPTY);
  }
  account = userId;
  const server = await loadProgress(readGuest());
  if (account !== userId || !server) return;
  try {
    localStorage.removeItem(KEY); // 계정으로 옮겼으니 게스트 기록은 비운다
  } catch {}
  set(server);
}

export function setMode(mode: Mode) {
  set({ ...get(), mode });
  if (account) void saveMode(mode);
}

/** 레슨을 끝냈을 때. 로그인했다면 서버가 계산한 값으로 다시 맞춘다 */
export async function finishLesson(lang: string, tier: number, lesson: number, right: number, miss: number) {
  const p = get();
  const key = lessonKey(lang, tier, lesson);
  set({ ...p, xp: p.xp + lessonXp(right, miss), done: { ...p.done, [key]: Math.max(p.done[key] ?? 0, right) } });
  if (account) {
    const server = await recordLesson(lang, tier, lesson, right, miss);
    if (server && account) set(server);
  }
}
