import type { Metadata } from "next";
import { ReviewHub } from "@/components/ReviewHub";

// 사람마다 다른 화면이라 검색에는 내보내지 않는다
export const metadata: Metadata = { title: "복습", robots: { index: false } };

export default function ReviewPage() {
  return <ReviewHub />;
}
