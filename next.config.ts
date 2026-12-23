import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";

/**
 * 보안 헤더. 모든 파일과 요청은 우리 주소에서만 불러온다.
 * 페이지를 미리 만들어 두는(정적) 사이트라 요청마다 바뀌는 nonce를 쓸 수 없어서 인라인 스크립트는 허용한다.
 * 외부 스크립트·이미지·API를 새로 쓰면 여기에도 주소를 넣어야 한다.
 */
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  `connect-src 'self'${isDev ? " ws:" : ""}`,
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join("; ");

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "Content-Security-Policy", value: csp },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
      // 사용자가 쓴 코드를 실행하는 워커. 코드 실행은 되지만 네트워크 요청은 모두 막는다 (위의 CSP를 덮어쓴다)
      {
        source: "/run-worker.js",
        headers: [{ key: "Content-Security-Policy", value: "default-src 'none'; script-src 'unsafe-eval'" }],
      },
      // Python을 실행하는 워커. 우리 주소에 둔 실행기(wasm)를 불러와 돌릴 수 있다
      {
        source: "/py-worker.js",
        headers: [{ key: "Content-Security-Policy", value: "default-src 'none'; script-src 'self' 'wasm-unsafe-eval'; connect-src 'self'" }],
      },
      // 사용자가 쓴 React 화면을 그리는 iframe. 우리 페이지 안에서만 열리고, 밖으로 요청하거나 폼을 보낼 수 없다
      {
        source: "/react-frame.html",
        headers: [
          {
            key: "Content-Security-Policy",
            value: "default-src 'none'; script-src 'unsafe-inline' 'unsafe-eval'; style-src 'unsafe-inline'; img-src data:; form-action 'none'; base-uri 'none'; frame-ancestors 'self'; sandbox allow-scripts allow-forms",
          },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
        ],
      },
      // 주소에 버전이 들어 있어서 바뀌지 않는다. 6MB라 한 번 받으면 다시 받지 않게 한다
      {
        source: "/pyodide/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ];
  },
  cacheComponents: true,
  partialPrefetching: true,
};

export default nextConfig;
