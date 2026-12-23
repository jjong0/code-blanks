import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { LessonRunner } from "@/components/LessonRunner";
import { getLanguage, getLesson, langIds, languages, lessonCount, LEVELS, nextLesson, unitOf } from "@/lib/lessons";

// 언어 × 단계 × 레슨 페이지를 빌드할 때 모두 미리 만든다
export function generateStaticParams() {
  return langIds.flatMap((lang) =>
    languages[lang].tiers.flatMap((t, i) =>
      Array.from({ length: lessonCount(t) }, (_, l) => ({ lang, tier: String(i + 1), lesson: String(l + 1) })),
    ),
  );
}

type Params = PageProps<"/learn/[lang]/[tier]/[lesson]">["params"];

async function resolve(params: Params) {
  const { lang, tier, lesson } = await params;
  const language = getLanguage(lang);
  const n = Number(tier);
  const l = Number(lesson);
  const t = language?.tiers[n - 1];
  const questions = getLesson(lang, n, l);
  return language && t && questions && Number.isInteger(n) ? { lang, n, l, language, t, questions, ...unitOf(t, l) } : null;
}

export async function generateMetadata({ params }: PageProps<"/learn/[lang]/[tier]/[lesson]">): Promise<Metadata> {
  const r = await resolve(params);
  if (!r) return {};
  const [topic, about] = r.t.units[r.unit - 1];
  return {
    title: `${r.language.name} ${topic} 연습 문제 · ${r.n}단계 레슨 ${r.part}`,
    description: `${r.language.name} ${LEVELS[r.n - 1]} 단계, ${topic} ${r.part === 1 ? "첫" : "두"} 번째 레슨: ${about}`,
    alternates: { canonical: `/learn/${r.lang}/${r.n}/${r.l}` },
  };
}

export default function LessonPage({ params }: PageProps<"/learn/[lang]/[tier]/[lesson]">) {
  return (
    <Suspense fallback={<LessonSkeleton />}>
      <Lesson params={params} />
    </Suspense>
  );
}

async function Lesson({ params }: { params: Params }) {
  const r = await resolve(params);
  if (!r) notFound();
  const { lang, n, l, language, t, questions, unit, part } = r;
  return (
    <LessonRunner
      key={`${lang}/${n}/${l}`}
      langId={lang}
      tier={n}
      lesson={l}
      lessons={lessonCount(t)}
      name={language.name}
      file={language.file}
      title={`${LEVELS[n - 1]} · ${t.title}`}
      unit={t.units[unit - 1][0]}
      part={part}
      questions={questions}
      after={nextLesson(lang, n, l)}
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
