import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export const metadata: Metadata = { title: "없는 페이지" };

/** 없는 주소, 없는 언어·단계·레슨을 열었을 때 */
export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main className="end">
        <div className="stage lost" aria-hidden="true">
          <span className="stage-slot">
            <span className="stage-block">404</span>
          </span>
        </div>
        <h1>여기는 빈칸이에요</h1>
        <p className="end-line">주소가 잘못됐거나 없어진 페이지예요. 첫 화면에서 언어를 다시 골라 주세요.</p>
        <div className="acts lost-acts">
          <Link href="/" className="go">
            첫 화면으로
          </Link>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
