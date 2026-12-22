import type { Say as SayLine } from "@/lib/lessons";

/** 실무 과제: 동료가 보낸 메시지 */
export function Say({ who, text }: SayLine) {
  return (
    <figure className="say">
      <figcaption>{who}</figcaption>
      <blockquote>{text}</blockquote>
    </figure>
  );
}
