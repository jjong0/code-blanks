import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getLanguage, langIds, languages, requestAt, requestStages, type RequestWay } from "@/lib/lessons";
import { RequestRunner } from "./RequestRunner";

/** 클라이언트 요청 페이지 세 개(/request 블록 채우기, /write 같은 요청을 직접 쓰기, /solo 직접 쓰기 전용)가 같이 쓰는 부분 */
type Params = Promise<{ lang: string; tier: string }>;

export const requestParams = (way: RequestWay) =>
  langIds.flatMap((lang) =>
    languages[lang].tiers.flatMap((_, i) => (requestAt(lang, i + 1, way) ? [{ lang, tier: String(i + 1) }] : [])),
  );

async function resolve(params: Params, way: RequestWay) {
  const { lang, tier } = await params;
  const language = getLanguage(lang);
  const request = requestAt(lang, Number(tier), way);
  return language && request ? { lang, n: Number(tier), language, request } : null;
}

export async function requestMetadata(params: Params, way: RequestWay): Promise<Metadata> {
  const r = await resolve(params, way);
  if (!r) return {};
  const how = way === "blocks" ? "블록 채우기" : "직접 쓰기";
  return {
    title: `${r.language.name} 클라이언트 요청 ${how} · ${r.request.title}`,
    description:
      way === "blocks"
        ? `클라이언트의 요구를 읽고 ${r.language.name} 코드의 빈칸을 블록으로 채워 완성하는 문제예요. 주제: ${r.request.title}.`
        : `클라이언트의 요구를 읽고 ${r.language.name} 코드를 처음부터 써서 실행해 보는 문제예요. 주제: ${r.request.title}.`,
    alternates: { canonical: `/learn/${r.lang}/${r.n}/${way === "blocks" ? "request" : way}` },
  };
}

export function RequestPage({ params, way }: { params: Params; way: RequestWay }) {
  return (
    <Suspense fallback={<main className="q" aria-busy="true" />}>
      <RequestLesson params={params} way={way} />
    </Suspense>
  );
}

async function RequestLesson({ params, way }: { params: Params; way: RequestWay }) {
  const r = await resolve(params, way);
  if (!r) notFound();
  const request = { ...r.request, stages: requestStages(r.request, way) };
  // 블록으로 푼 요청을 직접 쓰는 단계가 있으면 끝난 화면에서 알려 준다
  const later = way === "blocks" && !!requestAt(r.lang, r.n + 1, "write");
  return <RequestRunner key={`${r.lang}/${r.n}/${way}`} langId={r.lang} tier={r.n} file={r.request.file ?? r.language.file} request={request} way={way} later={later} />;
}
