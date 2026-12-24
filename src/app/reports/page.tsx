import type { Metadata } from "next";
import { ReportList } from "@/components/ReportList";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export const metadata: Metadata = { title: "받은 신고", robots: { index: false } };

export default function ReportsPage() {
  return (
    <>
      <SiteHeader />
      <main className="wrap doc reports">
        <h1>받은 신고</h1>
        <ReportList />
      </main>
      <SiteFooter />
    </>
  );
}
