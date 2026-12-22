import type { Metadata, Viewport } from "next";
import { JetBrains_Mono } from "next/font/google";
import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";
import { AccountSync } from "@/components/Account";
import "./globals.css";

const mono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "600"],
});

export const metadata: Metadata = {
  title: { default: "빈칸 코딩", template: "%s · 빈칸 코딩" },
  description: "코드의 빈칸을 블록으로 고르거나 직접 써서 채우며 React, Next.js, JavaScript, TypeScript, Java, Python을 익혀요.",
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
      </body>
    </html>
  );
}
