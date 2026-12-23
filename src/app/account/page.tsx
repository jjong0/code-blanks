import type { Metadata } from "next";
import { AccountPanel } from "@/components/AccountPanel";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export const metadata: Metadata = { title: "내 계정", robots: { index: false } };

export default function AccountPage() {
  return (
    <>
      <SiteHeader />
      <main className="wrap doc">
        <h1>내 계정</h1>
        <AccountPanel />
      </main>
      <SiteFooter />
    </>
  );
}
