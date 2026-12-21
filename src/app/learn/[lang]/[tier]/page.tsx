import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { LessonRunner } from "@/components/LessonRunner";
import { getLanguage, langIds, languages, LEVELS } from "@/lib/lessons";

// 언어 × 단계 레슨 페이지를 빌드할 때 모두 미리 만든다
export function generateStaticParams() {
  return langIds.flatMap((lang) => languages[lang].tiers.map((_, i) => ({ lang, tier: String(i + 1) })));
}

type Params = PageProps<"/learn/[lang]/[tier]">["params"];

async function resolve(params: Params) {
  const { lang, tier } = await params;
  const language = getLanguage(lang);
  const n = Number(tier);
  const t = language?.tiers[n - 1];
  return language && t && Number.isInteger(n) ? { lang, n, language, t } : null;
}

export async function generateMetadata({ params }: PageProps<"/learn/[lang]/[tier]">): Promise<Metadata> {
  const r = await resolve(params);
  return r ? { title: `${r.language.name} ${r.n}단계 · ${r.t.title}` } : {};
}

export default function TierLessonPage({ params }: PageProps<"/learn/[lang]/[tier]">) {
  return (
    <Suspense fallback={<LessonSkeleton />}>
      <Lesson params={params} />
    </Suspense>
  );
}

async function Lesson({ params }: { params: Params }) {
  const r = await resolve(params);
  if (!r) notFound();
  const { lang, n, language, t } = r;
  return (
    <LessonRunner
      key={`${lang}/${n}`}
      langId={lang}
      tier={n}
      name={language.name}
      file={language.file}
      title={`${LEVELS[n - 1]} · ${t.title}`}
      questions={t.questions}
      hasNext={n < language.tiers.length}
    />
  );
}

function LessonSkeleton() {
  return (
    <div className="lesson" aria-busy="true">
      <div className="wrap top">
        <span className="x" />
        <div className="prog" />
      </div>
      <main className="q">
        <p className="ask">문제를 불러오는 중…</p>
      </main>
    </div>
  );
}
