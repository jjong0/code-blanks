import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

// 로그인·내 계정은 여기서 막지 않고 페이지의 noindex로 뺀다 (막으면 noindex를 읽지 못한다)
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
