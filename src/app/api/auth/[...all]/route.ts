import { toNextJsHandler } from "better-auth/next-js";
import { auth } from "@/lib/auth";

// 로그인·회원가입·로그아웃 등 /api/auth/* 요청을 Better Auth가 처리한다
export const { GET, POST } = toNextJsHandler(auth);
