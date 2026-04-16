//src/lib/apis/auth/auth.api.ts
import client from "@/lib/apis/api.client";   
import type { LoginRequest, LoginResponse } from "@/types/auth.types";
import type { RegisterRequest, RegisterResponse } from "@/types/auth.types";

export const loginApi = (data: LoginRequest): Promise<LoginResponse> =>
  client.post("/maincompanyuser/login", data)   // ← baseURL already has /api
    .then((res) => res.data);                  // ← unwrap axios envelope once


export const registerApi = (data: RegisterRequest): Promise<RegisterResponse> =>
  client.post("/maincompanyuser/register", data)
    .then((res) => res.data);