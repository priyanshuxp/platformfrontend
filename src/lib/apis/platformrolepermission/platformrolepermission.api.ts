import client from "@/lib/apis/api.client"
import type { PlatformPermission } from "@/lib/apis/platformpermission/platformpermission.api"

interface ApiResponse<T> { statusCode: number; data: T; message: string; success: boolean }

export const getRolePermissionsApi = (roleUuid: string): Promise<ApiResponse<PlatformPermission[]>> =>
  client.get(`/platformrolepermission/${roleUuid}`).then((res) => res.data)

export const assignPermissionsToRoleApi = (roleUuid: string, permissionIds: string[]): Promise<ApiResponse<null>> =>
  client.post(`/platformrolepermission/assign/${roleUuid}`, { permissionIds }).then((res) => res.data)
