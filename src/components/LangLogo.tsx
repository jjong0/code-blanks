import Image from "next/image";

/** 언어의 공식 로고. 이름이 늘 옆에 있어서 화면 읽기에서는 건너뛴다 */
export function LangLogo({ id, size }: { id: string; size: number }) {
  return (
    <span className="lang-logo" style={{ "--s": `${size}px` } as React.CSSProperties}>
      <Image src={`/logos/${id}.svg`} alt="" width={size} height={size} unoptimized />
    </span>
  );
}
