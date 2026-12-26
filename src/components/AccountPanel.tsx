"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { countReports } from "@/app/actions/report";
import { authClient } from "@/lib/auth-client";
import { KAKAO_EMAIL_DOMAIN } from "@/lib/kakao";
import { useProgress } from "@/lib/progress";
import { StreakFacts } from "./Streak";
import { skipVisits } from "./Visits";

/** 계정 정보와 계정 삭제. 삭제는 한 번 더 확인한다 */
export function AccountPanel() {
  const { data, isPending } = authClient.useSession();
  const { xp } = useProgress();
  const router = useRouter();
  const [confirming, setConfirming] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [reports, setReports] = useState<number | null>(null); // 관리자에게만 수가 온다
  const id = data?.user.id;

  useEffect(() => {
    if (!id) return;
    countReports().then(
      (n) => {
        setReports(n);
        if (n != null) skipVisits();
      },
      () => {},
    );
  }, [id]);

  if (isPending) return <p className="sub">불러오는 중…</p>;

  if (!data) {
    return (
      <>
        <p>
          로그인하지 않았어요. 학습 기록은 이 브라우저에만 저장돼요. <Link href="/login">로그인</Link>
        </p>
        <dl className="facts">
          <StreakFacts />
          <dt>XP</dt>
          <dd className="num">{xp}</dd>
        </dl>
      </>
    );
  }

  async function remove() {
    setBusy(true);
    setError("");
    const { error } = await authClient.deleteUser();
    setBusy(false);
    if (error) {
      setError(
        error.code === "SESSION_EXPIRED"
          ? "보안을 위해 로그인한 지 오래된 상태에서는 지울 수 없어요. 로그아웃 후 다시 로그인하고 지워 주세요."
          : "계정을 지우지 못했어요. 잠시 뒤 다시 시도해 주세요.",
      );
      return;
    }
    router.push("/");
    router.refresh();
  }

  return (
    <>
      <dl className="facts">
        <dt>이름</dt>
        <dd>{data.user.name}</dd>
        <dt>로그인</dt>
        <dd>{data.user.email.endsWith(`@${KAKAO_EMAIL_DOMAIN}`) ? "카카오 계정" : `구글 계정 · ${data.user.email}`}</dd>
        <StreakFacts />
        <dt>XP</dt>
        <dd className="num">{xp}</dd>
      </dl>
      {reports != null && (
        <p>
          <Link href="/reports">받은 신고 {reports}개</Link>
        </p>
      )}

      <section className="danger" aria-labelledby="delete-title">
        <h2 id="delete-title">계정 삭제</h2>
        <p>계정, 로그인 기록, 연결된 구글·카카오 정보, 학습 기록이 모두 바로 지워지고 되돌릴 수 없어요.</p>
        {confirming ? (
          <div className="acts">
            <button type="button" className="ghost" onClick={() => setConfirming(false)} disabled={busy}>
              취소
            </button>
            <button type="button" className="go danger-go" onClick={remove} disabled={busy}>
              {busy ? "지우는 중…" : "정말 삭제하기"}
            </button>
          </div>
        ) : (
          <button type="button" className="ghost" onClick={() => setConfirming(true)}>
            계정 삭제
          </button>
        )}
        {error && (
          <p className="form-error" role="alert">
            {error}
          </p>
        )}
      </section>
    </>
  );
}
