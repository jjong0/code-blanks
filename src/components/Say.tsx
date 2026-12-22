import type { Say as SayLine } from "@/lib/lessons";

/** 프로필 칸의 색. 같은 사람은 늘 같은 색이 되게 이름으로 고른다 */
const TINTS = ["#3b5bdb", "#0e7c66", "#a8430f", "#7a3fb0", "#a62b5c", "#2f6b8f"];
const tintOf = (who: string) => TINTS[[...who].reduce((n, c) => n + c.charCodeAt(0), 0) % TINTS.length];

/** 실무 과제: 동료가 보낸 메시지. 사내 메신저의 말풍선처럼 보인다 */
export function Say({ who, text }: SayLine) {
  return (
    <figure className="say">
      <span className="say-face" style={{ background: tintOf(who) }} aria-hidden="true">
        {who[0]}
      </span>
      <figcaption>{who}</figcaption>
      <blockquote>{text}</blockquote>
    </figure>
  );
}
