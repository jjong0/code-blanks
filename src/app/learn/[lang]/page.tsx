import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Icon } from "@/components/Icon";
import { LangLogo } from "@/components/LangLogo";
import { ModePicker } from "@/components/ProgressBits";
import { ReviewLink } from "@/components/ReviewLink";
import { SiteHeader } from "@/components/SiteHeader";
import { TierPath } from "@/components/TierPath";
import { getLanguage, langIds, LEVELS, tierSize } from "@/lib/lessons";

export function generateStaticParams() {
  return langIds.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: PageProps<"/learn/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  const l = getLanguage(lang);
  if (!l) return {};
  const total = l.tiers.reduce((n, t) => n + tierSize(t), 0);
  return {
    title: `${l.name} 연습 문제 ${total}개`,
    description: `${l.name} ${l.topics}. 코드의 빈칸 채우기, 출력 맞히기, 버그 찾기 문제를 ${LEVELS[0]}부터 ${LEVELS.at(-1)}까지 ${l.tiers.length}단계로 풀어요.`,
    alternates: { canonical: `/learn/${lang}` },
  };
}

// params(URL 값)를 읽는 부분은 Suspense 안에 둔다 (Next 16 Cache Components)
export default function LanguagePage({ params }: PageProps<"/learn/[lang]">) {
  return (
    <>
      <SiteHeader />
      <Suspense fallback={<main className="wrap tiers-page" aria-busy="true" />}>
        <Tiers params={params} />
      </Suspense>
    </>
  );
}

async function Tiers({ params }: { params: PageProps<"/learn/[lang]">["params"] }) {
  const { lang } = await params;
  const l = getLanguage(lang);
  if (!l) notFound();

  const total = l.tiers.reduce((n, t) => n + tierSize(t), 0);
  const tiers = l.tiers.map((t, i) => ({
    n: i + 1,
    level: LEVELS[i],
    title: t.title,
    count: tierSize(t),
    task: t.task?.title,
    request: t.request?.title,
    writing: t.writing?.title,
    solo: t.solo?.title,
    units: t.units,
  }));

  return (
    <main className="wrap tiers-page">
      <Link href="/" className="back">
        <Icon name="back" /> 언어 고르기
      </Link>
      <div className="tiers-head" style={{ "--c": l.color } as React.CSSProperties}>
        <LangLogo id={lang} size={64} />
        <div>
          <h1>{l.name}</h1>
          <p className="sub">
            {l.topics} · {l.tiers.length}단계 {total}문제
          </p>
        </div>
        <ModePicker />
      </div>
      <ReviewLink />
      <TierPath lang={lang} color={l.color} tiers={tiers} />
    </main>
  );
}
