"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { authClient } from "@/lib/auth-client";

const MESSAGES: Record<string, string> = {
  INVALID_EMAIL_OR_PASSWORD: "이메일이나 비밀번호가 맞지 않아요.",
  USER_ALREADY_EXISTS: "이미 가입된 이메일이에요. 로그인해 주세요.",
  USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL: "이미 가입된 이메일이에요. 로그인해 주세요.",
  PASSWORD_TOO_SHORT: "비밀번호는 8자 이상이어야 해요.",
  INVALID_EMAIL: "이메일 형식을 확인해 주세요.",
};

// 구글 로그인에서 돌아올 때 주소에 붙는 오류 (?error=...)
const OAUTH_MESSAGES: Record<string, string> = {
  account_not_linked: "이 이메일은 비밀번호로 가입돼 있어요. 아래에서 이메일로 로그인해 주세요.",
  access_denied: "구글 로그인을 취소했어요.",
};

export function LoginForm({ google }: { google: boolean }) {
  const router = useRouter();
  const oauthError = useSearchParams().get("error");
  const [mode, setMode] = useState<"in" | "up">("in");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(
    oauthError ? (OAUTH_MESSAGES[oauthError] ?? "구글 로그인에 실패했어요. 다시 시도해 주세요.") : "",
  );

  async function withGoogle() {
    setBusy(true);
    setError("");
    // 구글 화면으로 이동했다가 돌아온다. 실패하면 /login?error=... 로 돌아온다
    const { error } = await authClient.signIn.social({ provider: "google", callbackURL: "/", errorCallbackURL: "/login" });
    if (error) {
      setBusy(false);
      setError("구글 로그인을 시작하지 못했어요. 잠시 후 다시 시도해 주세요.");
    }
  }
  const signup = mode === "up";

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const email = String(f.get("email")).trim();
    const password = String(f.get("password"));
    setBusy(true);
    setError("");
    const { error } = signup
      ? await authClient.signUp.email({ email, password, name: String(f.get("name")).trim() || email.split("@")[0] })
      : await authClient.signIn.email({ email, password });
    setBusy(false);
    if (error) {
      setError(MESSAGES[error.code ?? ""] ?? "잠시 후 다시 시도해 주세요.");
      return;
    }
    router.push("/");
    router.refresh();
  }

  return (
    <div className="auth-card">
      <h1>{signup ? "계정 만들기" : "다시 오셨네요"}</h1>
      <p className="sub">
        {signup
          ? "가입하면 XP와 진도가 계정에 저장돼요. 지금 이 브라우저에서 쌓은 기록도 옮겨 담아요."
          : "로그인하면 어느 기기에서든 이어서 풀 수 있어요."}
      </p>

      <div className="seg auth-seg" role="group" aria-label="로그인 또는 회원가입">
        <button type="button" aria-pressed={!signup} onClick={() => { setMode("in"); setError(""); }}>
          로그인
        </button>
        <button type="button" aria-pressed={signup} onClick={() => { setMode("up"); setError(""); }}>
          회원가입
        </button>
      </div>

      {google && (
        <>
          <button type="button" className="ghost wide google" onClick={withGoogle} disabled={busy}>
            <svg viewBox="0 0 24 24" aria-hidden="true" width="20" height="20">
              <path fill="#4285F4" d="M22.6 12.3c0-.8-.1-1.6-.2-2.3H12v4.4h5.9a5 5 0 0 1-2.2 3.3v2.7h3.6c2.1-1.9 3.3-4.8 3.3-8.1z" />
              <path fill="#34A853" d="M12 23c3 0 5.5-1 7.3-2.7l-3.6-2.7c-1 .7-2.2 1.1-3.7 1.1-2.9 0-5.3-1.9-6.2-4.5H2.1v2.8A11 11 0 0 0 12 23z" />
              <path fill="#FBBC05" d="M5.8 14.2a6.6 6.6 0 0 1 0-4.3V7.1H2.1a11 11 0 0 0 0 9.9l3.7-2.8z" />
              <path fill="#EA4335" d="M12 5.4c1.6 0 3.1.6 4.2 1.7l3.2-3.2A11 11 0 0 0 2.1 7.1l3.7 2.8C6.7 7.3 9.1 5.4 12 5.4z" />
            </svg>
            구글로 계속하기
          </button>
          <p className="or" aria-hidden="true">
            <span>또는 이메일로</span>
          </p>
        </>
      )}

      <form onSubmit={submit}>
        {signup && (
          <label className="field">
            <span>이름</span>
            <input id="name" name="name" autoComplete="nickname" placeholder="화면에 보일 이름" maxLength={40} />
          </label>
        )}
        <label className="field">
          <span>이메일</span>
          <input id="email" name="email" type="email" autoComplete="email" required />
        </label>
        <label className="field">
          <span>비밀번호</span>
          <input
            id="password"
            name="password"
            type="password"
            autoComplete={signup ? "new-password" : "current-password"}
            minLength={8}
            required
          />
          {signup && <small>8자 이상</small>}
        </label>
        {error && (
          <p className="form-error" role="alert">
            {error}
          </p>
        )}
        <button type="submit" className="go wide" disabled={busy}>
          {busy ? "잠시만요…" : signup ? "가입하고 시작하기" : "로그인"}
        </button>
      </form>
    </div>
  );
}
