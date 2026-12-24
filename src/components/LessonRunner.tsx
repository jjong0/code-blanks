"use client";

import Link from "next/link";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  blockLabel,
  buildCorrect,
  buildPool,
  firstAnswer,
  getTier,
  isBug,
  isBuild,
  isOutput,
  isPick,
  outputChoices,
  pickOptions,
  isCorrect,
  lessonDone,
  lessonKey,
  lessonXp,
  modeOf,
  tierDone,
  unitCount,
  unitOf,
  type Item,
  type Task,
} from "@/lib/lessons";
import { finishLesson, finishReview, saveAnswer, setLastLang, useProgress } from "@/lib/progress";
import { itemKey, type ReviewItem } from "@/lib/review";
import { useBlockFlight } from "@/lib/useBlockFlight";
import { BugBoard } from "./BugBoard";
import { BuildBoard } from "./BuildBoard";
import { OutputBoard } from "./OutputBoard";
import { CodeEditor } from "./CodeEditor";
import { EndScreen } from "./EndScreen";
import { Icon } from "./Icon";
import { PickBoard } from "./PickBoard";
import { ReportButton } from "./ReportButton";
import { Say } from "./Say";

const HEARTS = 5;

/** 문제 제목 아래에 보여 주는 푸는 방법 */
const HINTS = {
  tiles: "블록을 순서대로 누르세요. 끼운 블록을 누르면 빠져요.",
  type: "빈칸에 직접 쓰세요.",
  output: "코드를 실행하면 무엇이 나올지 고르세요.",
  bug: "고쳐야 하는 줄을 누르세요.",
  pick: "가장 좋은 방법을 고르세요.",
  build: "블록을 순서대로 눌러 코드를 완성하세요. 놓은 블록을 누르면 빠져요.",
};

type Result = { ok: boolean; marks: boolean[] };
type Run = {
  order: number[]; // 풀 문제 순서 (틀린 문제는 뒤에 다시 붙는다)
  pos: number;
  hearts: number;
  right: number;
  miss: number;
  picks: (number | null)[]; // 블록 모드: 빈칸마다 고른 블록 번호
  typed: string[]; // 입력 모드: 빈칸마다 입력한 글자
  seq: number[]; // 코드 만들기: 고른 블록 번호 순서 / 출력 맞히기: [고른 보기 번호] / 버그 찾기: [고른 줄] / 방법 고르기: [고른 보기 번호]
  result: Result | null;
  screen: "lesson" | "done" | "out";
  opened: boolean; // 이 레슨으로 다음 단계가 열렸는지
  first: boolean; // 오늘 처음 끝낸 것인지
};

/** 빈칸 수 (빈칸 문제가 아니면 0) */
const blanks = (item: Item) => ("kind" in item ? 0 : item.answers.length);

function freshRun(questions: Item[]): Run {
  const n = blanks(questions[0]);
  return {
    order: questions.map((_, i) => i),
    pos: 0,
    hearts: HEARTS,
    right: 0,
    miss: 0,
    picks: Array(n).fill(null),
    typed: Array(n).fill(""),
    seq: [],
    result: null,
    screen: "lesson",
    opened: false,
    first: false,
  };
}

const xpFor = (r: Run) => lessonXp(r.right, r.miss);

type LessonProps = {
  langId: string;
  tier: number;
  lesson: number; // 단계 안의 레슨 번호 (1부터)
  lessons: number; // 단계 안의 레슨 수
  name: string; // 언어 이름
  file: string; // 편집기 탭에 보일 파일 이름
  title: string; // 단계 제목
  unit?: string; // 유닛 주제 (실무 과제에는 없음)
  part?: number; // 유닛 안의 몇 번째 레슨인지 (1, 2)
  questions: Item[];
  after: { tier: number; lesson: number } | null; // 끝낸 뒤 이어 풀 레슨
  task?: Task; // 실무 과제일 때: 업무 요청, 메시지, 완성 코드
  review?: undefined;
};

/** 복습일 때: 여러 언어와 레슨의 문제가 섞여 있고, 하트가 없다 */
type ReviewProps = {
  questions: Item[];
  review: { daily: boolean; day: number; items: ReviewItem[]; onExit: () => void };
};

