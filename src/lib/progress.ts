"use client";

import { useSyncExternalStore } from "react";
import { loadProgress, recordAnswer, recordLesson, recordReview, saveMode } from "@/app/actions/progress";
import { normalizeDone, type Mode } from "./lessons";
import { createStore } from "./progress-store";
import { EMPTY, withAnswer, withLesson, withReview, type Progress } from "./record";
import { normalizeReview, today } from "./review";
import { normalizeStreak } from "./streak";

/**
 * 학습 기록.
 * - 로그인 전: 이 브라우저의 localStorage에 저장
 * - 로그인 후: 서버(Postgres)가 기준. 화면은 바로 바뀌고, 저장은 서버 액션으로 보낸다.
 *   처음 로그인하면 이 브라우저에서 쌓은 기록을 계정으로 옮긴다.
 * 순서와 실패를 다루는 부분은 progress-store.ts에 있다.
 */
const KEY = "code-blanks:progress";
const LAST = "code-blanks:last"; // 마지막으로 연 언어. 이 브라우저에만 저장한다

function readGuest(): Progress {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return EMPTY;
    const p = { ...EMPTY, ...JSON.parse(raw) };
    return { ...p, done: normalizeDone(p.done), review: normalizeReview(p.review, today()), streak: normalizeStreak(p.streak, today()) }; // 예전 형식("python": 4)도 1단계 기록으로 읽는다
  } catch {
    return EMPTY;
  }
}

function writeGuest(p: Progress | null) {
  try {
    if (p) localStorage.setItem(KEY, JSON.stringify(p));
    else localStorage.removeItem(KEY);
  } catch {
    /* 저장이 막힌 브라우저에서도 화면은 계속 동작 */
  }
}

const store = createStore({ load: loadProgress, read: readGuest, write: writeGuest });

function subscribe(l: () => void) {
  const off = store.subscribe(l);
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) store.reread();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    off();
    window.removeEventListener("storage", onStorage);
  };
}

export function useProgress(): Progress {
  return useSyncExternalStore(subscribe, store.get, () => EMPTY);
}

/** 오늘의 날 번호. 켜 둔 채 자정을 넘겨도 바뀐다. 서버에서 그릴 때는 0 */
export function useToday(): number {
  return useSyncExternalStore(everyMinute, today, () => 0);
}

function everyMinute(l: () => void) {
  const timer = setInterval(l, 60_000);
  return () => clearInterval(timer);
}

export function useReady(): boolean {
  return useSyncExternalStore(subscribe, store.ready, () => false);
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
  store.notify();
}

let signedIn = false;

/** 로그인 상태가 정해지거나 바뀌면 AccountSync가 부른다 */
export function syncAccount(userId: string | null) {
  if (signedIn && !userId) {
    try {
      localStorage.removeItem(LAST);
    } catch {}
  }
  signedIn = !!userId;
  return store.sync(userId);
}

export function setMode(mode: Mode) {
  store.push({ apply: (p) => ({ ...p, mode }), send: () => saveMode(mode) });
}

/** 레슨을 끝냈을 때. 오늘 처음 끝낸 것이면 true */
export function finishLesson(lang: string, tier: number, lesson: number, right: number, miss: number): boolean {
  const day = today();
  const first = store.get().streak.day < day;
  store.push({
    apply: (p) => withLesson(p, lang, tier, lesson, right, miss, day),
    send: () => recordLesson(lang, tier, lesson, right, [miss, day]),
  });
  return first;
}

/** 문제를 처음 풀었을 때. 틀린 문제는 레슨을 끝내지 않고 나가도 남도록 바로 저장한다 */
export function saveAnswer(key: string, ok: boolean) {
  const day = today();
  const apply = (p: Progress) => withAnswer(p, key, ok, day);
  // 바뀔 것이 없으면 보내지 않는다. 계정 기록을 아직 못 불러왔으면 카드가 있는지 모르니 일단 보낸다
  if (store.ready() && apply(store.get()) === store.get()) return;
  store.push({ apply, send: () => recordAnswer(key, ok) });
}

/** 복습을 끝냈을 때. day는 풀기 시작한 날. 오늘 처음 끝낸 것이면 true */
export function finishReview(daily: boolean, keys: string[], miss: number, day: number): boolean {
  const end = today();
  const before = store.get().streak;
  store.push({ apply: (p) => withReview(p, daily, keys, miss, day, end), send: () => recordReview(daily, keys, miss, [day, end]) });
  return before.day < end && store.get().streak.day >= end;
}
