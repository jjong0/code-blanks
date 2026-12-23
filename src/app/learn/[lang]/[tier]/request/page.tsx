import type { Metadata } from "next";
import { RequestPage, requestMetadata, requestParams } from "@/components/RequestPage";

export function generateStaticParams() {
  return requestParams("blocks");
}

export function generateMetadata({ params }: PageProps<"/learn/[lang]/[tier]/request">): Promise<Metadata> {
  return requestMetadata(params, "blocks");
}

export default function Page({ params }: PageProps<"/learn/[lang]/[tier]/request">) {
  return <RequestPage params={params} way="blocks" />;
}
