"use client";

import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { fillBlocks, lessonXp, REQUEST, requestBank, requestSize, type ClientRequest, type RequestWay } from "@/lib/lessons";
import { finishLesson, setLastLang } from "@/lib/progress";
import { compareBlocks } from "@/lib/compare-blocks";
import { itemKey } from "@/lib/review";
import { safeValue } from "@/lib/safe-value";
import { runnerOf, type RunResult, type TestResult } from "@/lib/run-code";
import type { RequestTest } from "@/lib/content/q";
import { CodeEditor } from "./CodeEditor";
import { CodeInput } from "./CodeInput";
import { FillBoard } from "./FillBoard";
import { Icon } from "./Icon";
import { ReactScreen } from "./ReactScreen";
import { ReportButton } from "./ReportButton";
import { Say } from "./Say";
import { SiteHeader } from "./SiteHeader";
import { StreakNote } from "./Streak";

type Props = { langId: string; tier: number; file: string; request: ClientRequest; way: RequestWay; later: boolean };

/** 쓰던 코드는 이 브라우저에 저장해서, 나갔다 와도 이어서 쓴다 */
type Draft = {
  stage: number;
  code: string; // 직접 쓴 코드
  picks: (number | null)[]; // 블록 채우기: 빈칸마다 고른 블록 번호
  hints: number[];
  peeked: boolean;
};

const freshDraft = (request: ClientRequest): Draft => ({
  stage: 0,
  code: request.starter,
  picks: [],
  hints: [],
  peeked: false,
});

const CLIENT = "클라이언트";
const noop = () => () => {};
const plain = (code: string) => ({ ask: "", code: code.trimEnd(), answers: [], bank: [], why: "" });

function readDraft(key: string, request: ClientRequest): Draft {
  const fresh = freshDraft(request);
  try {
    const d = JSON.parse(localStorage.getItem(key) ?? "null");
    if (typeof d?.code !== "string" || !request.stages[d.stage] || !Array.isArray(d.hints)) return fresh;
    return {
      stage: d.stage,
      code: d.code,
      picks: Array.isArray(d.picks) ? d.picks : [],
      hints: d.hints,
      peeked: d.peeked === true,
    };
  } catch {
    return fresh;
  }
}

/** 저장해 둔 코드는 브라우저에만 있으므로, 화면이 뜬 뒤에 그린다 */
export function RequestRunner(props: Props) {
  const ready = useSyncExternalStore(noop, () => true, () => false);
  return ready ? <Runner {...props} /> : <main className="q" aria-busy="true" />;
}

