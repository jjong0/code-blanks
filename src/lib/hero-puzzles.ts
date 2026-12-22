/** 넣을 블록, 쌓이는 개수(오류가 나면 0), 결과가 뜻밖일 때의 설명 */
export type HeroBlock = [text: string, count: number, note?: string];
export type HeroPuzzle = { code: string; blocks: HeroBlock[] };

const NUMBERS: HeroBlock[] = [
  ["3", 3],
  ["7", 7],
  ['"많이"', 0, "컴퓨터는 ‘많이’가 몇 개인지 몰라요. 숫자를 넣어 보세요."],
];

/**
 * 첫 화면에서 무작위로 하나씩 보이는 코드. ___ 자리가 빈칸이다.
 * stack()은 블록 하나, stack(n)은 n개를 쌓는다. 화면이 들썩이지 않게 3줄을 넘기지 않는다.
 */
export const heroPuzzles: Record<string, HeroPuzzle[]> = {
  react: [
    { code: "function Tower() {\n  return <Blocks count={___} />;\n}", blocks: NUMBERS },
    {
      code: "const tall = ___;\n\n<Blocks count={tall ? 7 : 2} />",
      blocks: [
        ["true", 7],
        ["false", 2],
        ['"false"', 7, "따옴표를 붙이면 글자예요. 빈 글자가 아니면 참이라서 7개가 쌓였어요."],
      ],
    },
    {
      code: "const [count, setCount] =\n  useState(___);\n<Blocks count={count} />",
      blocks: [
        ["0", 0, "0개로 시작해서 아직 아무것도 없어요. 다른 숫자를 넣어 보세요."],
        ["2", 2],
        ["6", 6],
      ],
    },
    {
      code: "{[1, 2, 3, 4].map((n) => (\n  ___\n))}",
      blocks: [
        ["<Block key={n} />", 4],
        ["null", 0, "null은 화면에 아무것도 그리지 않아요."],
      ],
    },
  ],
  next: [
    { code: "export default function Page() {\n  return <Blocks count={___} />;\n}", blocks: NUMBERS },
    {
      code: "// 주소: /tower?count=5\nconst q = ___ searchParams;\n<Blocks count={Number(q.count)} />",
      blocks: [
        ["await", 5],
        ["new", 0, "searchParams는 바로 나오지 않아서 기다려야 해요. 기다리는 말을 찾아보세요."],
        ["return", 0, "return은 값을 돌려주고 끝내요. 여기서는 값을 기다려야 해요."],
      ],
    },
    {
      code: "// app/[count]/page.tsx\n// 주소: /___\n<Blocks count={Number(count)} />",
      blocks: [
        ["4", 4],
        ["8", 8],
        ["tower", 0, "tower는 숫자로 바꿀 수 없어서 아무것도 쌓이지 않아요."],
      ],
    },
  ],
  javascript: [
    { code: "for (let i = 0; i < ___; i++) {\n  stack();\n}", blocks: NUMBERS },
    {
      code: "const blocks = [2, 5, 1];\n\nstack(blocks___);",
      blocks: [
        [".length", 3],
        ["[1]", 5, "순서는 0부터 세요. [1]은 두 번째 값인 5예요."],
        [".at(-1)", 1, "-1은 맨 끝을 뜻해요. 마지막 값인 1개가 쌓였어요."],
      ],
    },
    {
      code: "const n = 2 ___ 3;\n\nstack(n);",
      blocks: [
        ["+", 5],
        ["*", 6],
        ["**", 8, "**는 거듭제곱이에요. 2를 세 번 곱해서 8개예요."],
      ],
    },
    {
      code: "[1, 2, 3, 4, 5, 6]\n  .filter((n) => ___)\n  .forEach(() => stack());",
      blocks: [
        ["n > 4", 2, "4보다 큰 수는 5와 6이라서 2개가 남았어요."],
        ["n < 4", 3, "4보다 작은 수는 1, 2, 3이라서 3개가 남았어요."],
        ["n !== 4", 5, "4만 빠지고 5개가 남았어요."],
      ],
    },
  ],
  typescript: [
    { code: "const count: number = ___;\n\nstack(count);", blocks: NUMBERS },
    {
      code: "const count: ___ = 5;\n\nstack(count);",
      blocks: [
        ["number", 5],
        ["string", 0, "string은 글자예요. 5는 숫자라서 실행하기 전에 오류를 알려 줘요."],
        ["boolean", 0, "boolean에는 true와 false만 넣을 수 있어요."],
      ],
    },
    {
      code: "const box = { low: 2, high: 7 };\n\nstack(box.___);",
      blocks: [
        ["low", 2],
        ["high", 7],
        ["big", 0, "box에는 big이 없어요. TypeScript가 실행하기 전에 알려 줘요."],
      ],
    },
    {
      code: "const blocks: number[] = [4, 2];\n\nstack(blocks___);",
      blocks: [
        [".length", 2],
        ["[0]", 4, "순서는 0부터 세요. [0]은 첫 번째 값인 4예요."],
        [".size", 0, "배열의 개수는 size가 아니라 length로 세요."],
      ],
    },
  ],
  java: [
    { code: "for (int i = 0; i < ___; i++) {\n  stack();\n}", blocks: NUMBERS },
    {
      code: "int n = 5 ___ 2;\n\nstack(n);",
      blocks: [
        ["+", 7],
        ["-", 3],
        ["/", 2, "정수끼리 나누면 소수점 아래는 버려요. 그래서 2개예요."],
      ],
    },
    {
      code: "int[] blocks = {2, 5, 1};\n\nstack(blocks___);",
      blocks: [
        [".length", 3],
        ["[1]", 5, "순서는 0부터 세요. [1]은 두 번째 값인 5예요."],
        [".length()", 0, "배열의 length에는 괄호를 붙이지 않아요."],
      ],
    },
    {
      code: "for (int i = 8; i > 0; i -= ___) {\n  stack();\n}",
      blocks: [
        ["1", 8],
        ["2", 4],
        ["4", 2, "8에서 4씩 줄어들어서 두 번만 반복했어요."],
      ],
    },
  ],
  python: [
    { code: "for i in range(___):\n    stack()\n", blocks: NUMBERS },
    {
      code: "blocks = [2, 1, 3]\n\nstack(___(blocks))",
      blocks: [
        ["len", 3, "len은 개수를 세요. 값이 3개 들어 있어요."],
        ["sum", 6, "sum은 모두 더해요. 2 + 1 + 3은 6이에요."],
        ["min", 1, "min은 가장 작은 값을 골라요."],
      ],
    },
    {
      code: "n = 2 ___ 3\n\nstack(n)",
      blocks: [
        ["+", 5],
        ["*", 6],
        ["**", 8, "**는 거듭제곱이에요. 2를 세 번 곱해서 8개예요."],
      ],
    },
    {
      code: "for i in range(0, 8, ___):\n    stack()\n",
      blocks: [
        ["1", 8],
        ["2", 4],
        ["4", 2, "0에서 4씩 건너뛰어서 두 번만 반복했어요."],
      ],
    },
  ],
};
