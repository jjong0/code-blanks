/**
 * 복습 규칙과 기록 저장 검사: npm run check:review
 * - 날짜를 옮겨 가며 카드가 언제 나오고 빠지는지 본다
 * - 느리거나 끊기는 서버를 흉내 내어, 푼 기록이 사라지지 않는지 본다
 */
import assert from "node:assert/strict";
import { createStore } from "../src/lib/progress-store";
import { EMPTY, withAnswer, withLesson, withReview, type Progress } from "../src/lib/record";
import { NO_STREAK, normalizeStreak, streakNow, studied } from "../src/lib/streak";
import { langIds, getLesson, getTier, lessonCount, REQUEST, requestAt, requestStages, type RequestWay } from "../src/lib/lessons";
import { reportTarget } from "../src/lib/report";
import { answer, dailyKeys, markSeen, missedKeys, NO_REVIEW, normalizeReview, REVIEW_SIZE, reviewItem, type Review } from "../src/lib/review";

const D = 20000;
const K = "python/1/1/2";
const due = (r: Review, day: number) => dailyKeys(r, {}, day).due;

// 틀리면 바로 틀린 문제에, 다음 날 복습에 나온다
let r = answer(NO_REVIEW, K, false, D);
assert.deepEqual(missedKeys(r), [K]);
assert.deepEqual(due(r, D), []);
assert.deepEqual(due(r, D + 1), [K]);
assert.deepEqual(NO_REVIEW.cards, {}, "원래 값을 바꾸면 안 된다");

// 맞히면 목록에서 빠지고 3일, 7일 뒤에 나온 다음 완전히 빠진다
r = answer(r, K, true, D);
assert.deepEqual(missedKeys(r), []);
assert.deepEqual([due(r, D + 2), due(r, D + 3)], [[], [K]]);
assert.equal(answer(r, K, true, D + 1), r, "날짜 전에 맞혀도 간격을 건너뛰지 않는다");
r = answer(r, K, true, D + 3);
assert.deepEqual([due(r, D + 9), due(r, D + 10)], [[], [K]]);
assert.deepEqual(answer(r, K, true, D + 10).cards, {});
// 중간에 틀리면 처음부터
assert.deepEqual(answer(r, K, false, D + 10).cards, { [K]: [0, D + 11] });
// 틀린 적 없는 문제를 맞히면 아무것도 바뀌지 않는다
assert.equal(answer(NO_REVIEW, K, true, D), NO_REVIEW);

// 배운 문제: 오늘 푼 레슨은 빼고, 안 끝낸 레슨과 과제·요청도 뺀다
const done = { "python/1/1": 8, "react/2/5": 8, "java/1/1": 3, "python/1/0": 6, "java/3/-1": 9 };
const seen = markSeen(NO_REVIEW, ["react/2/5"], D);
let day = dailyKeys(seen, done, D);
assert.equal(day.learned.length, 8);
assert.ok(day.learned.every((k) => k.startsWith("python/1/1/")));
day = dailyKeys(seen, done, D + 1);
assert.equal(day.learned.length, REVIEW_SIZE);
assert.equal(new Set(day.learned).size, REVIEW_SIZE);
assert.ok(day.learned[0].startsWith("python"), "오래 안 본 레슨부터");
assert.equal(day.learned.filter((k) => k.startsWith("react")).length, 5, "레슨마다 고르게");
assert.deepEqual(dailyKeys(seen, done, D + 1), day, "같은 날에는 같은 문제");
assert.notDeepEqual(dailyKeys(seen, done, D + 2), day, "다른 날에는 다른 문제");
assert.deepEqual(dailyKeys({ ...seen, day: D + 1 }, done, D + 1), { due: [], learned: [] }, "하루에 한 번");

// 틀린 문제가 많으면 10문제까지만, 오래된 것부터
let many = NO_REVIEW;
for (let i = 0; i < 8; i++) many = answer(many, `python/1/1/${i}`, false, D + 1);
for (let i = 0; i < 8; i++) many = answer(many, `react/1/1/${i}`, false, D);
day = dailyKeys(many, done, D + 5);
assert.deepEqual([day.due.length, day.learned.length], [REVIEW_SIZE, 0]);
assert.ok(day.due.slice(0, 8).every((k) => k.startsWith("react")));
// 복습에 나온 카드와 배운 문제는 겹치지 않는다
const mixed = dailyKeys(r, done, D + 10);
assert.equal(new Set([...mixed.due, ...mixed.learned]).size, REVIEW_SIZE);

// 없는 문제, 이상한 키와 값은 버린다
for (const bad of ["python/1/1/99", "python/1/1/-1", "python/1/1/01", "python/1/1/", "python/1/0/0", "python/1/-1/0", "constructor/1/1/0", "python/9/1/0", "__proto__", "", "python/1/1/0/0", "python/1/1/1.5"]) {
  assert.equal(reviewItem(bad), undefined, bad);
}
const junk = { cards: { [K]: [1, D], "x/1/1/1": [0, D], "python/1/1/3": [9, D], "python/1/1/4": [0, D + 999], "python/1/1/5": "a", "python/1/1/6": [0, 1.5] }, seen: { "python/1/1": D, "python/1/2": D + 1, "no/1/1": D }, day: D + 5 };
assert.deepEqual(normalizeReview(junk, D), { cards: { [K]: [1, D] }, seen: { "python/1/1": D }, day: 0 });
for (const v of [null, undefined, 1, "x", [], {}]) assert.deepEqual(normalizeReview(v, D), NO_REVIEW);
assert.deepEqual(normalizeReview(JSON.parse(JSON.stringify(many)), D + 1), many, "저장했다 읽어도 같다");

