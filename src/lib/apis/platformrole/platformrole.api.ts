import client from "@/lib/apis/api.client"

export interface PlatformRole {
  role_uuid: string
  name: string
  maincompany_id?: string
  createdAt?: string
  updatedAt?: string
}

export interface RolesResponse {
  statusCode: number
  data: {
    data: PlatformRole[]
    pagination: {
      total: number
      page: number
      limit: number
      totalPages: number
    }
  }
  message: string
  success: boolean
}

export interface RoleResponse {
  statusCode: number
  data: PlatformRole
  message: string
  success: boolean
}

export const getRolesApi = (
  companyUuid: string,
  limit = 1000
): Promise<RolesResponse> => {
  return client
    .get(`/platformrole/company/${companyUuid}?limit=${limit}`)
    .then((res) => res.data)
}

export interface CreateRoleRequest {
  name: string
  maincompany_id: string
}

export const createRoleApi = (
  data: CreateRoleRequest
): Promise<RoleResponse> => {
  return client.post("/platformrole", data).then((res) => res.data)
}

export interface UpdateRoleRequest {
  name: string
}

export const updateRoleApi = (
  roleUuid: string,
  data: UpdateRoleRequest
): Promise<RoleResponse> => {
  return client.put(`/platformrole/${roleUuid}`, data).then((res) => res.data)
}

export interface DeleteRoleResponse {
  statusCode: number
  data: null
  message: string
  success: boolean
}

export const deleteRoleApi = (
  roleUuid: string
): Promise<DeleteRoleResponse> => {
  return client.delete(`/platformrole/${roleUuid}`).then((res) => res.data)
}
