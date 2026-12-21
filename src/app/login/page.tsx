import type { Metadata } from "next";
import { LoginForm } from "@/components/LoginForm";
import { SiteHeader } from "@/components/SiteHeader";

export const metadata: Metadata = { title: "로그인" };

export default function LoginPage() {
  return (
    <>
      <SiteHeader />
      <main className="auth">
        <LoginForm />
      </main>
    </>
  );
}
