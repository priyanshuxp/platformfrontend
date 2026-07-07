//src/types/auth.types.ts
export interface LoginRequest {
  email: string;
  password: string;
}

export interface PlatformUser {
  maincompanyuser_uuid: string;
  name: string;
  email: string;
  maincompany_id: string;
  role_id: string;
}

export interface LoginResponse {
  statusCode: number;
  data: {
    user: PlatformUser;
  };
  message: string;
}
