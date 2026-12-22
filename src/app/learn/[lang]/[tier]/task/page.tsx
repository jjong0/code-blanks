import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { LessonRunner } from "@/components/LessonRunner";
import { getLanguage, getLesson, langIds, languages, TASK } from "@/lib/lessons";

export function generateStaticParams() {
  return langIds.flatMap((lang) =>
    languages[lang].tiers.flatMap((t, i) => (t.task ? [{ lang, tier: String(i + 1) }] : [])),
  );
}

type Params = PageProps<"/learn/[lang]/[tier]/task">["params"];

async function resolve(params: Params) {
  const { lang, tier } = await params;
  const language = getLanguage(lang);
  const task = language?.tiers[Number(tier) - 1]?.task;
  const questions = getLesson(lang, Number(tier), TASK);
  return language && task && questions ? { lang, n: Number(tier), language, task, questions } : null;
}

export async function generateMetadata({ params }: PageProps<"/learn/[lang]/[tier]/task">): Promise<Metadata> {
  const r = await resolve(params);
  return r ? { title: `${r.language.name} 실무 과제 · ${r.task.title}` } : {};
}

export default function TaskPage({ params }: PageProps<"/learn/[lang]/[tier]/task">) {
  return (
    <Suspense fallback={<main className="q" aria-busy="true" />}>
      <TaskLesson params={params} />
    </Suspense>
  );
}

async function TaskLesson({ params }: { params: Params }) {
  const r = await resolve(params);
  if (!r) notFound();
  const { lang, n, language, task, questions } = r;
  return (
    <LessonRunner
      key={`${lang}/${n}/task`}
      langId={lang}
      tier={n}
      lesson={TASK}
      lessons={0}
      name={language.name}
      file={language.file}
      title={`실무 과제 ${task.title}`}
      questions={questions}
      after={null}
      task={task}
    />
  );
}
