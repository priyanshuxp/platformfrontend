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
  token: string;
}

export interface LoginResponse {
  statusCode: number;
  data: {
    user: PlatformUser;
  };
  message: string;
}

export interface RegisterRequest {
  name: string;
  phone: string;
  email: string;
  password: string;
  maincompany_id: string;
}

export interface RegisterResponse {
  statusCode: number;
  data: {
    maincompanyuser_uuid: string;
    name: string;
    phone: string;
    email: string;
    maincompany_id: string;
    createdAt: string;
  };
  message: string;
}