/** 복습에는 레슨 정보가 없다. 문제마다 다른 것(파일 이름, 주제)은 review.items에서 읽는다 */
const NO_LESSON = { langId: "", tier: 0, lesson: 0, lessons: 0, name: "", file: "", title: "복습", unit: undefined, part: undefined, after: null, task: undefined };

export function LessonRunner(props: LessonProps | ReviewProps) {
  const { questions, review } = props;
  const { langId, tier, lesson, lessons, name, file: lessonFile, title, unit, part, after, task } = props.review ? NO_LESSON : props;
  const { mode, done } = useProgress();
  const [run, setRun] = useState(() => freshRun(questions));
  const [started, setStarted] = useState(!task); // 실무 과제는 업무 요청부터 보여 준다
  const nextRef = useRef<HTMLButtonElement>(null);
  const firstGapRef = useRef<HTMLInputElement>(null);

  const leaveRef = useRef<HTMLDialogElement>(null);
  const stayRef = useRef<HTMLButtonElement>(null);

  // 첫 화면의 "이어서 풀기"가 이 언어를 가리키게 한다
  useEffect(() => {
    if (langId) setLastLang(langId);
  }, [langId]);

  // Next는 떠난 화면을 숨겨만 두고 상태를 남긴다. 결과 화면까지 갔다면 다음에 열 때 새로 시작하게 한다
  useLayoutEffect(() => {
    const dialog = leaveRef.current;
    return () => {
      dialog?.close();
      setRun((s) => (s.screen === "lesson" ? s : freshRun(questions)));
    };
  }, [questions]);

  // 한 문제라도 채점했으면 나갈 때 묻는다 (기록은 끝까지 풀었을 때만 남는다)
  const dirty = run.screen === "lesson" && (run.pos > 0 || !!run.result);
  useEffect(() => {
    if (!dirty) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  function askLeave() {
    leaveRef.current?.showModal();
    stayRef.current?.focus(); // 실수로 Enter를 눌러도 나가지 않게
  }

  function leave() {
    setRun(freshRun(questions));
    setStarted(!task);
  }

  const qi = run.order[run.pos];
  const q = questions[qi];
  const file = review?.items[qi].file ?? task?.steps[qi].file ?? lessonFile;
  const topic = review ? review.items[qi].topic : unit;
  const kind = "kind" in q ? q.kind : modeOf(mode, qi);
  const pool = isBuild(q) ? buildPool(q) : [];
  const choices = isOutput(q) ? outputChoices(q) : [];
  const options = isPick(q) ? pickOptions(q) : [];
  const total = questions.length;
  const r = run.result;
  const used = new Set(run.picks.filter((v) => v != null));
  const ready =
    kind === "tiles"
      ? run.picks.every((v) => v != null)
      : kind === "type"
        ? run.typed.every((v) => v.trim())
        : run.seq.length > 0;

  const boardRef = useRef<HTMLElement>(null);
  useBlockFlight(boardRef, kind === "tiles" ? run.picks.filter((v) => v != null) : kind === "build" ? run.seq : [], run.pos);

  // 결과가 나오면 '계속' 버튼으로, 입력 문제가 시작되면 첫 빈칸으로 포커스
  useEffect(() => {
    if (r) nextRef.current?.focus({ preventScroll: true });
    else if (kind === "type") firstGapRef.current?.focus({ preventScroll: true });
  }, [r, kind, run.pos]);

  /** 문제마다 처음 푼 결과만 남긴다 (뒤에 다시 붙은 문제는 방금 답을 본 것이다) */
  function remember(ok: boolean) {
    if (run.pos >= total || task) return;
    saveAnswer(review ? review.items[qi].key : itemKey(langId, tier, lesson, qi), ok);
  }

  function check() {
    if (r || !ready) return;
    let marks: boolean[];
    let ok: boolean;
    if (isOutput(q)) {
      ok = choices[run.seq[0]] === q.answer;
      marks = [ok];
    } else if (isPick(q)) {
      ok = options[run.seq[0]] === q.options[0];
      marks = [ok];
    } else if (isBug(q)) {
      ok = run.seq[0] === q.line;
      marks = [ok];
    } else if (isBuild(q)) {
      // 다른 정답(alts)으로 맞혔으면 모두 맞음, 아니면 정답 순서와 블록마다 비교
      ok = buildCorrect(
        q,
        run.seq.map((k) => pool[k]),
      );
      marks = run.seq.map((k, i) => ok || blockLabel(pool[k]) === blockLabel(q.tokens[i] ?? ""));
    } else {
      marks = q.answers.map((_, b) => isCorrect(q, b, kind === "tiles" ? q.bank[run.picks[b] ?? -1] : run.typed[b]));
      ok = marks.every(Boolean);
    }
    remember(ok);
    setRun((s) =>
      ok
        ? { ...s, right: s.right + 1, result: { ok, marks } }
        : {
            ...s,
            miss: s.miss + 1,
            hearts: review ? s.hearts : s.hearts - 1,
            order: [...s.order, qi],
            result: { ok, marks },
          },
    );
  }

  // 출력 맞히기·버그 찾기·방법 고르기: 숫자 키로 보기나 줄 고르기, Enter로 확인
  useEffect(() => {
    if (!started || (kind !== "output" && kind !== "bug" && kind !== "pick")) return;
    // 고를 수 있는 번호인지 (버그 찾기에서 빈 줄은 고를 수 없다)
    const can = (k: number) => (isBug(q) ? !!q.code.split("\n")[k]?.trim() : k < (choices.length || options.length));
    const onKey = (e: KeyboardEvent) => {
      if (leaveRef.current?.open) return;
      const el = e.target instanceof HTMLElement ? e.target : null;
      if (el?.closest("input, textarea")) return;
      const n = Number(e.key);
      if (!r && Number.isInteger(n) && n >= 1 && can(n - 1)) setRun((s) => ({ ...s, seq: [n - 1] }));
      // 버튼에 포커스가 있으면 Enter는 그 버튼이 처리한다
      else if (e.key === "Enter" && !r && run.seq.length && !el?.closest("button, a")) {
        // 확인 뒤 포커스가 계속 버튼으로 옮겨 가므로, 같은 Enter가 그 버튼까지 누르지 않게 막는다
        e.preventDefault();
        check();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  function skip() {
    remember(false);
    setRun((s) => ({
      ...s,
      miss: s.miss + 1,
      hearts: review ? s.hearts : s.hearts - 1,
      order: [...s.order, qi],
      picks: s.picks.map(() => null),
      typed: s.typed.map(() => ""),
      seq: [],
      result: { ok: false, marks: [] },
    }));
  }

  function next() {
    if (run.hearts <= 0) return setRun((s) => ({ ...s, screen: "out" }));
    const pos = run.pos + 1;
    if (pos >= run.order.length && review) {
      const first = finishReview(review.daily, review.items.map((x) => x.key), run.miss, review.day);
      return setRun((s) => ({ ...s, screen: "done", first }));
    }
    if (pos >= run.order.length) {
      const nowDone = { ...done, [lessonKey(langId, tier, lesson)]: run.right };
      const opened = !!getTier(langId, tier + 1) && !tierDone(done, langId, tier) && tierDone(nowDone, langId, tier);
      const first = finishLesson(langId, tier, lesson, run.right, run.miss);
      return setRun((s) => ({ ...s, screen: "done", opened, first }));
    }
    const n = blanks(questions[run.order[pos]]);
    setRun((s) => ({
      ...s,
      pos,
      picks: Array(n).fill(null),
      typed: Array(n).fill(""),
      seq: [],
      result: null,
    }));
  }

  function pickTile(k: number) {
    setRun((s) => {
      const b = s.picks.indexOf(null);
      if (b < 0) return s;
      const picks = [...s.picks];
      picks[b] = k;
      return { ...s, picks };
    });
  }

  function pickPiece(k: number) {
    setRun((s) => (s.seq.includes(k) ? s : { ...s, seq: [...s.seq, k] }));
  }

  function pickChoice(k: number) {
    setRun((s) => (s.result ? s : { ...s, seq: [k] }));
  }

  function removePiece(i: number) {
    setRun((s) => ({ ...s, seq: s.seq.filter((_, j) => j !== i) }));
  }

  function clearSlot(b: number) {
    setRun((s) => ({
      ...s,
      picks: s.picks.map((v, i) => (i === b ? null : v)),
    }));
  }

  function type(b: number, v: string) {
    setRun((s) => ({ ...s, typed: s.typed.map((t, i) => (i === b ? v : t)) }));
  }

  if (!started && task) {
    return (
      <div className="lesson">
        <div className="wrap top">
          <Link href={`/learn/${langId}`} className="x" aria-label={`${title} 나가기`}>
            <Icon name="x" />
          </Link>
        </div>
        <main className="q">
          <p className="kind-tag">실무 과제</p>
          <h1 className="ask">{task.title}</h1>
          <Say {...task.brief} />
          <p className="task-note">
            {total}문제를 풀면 코드 하나가 완성돼요. 풀다 보면 추가 요청이나 버그 제보도 도착해요.
          </p>
        </main>
        <footer className="feedback">
          <div className="wrap fb">
            <button type="button" className="go" onClick={() => setStarted(true)}>
              시작하기
            </button>
          </div>
        </footer>
      </div>
    );
  }

  if (run.screen !== "lesson") {
    const win = run.screen === "done";
    // 틀린 문제는 순서 뒤에 다시 붙으므로, 처음 순서 다음에 있는 것이 틀렸던 문제다
    const missed = [...new Set(run.order.slice(total))].map((i) => questions[i]);
    const score = {
      xp: xpFor(run),
      accuracy: Math.round((run.right / Math.max(1, run.right + run.miss)) * 100),
      perfect: run.miss === 0,
      first: run.first,
      right: run.right,
      total,
      missed,
      recap: questions,
    };
    if (review) {
      return (
        <EndScreen
          win
          topic={review.daily ? "오늘의 복습" : "틀린 문제"}
          heading={review.daily ? "오늘의 복습을 끝냈어요" : "틀린 문제를 다시 풀었어요"}
          notice={missed.length ? `이번에 틀린 ${missed.length}문제는 내일 다시 나와요` : null}
          parts={null}
          {...score}
          recapTitle="다시 본 문제"
          file=""
          mapHref="/"
          mapLabel="첫 화면"
          next={null}
          retryLabel="복습 목록"
          onRetry={review.onExit}
        />
      );
    }
    const t = getTier(langId, tier);
    const { unit: u } = t && !task ? unitOf(t, lesson) : { unit: 0 };
    const allDone = !!t && !task && Array.from({ length: lessons }, (_, i) => i + 1).every((l) => lessonDone(done, langId, tier, l));
    return (
      <EndScreen
        win={win}
        topic={task?.title ?? unit ?? title}
        heading={!win ? "하트를 모두 잃었어요" : task ? `${task.title} 완성` : allDone ? `${name} ${tier}단계 완료` : `${unit} 레슨 ${part} 완료`}
        notice={win && run.opened ? `${tier + 1}단계가 열렸어요` : null}
        parts={t && !task ? [u, u + unitCount(t)].map((l) => lessonDone(done, langId, tier, l)) : null}
        part={part}
        {...score}
        kept={missed.length > 0 && !task}
        task={task}
        file={lessonFile}
        mapHref={`/learn/${langId}`}
        next={
          after && {
            href: `/learn/${langId}/${after.tier}/${after.lesson}`,
            label: after.lesson > lesson && part === 1 ? "다음 레슨" : after.tier === tier ? "다음 유닛" : `${after.tier}단계로`,
          }
        }
        onRetry={() => setRun(freshRun(questions))}
      />
    );
  }

  /** 신고할 때 함께 보낼, 이번에 낸 답 */
  const given = !r?.marks.length
    ? "건너뜀"
    : isBug(q)
      ? `${run.seq[0] + 1}번째 줄`
      : isPick(q)
        ? options[run.seq[0]].label
        : isOutput(q)
          ? choices[run.seq[0]]
          : isBuild(q)
            ? run.seq.map((k) => pool[k]).join("")
            : (kind === "tiles" ? run.picks.map((k) => q.bank[k ?? -1]) : run.typed).join("\n");

  const kindLabel = isBuild(q) ? "코드 만들기" : isOutput(q) ? "출력 맞히기" : isBug(q) ? "버그 찾기" : isPick(q) ? "방법 고르기" : null;
  const pct = Math.round((run.right / total) * 100);

  return (
    <div className="lesson">
      <div className="wrap top">
        {review ? (
          <button type="button" className="x" aria-label="복습 나가기" onClick={() => (dirty ? askLeave() : review.onExit())}>
            <Icon name="x" />
          </button>
        ) : (
          <Link
            href={`/learn/${langId}`}
            className="x"
            aria-label={`${unit ?? title} 나가기`}
            onNavigate={(e) => {
              if (!dirty) return;
              e.preventDefault();
              askLeave();
            }}
          >
            <Icon name="x" />
          </Link>
        )}
        <dialog ref={leaveRef} className="leave" aria-labelledby="leave-title">
          <h2 id="leave-title">{review ? "복습을" : task ? "과제를" : "레슨을"} 그만할까요?</h2>
          {review ? (
            <p>맞히고 틀린 것은 저장했어요. XP는 끝까지 풀어야 받아요.</p>
          ) : (
            <p>
              {run.right > 0 && `지금까지 맞힌 ${run.right}문제는 저장되지 않아요. `}
              나가면 다음에 처음부터 다시 풀어야 해요.
            </p>
          )}
          <div className="acts">
            {review ? (
              <button type="button" className="ghost" onClick={review.onExit}>
                나가기
              </button>
            ) : (
              <Link href={`/learn/${langId}`} className="ghost" onNavigate={leave}>
                나가기
              </Link>
            )}
            <button type="button" className="go" ref={stayRef} onClick={() => leaveRef.current?.close()}>
              계속 풀기
            </button>
          </div>
        </dialog>
        <div
          className="prog"
          role="progressbar"
          aria-label="진행률"
          aria-valuenow={pct}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <i style={{ width: `${pct}%` }} />
        </div>
        {!review && (
          <div className="hearts num" aria-label={`남은 하트 ${run.hearts}개`}>
            {/* 하트가 줄 때마다 새로 그려서 한 번 뛰게 한다 */}
            <span key={run.hearts} className={run.hearts < HEARTS ? "beat" : ""}>
              <Icon name="heart" />
            </span>
            {run.hearts}
          </div>
        )}
      </div>

      <main className="q" ref={boardRef}>
        {(topic || kindLabel) && <p className="kind-tag">{[topic, part === 2 && !kindLabel && "레슨 2", kindLabel].filter(Boolean).join(" · ")}</p>}
        {task?.steps[qi].say && <Say {...task.steps[qi].say} />}
        <p className="ask">{q.ask}</p>
        <p className="hint">
          {HINTS[kind]}
          {/* 키보드 안내는 터치 화면에서 숨긴다 */}
          {kind === "type" && (
            <span className="keys">
              <kbd>Enter</kbd> 확인 · <kbd>Tab</kbd> 다음 빈칸
            </span>
          )}
          {(kind === "output" || kind === "pick") && (
            <span className="keys">
              숫자 키 <kbd>1</kbd>~<kbd>{choices.length || options.length}</kbd>
            </span>
          )}
          {kind === "bug" && <span className="keys">숫자 키로 줄 번호를 눌러도 돼요</span>}
        </p>
        {isOutput(q) ? (
          <OutputBoard
            key={run.pos}
            file={file}
            item={q}
            choices={choices}
            picked={run.seq[0] ?? null}
            result={r ? r.ok : null}
            onPick={pickChoice}
          />
        ) : isPick(q) ? (
          <PickBoard
            key={run.pos}
            item={q}
            options={options}
            picked={run.seq[0] ?? null}
            result={r ? r.ok : null}
            onPick={pickChoice}
          />
        ) : isBug(q) ? (
          <BugBoard
            key={run.pos}
            file={file}
            item={q}
            picked={run.seq[0] ?? null}
            result={r ? r.ok : null}
            onPick={pickChoice}
          />
        ) : isBuild(q) ? (
          <BuildBoard
            key={run.pos}
            file={file}
            pool={pool}
            seq={run.seq}
            marks={r ? r.marks : null}
            onPick={pickPiece}
            onRemove={removePiece}
          />
        ) : (
          <>
            <CodeEditor
              key={`${run.pos}-${kind}`}
              file={file}
              question={q}
              renderBlank={(b, w) => {
                const state = r ? (r.marks[b] ? " ok" : " bad") : "";
                if (kind === "tiles") {
                  const v = run.picks[b];
                  return (
                    <button
                      type="button"
                      className={`slot${v != null ? " on" : ""}${state}`}
                      style={{ minWidth: `${w}ch`, "--n": b } as React.CSSProperties}
                      data-placed={v ?? undefined}
                      aria-label={`빈칸 ${b + 1}${v != null ? `: ${q.bank[v]}` : ", 비어 있음"}`}
                      disabled={!!r || v == null}
                      onClick={() => clearSlot(b)}
                    >
                      {v != null ? q.bank[v] : ""}
                    </button>
                  );
                }
                return (
                  <input
                    ref={b === 0 ? firstGapRef : undefined}
                    className={`gap${state}`}
                    style={{ "--n": b } as React.CSSProperties}
                    size={Math.max(Math.ceil(w), 3)}
                    value={run.typed[b]}
                    readOnly={!!r}
                    autoComplete="off"
                    autoCapitalize="off"
                    spellCheck={false}
                    aria-label={`빈칸 ${b + 1}`}
                    onChange={(e) => type(b, e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        if (r) next();
                        else check();
                      }
                    }}
                  />
                );
              }}
            />

            {kind === "tiles" && (
                <div className="bank" role="group" aria-label="블록">
                  {q.bank.map((t, k) => (
                    <button
                      key={k}
                      type="button"
                      data-tile={k}
                      className={`tile${used.has(k) ? " used" : ""}`}
                      disabled={!!r || used.has(k)}
                      onClick={() => pickTile(k)}
                    >
                      {t}
                    </button>
                  ))}
                </div>
            )}
          </>
        )}
      </main>

      <footer className={`feedback${r ? (r.ok ? " ok" : " bad") : ""}`}>
        <div className="wrap fb">
          {r ? (
            <>
              <div className="msg" role="status">
                <span className="badge">
                  <Icon name={r.ok ? "check" : "wrong"} />
                </span>
                <div>
                  <b>{r.ok ? "정답이에요" : isBug(q) ? `버그는 ${q.line + 1}번째 줄이에요` : isPick(q) ? "더 좋은 방법이 있어요" : "정답은 이거예요"}</b>
                  {isBug(q) && (
                    <>
                      <p>이렇게 고쳐요</p>
                      <pre className="answer-code">{q.fix.trim()}</pre>
                    </>
                  )}
                  {!r.ok &&
                    !isBug(q) &&
                    !isPick(q) &&
                    (isOutput(q) ? (
                      <pre className="answer-code">{q.answer}</pre>
                    ) : isBuild(q) ? (
                      <pre className="answer-code">{q.tokens.join("")}</pre>
                    ) : (
                      <p>
                        {q.answers.map((a, i) => (
                          <code key={i}>{firstAnswer(a)}</code>
                        ))}
                      </p>
                    ))}
                  <p>{q.why}</p>
                  <ReportButton key={run.pos} target={review ? review.items[qi].key : itemKey(langId, tier, lesson, qi)} given={given} />
                </div>
              </div>
              <button ref={nextRef} type="button" className="go" onClick={next}>
                계속
              </button>
            </>
          ) : (
            <>
              <button type="button" className="ghost" onClick={skip}>
                건너뛰기
              </button>
              <button type="button" className="go" disabled={!ready} onClick={check}>
                확인
              </button>
            </>
          )}
        </div>
      </footer>
    </div>
  );
}
