/** 어떤 값이든 다른 창으로 보내고 JSON으로 보여 줄 수 있는 모양으로 바꾼다. 화면 요소나 이벤트, 순환하는 객체는 이름만 남긴다 */
export function safeValue(value: unknown): unknown {
  let left = 2_000; // 아주 크거나 끝없이 이어지는 값에서 멈추지 않는다
  const visit = (v: unknown, depth: number): unknown => {
    if (v === null || v === undefined || typeof v === "string" || typeof v === "number" || typeof v === "boolean") return v;
    if (typeof v === "bigint") return `${v}n`;
    if (typeof v === "function") return "함수";
    if (typeof v === "symbol") return String(v);
    if (depth > 8 || left-- < 0) return "…";
    if (Array.isArray(v)) return v.map((x) => visit(x, depth + 1));
    if (v instanceof Error) return `${v.name}: ${v.message}`;
    if (v instanceof Date) return Number.isNaN(v.getTime()) ? "Invalid Date" : v.toISOString();
    const proto = Object.getPrototypeOf(v);
    if (proto === Object.prototype || proto === null) return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, visit(x, depth + 1)]));
    return Object.prototype.toString.call(v);
  };
  try {
    return visit(value, 0);
  } catch {
    return "읽을 수 없는 값";
  }
}
