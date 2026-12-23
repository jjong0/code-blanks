import type { MetadataRoute } from "next";
import { langIds, languages, lessonCount } from "@/lib/lessons";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const learn = langIds.flatMap((lang) => [
    `/learn/${lang}`,
    ...languages[lang].tiers.flatMap((t, i) => [
      ...Array.from({ length: lessonCount(t) }, (_, l) => `/learn/${lang}/${i + 1}/${l + 1}`),
      ...(t.task ? [`/learn/${lang}/${i + 1}/task`] : []),
    ]),
  ]);
  return ["/", ...learn, "/privacy"].map((path) => ({ url: SITE_URL + path }));
}