/** 클라이언트 요청: 요구를 읽고 뼈대의 빈칸을 블록으로 채우거나(blocks) 코드를 처음부터 쓴다(write). 실행해서 결과가 모두 맞으면 다음 요구가 온다 */
function Runner({ langId, tier, file, request, way, later }: Props) {
  const key = `code-blanks:draft:${langId}/${tier}/${way}`;
  const [draft, setDraft] = useState(() => readDraft(key, request));
  const [run, setRun] = useState<(RunResult & { code: string }) | null>(null);
  const [busy, setBusy] = useState(false);
  const [finished, setFinished] = useState(false);
  const [first, setFirst] = useState(false); // 오늘 처음 끝낸 것인지
  const saidRef = useRef<HTMLDivElement>(null);
  const resultRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  const { stage, peeked } = draft;
  const now = request.stages[stage];
  const blocks = way === "blocks" ? now.blocks : undefined;
  const compare = !!blocks?.notes; // 실행하지 않고 정답 블록과 비교한다
  const runner = compare ? null : runnerOf(file);
  const bank = blocks ? requestBank(blocks) : [];
  const picks = blocks ? blocks.answers.map((_, i) => draft.picks[i] ?? null) : [];
  // 블록 채우기에서는 빈칸을 다 채워야 코드가 된다
  const code = blocks ? fillBlocks(blocks, picks.map((k) => (k == null ? null : bank[k]))) : draft.code;
  const opened = draft.hints[stage] ?? 0; // 이번 요구에서 연 힌트 수. 힌트보다 하나 많으면 모범 코드까지 본 것
  const helped = draft.hints.some((n) => n > 0); // 힌트를 보면 보너스 XP가 없다
  // 앞에서 맞춘 요구도 계속 맞아야 한다. 새 요구의 검사를 위에 둔다
  // (비교해서 채점할 때는 지금 뼈대의 빈칸만 본다)
  const tests = compare ? now.tests : [...now.tests, ...request.stages.slice(0, stage).flatMap((s) => s.tests)];
  const right = run ? run.results.filter((r) => r.ok).length : 0;
  const stale = !!run && run.code !== code;
  const passed = !!run && !stale && !run.broken && right === tests.length;
  const last = stage === request.stages.length - 1;

  useEffect(() => setLastLang(langId), [langId]);

  // 타입 검사기와 Python 실행기는 커서, 요구를 읽는 동안 미리 불러온다 (실패하면 실행할 때 다시 불러온다)
  useEffect(() => {
    runner?.load?.().catch(() => {});
  }, [runner]);

  useEffect(() => {
    try {
      if (finished) localStorage.removeItem(key);
      else localStorage.setItem(key, JSON.stringify(draft));
    } catch {
      /* 저장이 막힌 브라우저에서도 계속 풀 수 있다 */
    }
  }, [key, draft, finished]);

  useEffect(() => {
    if (!finished) return;
    window.scrollTo(0, 0);
    titleRef.current?.focus({ preventScroll: true });
  }, [finished]);

  async function execute() {
    if (busy || code == null) return;
    setBusy(true);
    const result = runner ? await runner.run(code, request, tests) : compareBlocks(blocks!, picks.map((k) => bank[k!]), tests);
    setRun({ ...result, code });
    setBusy(false);
    // 고치던 코드가 밀려나지 않게 첫 결과가 보일 만큼만 내린다
    requestAnimationFrame(() => resultRef.current?.querySelector("li, .broken")?.scrollIntoView({ block: "nearest" }));
  }

  function openHint() {
    const hints = request.stages.map((_, i) => (draft.hints[i] ?? 0) + (i === stage ? 1 : 0));
    setDraft({ ...draft, hints, peeked: peeked || hints[stage] > now.hints.length });
  }

  function forward() {
    if (last) {
      setFirst(!peeked && finishLesson(langId, tier, REQUEST[way], requestSize(request.stages), helped ? 1 : 0));
      setDraft({ ...draft, code: code ?? "" }); // 블록으로 채운 코드도 끝난 화면에서 보여 준다
      return setFinished(true);
    }
    setDraft({ ...draft, stage: stage + 1, picks: [] });
    setRun(null);
    requestAnimationFrame(() => {
      saidRef.current?.scrollIntoView({ block: "center" });
      saidRef.current?.focus({ preventScroll: true });
    });
  }

  function restart() {
    setDraft(freshDraft(request));
    setRun(null);
    setFinished(false);
  }

  const map = `/learn/${langId}`;
  const action = compare ? "확인" : "실행";

  if (finished)
    return (
      <div className="lesson">
        <SiteHeader />
        <main className="end request-end">
          <div className="stage" aria-hidden="true">
            <span className="stage-slot">
              <span className="stage-block">
                <Icon name="check" />
                {request.title}
              </span>
            </span>
          </div>
          <h1 ref={titleRef} tabIndex={-1}>
            요청을 끝냈어요
          </h1>
          <p className="end-line">
            {peeked
              ? "모범 코드를 봐서 XP는 없어요. 다음에는 안 보고 도전해 보세요."
              : helped
                ? "힌트를 참고해서 모든 요구를 맞췄어요."
                : "힌트 없이 모든 요구를 맞춰서 보너스 20 XP를 받았어요."}
          </p>
          {later && <p className="end-line">{tier + 1}단계에서는 같은 요청을 블록 없이 직접 써요.</p>}
          {!peeked && (
            <ul className="tally num">
              <li>
                <Icon name="bolt" />
                <b>+{lessonXp(requestSize(request.stages), helped ? 1 : 0)}</b> XP
              </li>
            </ul>
          )}
          {first && <StreakNote />}
          <div className="task-end">
            <Say who={CLIENT} text={request.outro} />
            {!compare && (
              <>
                <h2>내 코드</h2>
                <CodeEditor file={file} question={plain(draft.code)} compact />
              </>
            )}
            <h2>{compare ? "완성한 코드" : "모범 코드"}</h2>
            <CodeEditor file={file} question={plain(now.answer)} compact />
          </div>
          <section className="recap" aria-labelledby="recap-title">
            <h2 id="recap-title">{compare ? "완성한 코드에서 볼 점" : "모범 코드에서 볼 점"}</h2>
            <ul>
              {request.review.map(([title, desc]) => (
                <li key={title}>
                  <b>{title}</b>
                  <p>{desc}</p>
                </li>
              ))}
            </ul>
            <ReportButton target={itemKey(langId, tier, REQUEST[way], stage)} given={draft.code} />
          </section>
        </main>
        <footer className="feedback">
          <div className="wrap fb">
            <button type="button" className="ghost" onClick={restart}>
              처음부터 다시
            </button>
            <Link href={map} className="go">
              단계 목록
            </Link>
          </div>
        </footer>
      </div>
    );

  return (
    <div className="lesson">
      <header className="request-top">
        <div className="wrap">
          <Link href={map} className="x" aria-label="클라이언트 요청 나가기">
            <Icon name="back" />
          </Link>
          <h1>{request.title}</h1>
          <span className="num">
            요구 {stage + 1}/{request.stages.length}
          </span>
        </div>
      </header>

      <main className="wrap request">
        <section className="request-say" aria-label="요구사항">
          {request.stages.slice(0, stage + 1).map((s, i) => (
            <div key={i} ref={i === stage ? saidRef : undefined} tabIndex={i === stage ? -1 : undefined}>
              <Say who={CLIENT} text={s.say} />
              {(i === 0 ? request.sample : s.sample) && (
                <div className="request-sample">
                  <p>이렇게 불러요</p>
                  <pre className="answer-code">{i === 0 ? request.sample : s.sample}</pre>
                </div>
              )}
            </div>
          ))}
          {opened > 0 && (
            <ol className="hints" aria-label="힌트">
              {now.hints.slice(0, opened).map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ol>
          )}
          {opened > now.hints.length && (
            <>
              <p className="request-label">모범 코드</p>
              <CodeEditor file={file} question={plain(now.answer)} compact />
            </>
          )}
          {opened <= now.hints.length && (
            <button type="button" className="hero-link" onClick={openHint}>
              {opened < now.hints.length ? `힌트 보기 (${opened}/${now.hints.length})` : "모범 코드 보기 (XP를 받지 못해요)"}
            </button>
          )}
          <ReportButton key={stage} target={itemKey(langId, tier, REQUEST[way], stage)} given={code ?? ""} />
        </section>

        <section className="request-work" aria-label="내 코드">
          {!blocks ? (
            <CodeInput file={file} value={draft.code} onChange={(c) => setDraft((d) => ({ ...d, code: c }))} onRun={execute} />
          ) : (
            <FillBoard key={stage} file={file} blocks={blocks} bank={bank} picks={picks} onChange={(p) => setDraft({ ...draft, picks: p })} />
          )}
          {file.endsWith(".jsx") && <ReactScreen ran={!!run} />}
          {run && (
            <section ref={resultRef} className="results" aria-label="실행 결과">
              {run.broken ? (
                <div className="broken">
                  <b>코드를 실행하지 못했어요</b>
                  <p>{run.broken}</p>
                </div>
              ) : (
                <ul>
                  {tests.map((t, i) => (
                    <Outcome key={t.name} name={t.name} type={t.type} result={run.results[i]} want={t.want} args={t.args} given={t.given} fn={request.fn} unit={request.unit} />
                  ))}
                </ul>
              )}
              {run.logs.length > 0 && (
                <>
                  <p className="request-label">{file.endsWith(".py") ? "print" : "console.log"}</p>
                  <pre className="answer-code">{run.logs.join("\n")}</pre>
                </>
              )}
            </section>
          )}
        </section>
      </main>

      <footer className={`feedback${passed ? " ok" : ""}`}>
        <div className="wrap fb">
          <p className="request-status" role="status">
            {busy
              ? runner?.busy
              : passed
                ? "모든 요구를 맞췄어요"
                : !run
                  ? blocks
                    ? "블록을 눌러 빈칸을 채우세요. 끼운 블록을 누르면 빠져요."
                    : "코드를 다 쓰면 실행해 보세요. 여러 번 실행해도 괜찮아요."
                  : stale
                    ? `코드가 바뀌었어요. 다시 ${action}해 보세요.`
                    : run.broken
                      ? "오류를 고친 뒤 다시 실행해 보세요."
                      : `${tests.length}개 중 ${right}개가 맞아요`}
          </p>
          {passed ? (
            <button type="button" className="go" onClick={forward}>
              {last ? "결과 보기" : "다음 요구 받기"}
            </button>
          ) : (
            <button type="button" className="go" disabled={busy || code == null} onClick={execute}>
              {action}
            </button>
          )}
        </div>
      </footer>
    </div>
  );
}

function show(v: unknown, unit: string) {
  if (v === undefined) return "없음";
  if (typeof v === "number") return Number.isNaN(v) ? "NaN" : `${v.toLocaleString("ko-KR")}${unit}`;
  return JSON.stringify(safeValue(v));
}

type OutcomeProps = { name: string; type: RequestTest["type"]; result?: TestResult; want: unknown; args: unknown[]; given?: string; fn: string; unit: string };

/** 검사 하나의 결과. 틀리면 어떤 값을 넣었는지까지 보여 준다 */
function Outcome({ name, type, result, want, args, given, fn, unit }: OutcomeProps) {
  const ok = !!result?.ok;
  const text = result?.text;
  return (
    <li className={ok ? "ok" : "bad"}>
      <Icon name={ok ? "check" : "wrong"} />
      <div>
        <b>
          {name}
          <span className="sr">{ok ? " 맞음" : " 틀림"}</span>
        </b>
        {ok ? (
          <span>{type ? (type.fails ? "타입 오류가 나요" : "타입이 맞아요") : (text?.want ?? show(want, unit))}</span>
        ) : result?.error ? (
          <span>{result.error}</span>
        ) : (
          <span>
            나와야 하는 값 <strong>{text?.want ?? show(want, unit)}</strong>, 나온 값 <strong>{text ? text.value || "없음" : show(result?.value, unit)}</strong>
            {(text ? !text.value : result?.value === undefined) && ". return으로 값을 돌려줬는지 확인해 보세요."}
          </span>
        )}
        {!ok && <code>{type?.code ?? given ?? text?.call ?? `${fn}(${args.map((a) => JSON.stringify(a)).join(", ")})`}</code>}
      </div>
    </li>
  );
}