// 오늘의 복습 XP는 하루에 한 번. 어제 시작해 자정을 넘기면 어제 몫으로 치고, 오늘 것은 남는다
const once = withReview(EMPTY, true, [K], 0, D);
assert.equal(once.xp, 30);
assert.equal(withReview(once, true, [K], 0, D), once);
assert.equal(withReview(once, true, [K], 0, D + 1).xp, 60);
assert.ok(dailyKeys(withReview({ ...EMPTY, done }, true, [K], 0, D).review, done, D + 1).learned.length > 0);

// 연속 학습일: 하루에 여러 번 끝내도 하루, 하루를 건너뛰면 다시 1일
let s = studied(NO_STREAK, D);
assert.deepEqual(s, { count: 1, day: D, best: 1 });
assert.equal(studied(s, D), s);
assert.equal(studied(s, D - 1), s, "늦게 온 어제 기록이 오늘을 지우지 않는다");
s = studied(studied(s, D + 1), D + 2);
assert.deepEqual([3, 3, 0].map((_, i) => streakNow(s, D + 2 + i)), [3, 3, 0], "다음 날까지는 남고 하루를 건너뛰면 0");
assert.deepEqual(studied(s, D + 4), { count: 1, day: D + 4, best: 3 });
assert.equal(streakNow(NO_STREAK, 0), 0);
assert.equal(streakNow(NO_STREAK, D), 0);
// 레슨, 실무 과제, 클라이언트 요청, 복습이 모두 세어지고, 문제를 푼 것만으로는 세지 않는다
for (const l of [1, 0, -1]) assert.equal(withLesson(EMPTY, "python", 1, l, 8, 0, D).streak.count, 1);
for (const daily of [true, false]) assert.equal(withReview(EMPTY, daily, [K], 0, D).streak.day, D);
assert.equal(withAnswer(EMPTY, K, false, D).streak, NO_STREAK);
// 자정을 넘긴 복습: 복습은 시작한 날 몫, 연속 학습은 끝낸 날 몫
const late = withReview(withLesson(EMPTY, "python", 1, 1, 8, 0, D), true, [K], 0, D, D + 1);
assert.deepEqual([late.review.day, late.streak], [D, { count: 2, day: D + 1, best: 2 }]);
// 다른 기기에서 이미 끝낸 복습을 자정 넘어 끝내면 XP는 없어도 연속 학습은 센다
const again = withReview(late, true, [K], 0, D, D + 2);
assert.deepEqual([again.xp, again.review.day, again.streak.count], [late.xp, D, 3]);
// 저장된 값 정리
assert.deepEqual(normalizeStreak(JSON.parse(JSON.stringify(s)), D + 2), s);
assert.deepEqual(normalizeStreak({ count: 2, day: D + 9, best: 1 }, D), { count: 2, day: D, best: 2 });
for (const v of [null, undefined, 1, "x", [], {}, { count: 0, day: D }, { count: -1, day: D }, { count: 1.5, day: D }, { count: 1e9, day: D }, { count: 1 }, { count: "3", day: D }])
  assert.deepEqual(normalizeStreak(v, D), NO_STREAK);

// 모든 문제와 요구를 신고할 수 있고, 없는 것은 신고할 수 없다
for (const lang of langIds) {
  for (let tier = 1; getTier(lang, tier); tier++) {
    for (let l = 0; l <= lessonCount(getTier(lang, tier)!); l++) {
      const n = getLesson(lang, tier, l)?.length ?? 0;
      for (let i = 0; i < n; i++) assert.ok(reportTarget(`${lang}/${tier}/${l}/${i}`)?.ask, `${lang}/${tier}/${l}/${i}`);
      assert.equal(reportTarget(`${lang}/${tier}/${l}/${n}`), undefined);
    }
    for (const way of Object.keys(REQUEST) as RequestWay[]) {
      const request = requestAt(lang, tier, way);
      const n = request ? requestStages(request, way).length : 0;
      for (let i = 0; i < n; i++) assert.ok(reportTarget(`${lang}/${tier}/${REQUEST[way]}/${i}`));
      assert.equal(reportTarget(`${lang}/${tier}/${REQUEST[way]}/${n}`), undefined);
    }
  }
}
for (const bad of ["", "nope", "__proto__/1/1/0", "python/1/1/0/", "python/01/1/0", "python/1/1/-1", "python/1/1/0.5"]) assert.equal(reportTarget(bad), undefined);

