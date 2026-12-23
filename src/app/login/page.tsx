import type { Metadata } from "next";
import { Suspense } from "react";
import { LoginForm } from "@/components/LoginForm";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { googleEnabled, kakaoEnabled, passwordEnabled } from "@/lib/auth-options";

export const metadata: Metadata = { title: "로그인", robots: { index: false } };

export default function LoginPage() {
  return (
    <>
      <SiteHeader />
      <main className="auth">
        {/* 주소의 ?error= 를 읽으므로 Suspense 안에 둔다 */}
        <Suspense>
          <LoginForm google={googleEnabled} kakao={kakaoEnabled} password={passwordEnabled} />
        </Suspense>
      </main>
      <SiteFooter />
    </>
  );
}
