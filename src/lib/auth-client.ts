"use client";

import { createAuthClient } from "better-auth/react";

// 같은 도메인의 /api/auth 를 쓰므로 baseURL을 따로 줄 필요가 없다
export const authClient = createAuthClient();
