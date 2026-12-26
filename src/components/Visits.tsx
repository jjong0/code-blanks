"use client";

import { Analytics, type BeforeSendEvent } from "@vercel/analytics/next";

const SKIP = "code-blanks:skip-visits";

/** 관리자가 쓰는 브라우저는 방문 수에 넣지 않는다. 내 계정에서 관리자로 확인되면 부른다 */
export function skipVisits() {
  try {
    localStorage.setItem(SKIP, "1");
  } catch {
    /* 저장이 막힌 브라우저면 그냥 센다 */
  }
}

/** 보내기 전에 주소에서 ?와 # 뒤를 지운다. 받은 신고 화면은 세지 않는다 */
function beforeSend(event: BeforeSendEvent) {
  try {
    if (localStorage.getItem(SKIP)) return null;
  } catch {}
  const url = event.url.split(/[?#]/)[0];
  return url.endsWith("/reports") ? null : { ...event, url };
}

/** 방문 수 세기 (Vercel Web Analytics). 쿠키를 쓰지 않는다. 실제 사이트에서만 켠다 */
export function Visits() {
  return <Analytics beforeSend={beforeSend} />;
}
