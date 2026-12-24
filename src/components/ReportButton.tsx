"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { sendReport } from "@/app/actions/report";
import { NOTE_MAX, REASONS, type Reason } from "@/lib/report";

type Props = {
  target: string; // 신고할 문제 (report.ts의 키)
  given: string; // 내가 고르거나 쓴 답. 신고에 함께 보낸다
};

/** 문제 오류 신고. 누르면 이유를 고르는 창이 뜬다 */
export function ReportButton({ target, given }: Props) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" className="report-open" onClick={() => setOpen(true)}>
        문제 신고
      </button>
      {open && createPortal(<ReportDialog target={target} given={given} onClose={() => setOpen(false)} />, document.body)}
    </>
  );
}

function ReportDialog({ target, given, onClose }: Props & { onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [reason, setReason] = useState<Reason | null>(null);
  const [note, setNote] = useState("");
  const [state, setState] = useState<"idle" | "busy" | "sent">("idle");
  const [error, setError] = useState("");

  // Next는 떠난 화면을 숨겨만 두므로, 화면을 떠날 때 창도 닫는다 (닫힘 알림은 늦게 오므로 아래 onClose에서 정말 닫혔는지 본다)
  useLayoutEffect(() => {
    const dialog = ref.current;
    dialog?.showModal();
    return () => dialog?.close();
  }, []);

  async function send() {
    if (!reason) return setError("무엇이 이상한지 하나를 골라 주세요.");
    if (reason === "etc" && !note.trim()) return setError("어떤 문제인지 짧게 적어 주세요.");
    setError("");
    setState("busy");
    const result = await sendReport(target, reason, note, given).catch(() => "fail" as const);
    setState(result === "ok" ? "sent" : "idle");
    if (result === "full") setError("지금은 신고가 많아 더 받지 못해요. 나중에 다시 보내 주세요.");
    else if (result !== "ok") setError("신고를 보내지 못했어요. 인터넷 연결을 확인하고 다시 보내 주세요.");
  }

  return (
    <dialog ref={ref} className="leave report" aria-labelledby="report-title" onClose={() => !ref.current?.open && onClose()}>
      {state === "sent" ? (
        <>
          <h2 id="report-title">신고를 보냈어요</h2>
          <p role="status">확인하고 문제를 고칠게요. 알려 주셔서 고마워요.</p>
          <div className="acts">
            <button type="button" className="go" autoFocus onClick={() => ref.current?.close()}>
              계속 풀기
            </button>
          </div>
        </>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            void send();
          }}
        >
          <h2 id="report-title">무엇이 이상한가요?</h2>
          <fieldset>
            <legend className="sr">신고 이유</legend>
            {REASONS.map(([id, label]) => (
              <label key={id}>
                <input type="radio" name="reason" value={id} checked={reason === id} onChange={() => setReason(id)} />
                {label}
              </label>
            ))}
          </fieldset>
          <label className="report-note">
            자세한 내용{reason === "etc" ? "" : " (안 적어도 돼요)"}
            <textarea rows={3} maxLength={NOTE_MAX} value={note} onChange={(e) => setNote(e.target.value)} />
          </label>
          <p>{given && "내가 낸 답도 함께 보내요. "}누가 보냈는지는 저장하지 않으니, 이름이나 연락처는 적지 마세요.</p>
          {error && (
            <p className="form-error" role="alert">
              {error}
            </p>
          )}
          <div className="acts">
            <button type="button" className="ghost" onClick={() => ref.current?.close()}>
              취소
            </button>
            <button type="submit" className="go" disabled={state === "busy"}>
              {state === "busy" ? "보내는 중…" : "보내기"}
            </button>
          </div>
        </form>
      )}
    </dialog>
  );
}
