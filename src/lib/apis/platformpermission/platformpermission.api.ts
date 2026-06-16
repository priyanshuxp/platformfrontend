import client from "@/lib/apis/api.client"

export interface PlatformPermission {
  permission_uuid: string
  name: string
  createdAt?: string
}

export interface PermissionsResponse {
  statusCode: number
  data: PlatformPermission[]
  message: string
  success: boolean
}

export interface PermissionResponse {
  statusCode: number
  data: PlatformPermission
  message: string
  success: boolean
}

export const getPermissionsApi = (): Promise<PermissionsResponse> => {
  return client.get("/platformpermission").then((res) => res.data)
}

export interface CreatePermissionRequest {
  name: string
}

export const createPermissionApi = (
  data: CreatePermissionRequest
): Promise<PermissionResponse> => {
  return client.post("/platformpermission", data).then((res) => res.data)
}
