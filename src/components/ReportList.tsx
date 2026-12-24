"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { listReports, removeReports } from "@/app/actions/report";
import { authClient } from "@/lib/auth-client";
import { reasonLabel, type Report } from "@/lib/report";

const when = new Intl.DateTimeFormat("ko-KR", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Seoul" });

const asText = (r: Report) =>
  [`[${r.key}] ${r.where}`, `문제: ${r.ask}`, `이유: ${reasonLabel(r.reason)}`, r.note && `내용: ${r.note}`, r.given && `낸 답: ${r.given}`].filter(Boolean).join("\n");

/** 관리자가 보는 신고 목록. 로그아웃하거나 계정을 바꾸면 불러온 내용을 바로 버린다 */
export function ReportList() {
  const { data, isPending } = authClient.useSession();
  if (isPending) return <p className="sub">불러오는 중…</p>;
  return data ? <Reports key={data.user.id} /> : <NotAdmin />;
}

function NotAdmin() {
  return (
    <p className="sub">
      관리자만 볼 수 있는 화면이에요. <Link href="/login">관리자 계정으로 로그인</Link>
    </p>
  );
}

/** 볼 수 있는 사람인지는 서버가 정한다 */
function Reports() {
  const [got, setGot] = useState<Awaited<ReturnType<typeof listReports>> | "wait" | "fail">("wait");
  const [busy, setBusy] = useState(false);
  const [sure, setSure] = useState(false);
  const [message, setMessage] = useState("");

  const load = useCallback(
    () =>
      listReports().then(
        (r) => setGot(r),
        () => setGot("fail"),
      ),
    [],
  );
  useEffect(() => void load(), [load]);

  if (got === "wait") return <p className="sub">불러오는 중…</p>;
  if (got === "fail") return <p className="sub">신고를 불러오지 못했어요. 새로고침해 주세요.</p>;
  if (!got) return <NotAdmin />;
  const { total, reports } = got;
  if (!total) return <p className="sub">받은 신고가 없어요.</p>;
  const rest = total > reports.length;

  async function remove(ids: string[]) {
    setBusy(true);
    const ok = await removeReports(ids).catch(() => false);
    if (ok) await load(); // 다음 신고가 있으면 이어서 보인다
    setBusy(false);
    setSure(false);
    setMessage(ok ? "" : "지우지 못했어요. 다시 눌러 주세요.");
  }

  async function copy() {
    const ok = await navigator.clipboard.writeText(reports.map(asText).join("\n\n")).then(
      () => true,
      () => false,
    );
    setMessage(ok ? `${reports.length}개를 복사했어요.` : "복사하지 못했어요.");
  }

  return (
    <>
      <p className="sub">
        {total}개{rest && ` 중 오래된 ${reports.length}개를 보여 줘요`}. 문제를 고쳤거나 고칠 것이 없으면 지워 주세요.
      </p>
      <div className="acts">
        {sure ? (
          <>
            <button type="button" className="ghost" disabled={busy} onClick={() => setSure(false)}>
              취소
            </button>
            <button type="button" className="go danger-go" disabled={busy} onClick={() => remove(reports.map((r) => r.id))}>
              {busy ? "지우는 중…" : `정말 ${reports.length}개 지우기`}
            </button>
          </>
        ) : (
          <>
            <button type="button" className="ghost" onClick={copy}>
              {reports.length}개 복사
            </button>
            <button type="button" className="ghost" onClick={() => setSure(true)}>
              {reports.length}개 모두 지우기
            </button>
          </>
        )}
      </div>
      <p role="status">{message}</p>
      <ul>
        {reports.map((r) => (
          <li key={r.id}>
            <p className="report-where">
              {r.where} <time dateTime={r.at}>{when.format(new Date(r.at))}</time>
            </p>
            <h2>{r.href ? <Link href={r.href}>{r.ask}</Link> : r.ask}</h2>
            <p>
              <b>{reasonLabel(r.reason)}</b>
            </p>
            {r.note && <p className="report-said">{r.note}</p>}
            {r.given && (
              <>
                <p className="report-where">낸 답</p>
                <pre className="answer-code">{r.given}</pre>
              </>
            )}
            <button type="button" className="ghost" disabled={busy} onClick={() => remove([r.id])}>
              처리하고 지우기
            </button>
          </li>
        ))}
      </ul>
    </>
  );
}