/** 가짜 브라우저와 서버. down이면 요청이 실패하고, gate를 주면 그때까지 답이 늦는다 */
function world(guest: Progress = EMPTY, row: Progress | null = null) {
  const w = { disk: guest as Progress | null, row, down: false, gate: Promise.resolve(), sent: 0 };
  const call = async (change: () => void) => {
    w.sent++;
    await w.gate;
    if (w.down) throw new Error("끊김");
    change();
    return w.row;
  };
  const store = createStore({
    load: (g) => call(() => (w.row ??= g)),
    read: () => w.disk ?? EMPTY,
    write: (p) => (w.disk = p),
    sleep: () => new Promise((r) => setTimeout(r, 1)),
  });
  const op = (apply: (p: Progress) => Progress) => store.push({ apply, send: () => call(() => (w.row = apply(w.row!))) });
  return {
    w,
    store,
    miss: (key: string) => op((p) => withAnswer(p, key, false, D)),
    right: (key: string) => op((p) => withAnswer(p, key, true, D)),
    lesson: () => op((p) => withLesson(p, "python", 1, 2, 8, 0, D)),
  };
}
const settle = () => new Promise((r) => setTimeout(r, 40));
const keysOf = (p: Progress | null) => Object.keys(p?.review.cards ?? {}).sort();
const [K0, K1] = ["python/1/1/0", "python/1/1/1"];
const old: Progress = { xp: 500, done: { "python/1/1": 8 }, mode: "type", review: NO_REVIEW, streak: NO_STREAK };

async function saving() {
  // 비로그인: 바로 이 브라우저에 남고 서버로는 보내지 않는다
  let t = world();
  await t.store.sync(null);
  t.miss(K0);
  assert.deepEqual([keysOf(t.w.disk), t.w.sent, t.store.ready()], [[K0], 0, true]);

  // 처음 로그인: 이 브라우저의 기록이 그대로 옮겨진다
  await t.store.sync("a");
  assert.deepEqual([keysOf(t.w.row), t.w.disk], [[K0], null]);

  // 로그인 전에 쌓은 연속 학습일도 옮겨진다
  t = world();
  await t.store.sync(null);
  t.lesson();
  await t.store.sync("a");
  assert.equal(t.w.row!.streak.count, 1);

  // 로그인했는지 알아보기 전과 불러오는 중에 푼 것도 계정에 남는다. 두 번 더해지지도 않는다
  for (const row of [null, old]) {
    t = world(EMPTY, row);
    let open = () => {};
    t.w.gate = new Promise((r) => (open = r));
    t.miss(K0);
    t.lesson();
    void t.store.sync("a");
    assert.equal(t.store.ready(), false);
    t.miss(K1);
    assert.deepEqual(keysOf(t.store.get()), [K0, K1]);
    open();
    await settle();
    assert.deepEqual([keysOf(t.w.row), t.w.row!.xp], [[K0, K1], (row?.xp ?? 0) + 100]);
    assert.deepEqual(t.store.get(), t.w.row);
    assert.equal(t.store.ready(), true);
  }

  // 불러오는 중에 맞힌 카드도 목록에서 빠진다
  t = world(EMPTY, withAnswer(old, K0, false, D - 1));
  t.right(K0);
  await t.store.sync("a");
  await settle();
  assert.equal(t.w.row!.review.cards[K0][0], 1);

  // 첫 로그인 때 서버가 끊겨 있어도 예전 기록이 지워지지 않는다
  t = world(old);
  t.w.down = true;
  void t.store.sync("a");
  t.miss(K0);
  await settle();
  assert.deepEqual([t.w.row, t.w.disk?.xp, t.store.get().xp], [null, 500, 500]);
  t.w.down = false;
  await settle();
  assert.deepEqual([t.w.row!.xp, t.w.row!.done, keysOf(t.w.row)], [500, old.done, [K0]]);

  // 저장 하나가 실패해도 다시 보내고, 뒤이은 저장에 덮이지 않는다
  t = world(EMPTY, old);
  await t.store.sync("a");
  t.w.down = true;
  t.miss(K0);
  await settle();
  t.miss(K1);
  assert.deepEqual(keysOf(t.store.get()), [K0, K1]);
  t.w.down = false;
  await settle();
  assert.deepEqual(keysOf(t.w.row), [K0, K1]);
  assert.deepEqual(t.store.get(), t.w.row);

  // 불러오는 중에 로그아웃해도 멈추지 않고, 앞 계정의 기록과 늦게 온 답은 보이지 않는다
  t = world(EMPTY, old);
  let open = () => {};
  t.w.gate = new Promise((r) => (open = r));
  void t.store.sync("a");
  t.miss(K0);
  await t.store.sync(null);
  assert.deepEqual([t.store.ready(), t.store.get()], [true, EMPTY]);
  open();
  await settle();
  assert.deepEqual([t.store.get(), t.w.disk], [EMPTY, null]);

  // 계정을 바로 바꿔도 앞 계정의 기록이 옮겨 가지 않는다
  t = world(EMPTY, old);
  await t.store.sync("a");
  t.w.row = null;
  await t.store.sync("b");
  assert.deepEqual(t.w.row, EMPTY);
}

saving().then(() => console.log("복습 규칙과 기록 저장 이상 없음"));
