import type { Metadata } from "next";
import { RequestPage, requestMetadata, requestParams } from "@/components/RequestPage";

export function generateStaticParams() {
  return requestParams("solo");
}

export function generateMetadata({ params }: PageProps<"/learn/[lang]/[tier]/solo">): Promise<Metadata> {
  return requestMetadata(params, "solo");
}

export default function Page({ params }: PageProps<"/learn/[lang]/[tier]/solo">) {
  return <RequestPage params={params} way="solo" />;
}
