import type { Metadata } from "next";
import { Hero } from "@/components/Hero";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: `${SITE_NAME} · 빈칸을 채우며 배우는 코딩 연습 문제` },
  description:
    "React, Next.js, JavaScript, TypeScript, Java, Python 코드의 빈칸을 채우며 배워요. 입문부터 실전까지 5단계, 로그인 없이 무료로 바로 풀 수 있어요.",
  alternates: { canonical: "/" },
};

// 검색 결과에 주소 대신 사이트 이름이 나오게 한다
const siteLd = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SITE_NAME,
  url: `${SITE_URL}/`,
  inLanguage: "ko",
});

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: siteLd }} />
      <div className="home-top">
        <SiteHeader />
        <Hero />
      </div>
      <SiteFooter />
    </>
  );
}
