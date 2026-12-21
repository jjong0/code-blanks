"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { authClient } from "@/lib/auth-client";
import { syncAccount } from "@/lib/progress";

/** 로그인 상태가 바뀔 때마다 학습 기록을 계정과 맞춘다. 레이아웃에 한 번만 둔다 */
export function AccountSync() {
  const { data, isPending } = authClient.useSession();
  const id = data?.user.id ?? null;
  useEffect(() => {
    if (!isPending) void syncAccount(id);
  }, [id, isPending]);
  return null;
}

/** 머리글 오른쪽: 로그인 링크 또는 이름과 로그아웃 */
export function AccountMenu() {
  const { data, isPending } = authClient.useSession();
  const router = useRouter();
  const [busy, setBusy] = useState(false);

  if (isPending) return <span className="account" aria-hidden="true" />;

  if (!data) {
    return (
      <Link href="/login" className="account-link">
        로그인
      </Link>
    );
  }

  return (
    <span className="account">
      <Link href="/account" className="who" title={`${data.user.email} · 내 계정`}>
        {data.user.name}
      </Link>
      <button
        type="button"
        className="account-link"
        disabled={busy}
        onClick={async () => {
          setBusy(true);
          await authClient.signOut();
          setBusy(false);
          router.refresh();
        }}
      >
        로그아웃
      </button>
    </span>
  );
}
