import client from "@/lib/apis/api.client";   // ← was a named import before, now default
import type { LoginRequest, LoginResponse } from "@/types/auth.types";

export const loginApi = (data: LoginRequest): Promise<LoginResponse> =>
  client.post("/maincompanyuser/login", data)   // ← baseURL already has /api
    .then((res) => res.data);                  // ← unwrap axios envelope once