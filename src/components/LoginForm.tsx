"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { authClient } from "@/lib/auth-client";

// 구글 로그인에서 돌아올 때 주소에 붙는 오류 (?error=...)
const OAUTH_MESSAGES: Record<string, string> = {
  access_denied: "로그인을 취소했어요.",
};

/**
 * 로그인은 구글로만 한다. 처음 로그인하면 계정이 자동으로 만들어진다.
 * password는 로컬 개발에서 테스트 계정을 쓸 때만 켜진다 (DEV_PASSWORD_LOGIN=1).
 */
export function LoginForm({ google, kakao, password }: { google: boolean; kakao: boolean; password: boolean }) {
  const oauthError = useSearchParams().get("error");
  const [busy, setBusy] = useState<"google" | "kakao" | null>(null);
  const [error, setError] = useState(
    oauthError ? (OAUTH_MESSAGES[oauthError] ?? "로그인에 실패했어요. 다시 시도해 주세요.") : "",
  );

  async function social(provider: "google" | "kakao") {
    setBusy(provider);
    setError("");
    // 구글·카카오 화면으로 이동했다가 돌아온다. 실패하면 /login?error=... 로 돌아온다
    const { error } = await authClient.signIn.social({ provider, callbackURL: "/", errorCallbackURL: "/login" });
    if (error) {
      setBusy(null);
      setError("로그인을 시작하지 못했어요. 잠시 후 다시 시도해 주세요.");
    }
  }

  return (
    <div className="auth-card">
      <h1>로그인</h1>
      <p className="sub">
        구글이나 카카오 계정으로 로그인하면 XP와 진도가 저장돼 어느 기기에서든 이어서 풀 수 있어요. 처음이면 계정이 바로 만들어지고, 지금 이
        브라우저에서 쌓은 기록도 옮겨 담아요.
      </p>

      {kakao && (
        <button type="button" className="wide kakao" onClick={() => social("kakao")} disabled={busy !== null}>
          <svg viewBox="0 0 24 24" aria-hidden="true" width="20" height="20">
            <path fill="currentColor" d="M12 3.5C6.8 3.5 2.6 6.8 2.6 10.9c0 2.6 1.7 4.9 4.3 6.2l-1 3.8c-.1.3.3.6.6.4l4.5-3c.3 0 .7.1 1 .1 5.2 0 9.4-3.3 9.4-7.4S17.2 3.5 12 3.5z" />
          </svg>
          {busy === "kakao" ? "카카오로 이동하는 중…" : "카카오로 계속하기"}
        </button>
      )}

      {google && (
        <button type="button" className="ghost wide google" onClick={() => social("google")} disabled={busy !== null}>
          <svg viewBox="0 0 24 24" aria-hidden="true" width="20" height="20">
            <path fill="#4285F4" d="M22.6 12.3c0-.8-.1-1.6-.2-2.3H12v4.4h5.9a5 5 0 0 1-2.2 3.3v2.7h3.6c2.1-1.9 3.3-4.8 3.3-8.1z" />
            <path fill="#34A853" d="M12 23c3 0 5.5-1 7.3-2.7l-3.6-2.7c-1 .7-2.2 1.1-3.7 1.1-2.9 0-5.3-1.9-6.2-4.5H2.1v2.8A11 11 0 0 0 12 23z" />
            <path fill="#FBBC05" d="M5.8 14.2a6.6 6.6 0 0 1 0-4.3V7.1H2.1a11 11 0 0 0 0 9.9l3.7-2.8z" />
            <path fill="#EA4335" d="M12 5.4c1.6 0 3.1.6 4.2 1.7l3.2-3.2A11 11 0 0 0 2.1 7.1l3.7 2.8C6.7 7.3 9.1 5.4 12 5.4z" />
          </svg>
          {busy === "google" ? "구글로 이동하는 중…" : "구글로 계속하기"}
        </button>
      )}

      {!google && !kakao && (
        <p className="form-error" role="alert">
          지금은 로그인할 수 없어요. 로그인하지 않아도 문제는 풀 수 있고, 기록은 이 브라우저에 저장돼요.
        </p>
      )}

      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}

      <p className="note login-note">
        로그인하면 <Link href="/privacy">개인정보처리방침</Link>에 따라 이름, 이메일, 학습 기록을 저장해요.
      </p>

      {password && <DevPasswordLogin />}
    </div>
  );
}

/** 로컬 개발 전용: data/test-account.json 의 테스트 계정으로 로그인 */
function DevPasswordLogin() {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setBusy(true);
    setError("");
    const { error } = await authClient.signIn.email({ email: String(f.get("email")).trim(), password: String(f.get("password")) });
    setBusy(false);
    if (error) return setError("이메일이나 비밀번호가 맞지 않아요.");
    router.push("/");
    router.refresh();
  }

  return (
    <form onSubmit={submit} className="dev-login">
      <p className="or" aria-hidden="true">
        <span>개발용 비밀번호 로그인</span>
      </p>
      <label className="field">
        <span>이메일</span>
        <input name="email" type="email" autoComplete="email" required />
      </label>
      <label className="field">
        <span>비밀번호</span>
        <input name="password" type="password" autoComplete="current-password" required />
      </label>
      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}
      <button type="submit" className="ghost wide" disabled={busy}>
        {busy ? "잠시만요…" : "개발용 로그인"}
      </button>
    </form>
  );
}
