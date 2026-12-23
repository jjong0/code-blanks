/** 검색 엔진과 공유 링크에 쓰는 사이트 주소. Vercel에서는 운영 도메인을 따라간다. */
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL ?? "code-blanks.vercel.app";
export const SITE_URL = `https://${host}`;
export const SITE_NAME = "빈칸 코딩";
