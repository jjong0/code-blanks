import { useEffect, useRef } from "react";
import { attachFrame } from "@/lib/run-code";

/** 사용자가 만든 React 화면. 격리된 iframe이라 페이지의 정보나 로그인에 손댈 수 없다 */
export function ReactScreen({ ran }: { ran: boolean }) {
  const ref = useRef<HTMLIFrameElement>(null);
  useEffect(() => attachFrame(ref.current!), []);
  return (
    <section className="screen" aria-labelledby="screen-title">
      <p className="request-label" id="screen-title">
        내 화면
      </p>
      <div className="screen-box">
        {!ran && <p className="screen-empty">실행하면 여기에 화면이 나와요. 직접 눌러 볼 수도 있어요.</p>}
        <iframe ref={ref} title="내가 만든 화면" sandbox="allow-scripts allow-forms" tabIndex={ran ? undefined : -1} />
      </div>
    </section>
  );
}
