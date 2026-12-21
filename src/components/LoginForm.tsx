"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { authClient } from "@/lib/auth-client";

const MESSAGES: Record<string, string> = {
  INVALID_EMAIL_OR_PASSWORD: "이메일이나 비밀번호가 맞지 않아요.",
  USER_ALREADY_EXISTS: "이미 가입된 이메일이에요. 로그인해 주세요.",
  USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL: "이미 가입된 이메일이에요. 로그인해 주세요.",
  PASSWORD_TOO_SHORT: "비밀번호는 8자 이상이어야 해요.",
  INVALID_EMAIL: "이메일 형식을 확인해 주세요.",
};

export function LoginForm() {
  const router = useRouter();
  const [mode, setMode] = useState<"in" | "up">("in");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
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
