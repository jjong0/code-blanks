import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Icon } from "@/components/Icon";
import { LangLogo } from "@/components/LangLogo";
import { ModePicker } from "@/components/ProgressBits";
import { SiteHeader } from "@/components/SiteHeader";
import { TierPath } from "@/components/TierPath";
import { getLanguage, langIds, LEVELS, tierSize } from "@/lib/lessons";

export function generateStaticParams() {
  return langIds.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: PageProps<"/learn/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  const l = getLanguage(lang);
  return l ? { title: `${l.name} 단계`, description: `${l.name}: ${l.topics}. ${LEVELS.join(" → ")} 5단계 빈칸 문제.` } : {};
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
      <TierPath lang={lang} color={l.color} tiers={tiers} />
    </main>
  );
}
