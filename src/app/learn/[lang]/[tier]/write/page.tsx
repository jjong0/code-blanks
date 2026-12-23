import type { Metadata } from "next";
import { RequestPage, requestMetadata, requestParams } from "@/components/RequestPage";

export function generateStaticParams() {
  return requestParams("write");
}

export function generateMetadata({ params }: PageProps<"/learn/[lang]/[tier]/write">): Promise<Metadata> {
  return requestMetadata(params, "write");
}

export default function Page({ params }: PageProps<"/learn/[lang]/[tier]/write">) {
  return <RequestPage params={params} way="write" />;
}
