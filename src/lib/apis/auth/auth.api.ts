//src/lib/apis/auth/auth.api.ts
import client from "@/lib/apis/api.client";   
import type { LoginRequest, LoginResponse } from "@/types/auth.types";

export const loginApi = (data: LoginRequest): Promise<LoginResponse> =>
  client.post("/maincompanyuser/login", data) 
    .then((res) => res.data);                  // ← unwrap axios envelope once

export const logoutApi = () =>
  client.post("/maincompanyuser/logout").then((res) => res.data);
