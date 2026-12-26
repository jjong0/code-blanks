import type { Metadata, Viewport } from "next";
import { JetBrains_Mono } from "next/font/google";
import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";
import { AccountSync } from "@/components/Account";
import { Visits } from "@/components/Visits";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import "./globals.css";

const mono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: SITE_NAME, template: `%s · ${SITE_NAME}` },
  description: "코드의 빈칸을 블록으로 고르거나 직접 써서 채우며 React, Next.js, JavaScript, TypeScript, Java, Python을 익혀요.",
  // 공유 제목과 설명은 페이지마다 title, description을 그대로 따라간다. 페이지에서 openGraph를 따로 쓰면 공유 이미지가 빠진다.
  openGraph: { type: "website", siteName: SITE_NAME, locale: "ko_KR" },
  twitter: { card: "summary_large_image" },
  // 구글 서치 콘솔 소유 확인. 공개되는 값이고, 지우면 확인이 풀린다.
  verification: { google: "5hirAtwNjvRsrm-XFYR6xSAxK7KI3hT7B7NCRD8poUs" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f6f6f3" },
    { media: "(prefers-color-scheme: dark)", color: "#121316" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className={mono.variable}>
      <body>
        <AccountSync />
        {children}
        {process.env.VERCEL_ENV === "production" && <Visits />}
      </body>
    </html>
  );
}
