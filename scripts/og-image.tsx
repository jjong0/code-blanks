import { readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

const size = { width: 1200, height: 630 };
const INK = "#16171a";
const MARK = "#ffd84d";

/** 카카오톡 등에 링크를 공유할 때 보이는 이미지. 바꾸려면 고친 뒤 `npx tsx scripts/og-image.tsx`. */
async function image() {
  const font = (name: string) => readFile(join(process.cwd(), "node_modules/pretendard/dist/public/static", name));
  const [regular, bold] = await Promise.all([font("Pretendard-Regular.otf"), font("Pretendard-Bold.otf")]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: MARK,
          color: INK,
          fontFamily: "Pretendard",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", fontSize: 40, fontWeight: 700 }}>
          <div style={{ display: "flex", background: INK, color: MARK, borderRadius: 10, padding: "4px 14px", marginRight: 10 }}>빈칸</div>
          코딩
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 104, fontWeight: 700, lineHeight: 1.25, letterSpacing: -3 }}>
          <div style={{ display: "flex", alignItems: "center" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", width: 250, height: 128, border: `5px dashed ${INK}`, borderRadius: 18, marginRight: 14 }}>빈칸</div>
            을 채우며
          </div>
          <div style={{ display: "flex" }}>코드를 배워요</div>
        </div>
        <div style={{ display: "flex", fontSize: 34 }}>React, Next.js, JavaScript, TypeScript, Java, Python</div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Pretendard", data: regular, weight: 400, style: "normal" },
        { name: "Pretendard", data: bold, weight: 700, style: "normal" },
      ],
    },
  );
}

async function main() {
  const png = Buffer.from(await (await image()).arrayBuffer());
  await writeFile("src/app/opengraph-image.png", png);
  console.log(`공유 이미지 ${Math.round(png.length / 1024)}KB`);
}

main();
