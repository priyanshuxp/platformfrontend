import client from "@/lib/apis/api.client"
import type {
  TableFilters,
  UserResponse,
  UsersResponse,
} from "@/modules/platformusers/types/platformuser"

export interface GetUsersParams extends TableFilters {
  companyUuid?: string
}

export const getUsersApi = (params: GetUsersParams): Promise<UsersResponse> => {
  const { companyUuid, ...rest } = params

  const queryParams = new URLSearchParams()

  if (rest.page) queryParams.append("page", rest.page.toString())
  if (rest.limit) queryParams.append("limit", rest.limit.toString())
  if (rest.search) queryParams.append("search", rest.search)
  if (rest.sortBy) queryParams.append("sortBy", rest.sortBy)
  if (rest.order) queryParams.append("order", rest.order)
  if (typeof rest.isActive === "boolean") {
    queryParams.append("isActive", String(rest.isActive))
  }

  const url = `/maincompanyuser/users/${companyUuid}${
    queryParams.toString() ? `?${queryParams}` : ""
  }`

  return client.get(url).then((res) => res.data)
}

export const getUserApi = (userUuid: string): Promise<UserResponse> => {
  return client.get(`/maincompanyuser/user/${userUuid}`).then((res) => res.data)
}

export interface CreateUserRequest {
  name: string
  phone: string
  email: string
  password: string
  maincompany_id: string
}

export interface CreateUserResponse {
  statusCode: number
  data: {
    maincompanyuser_uuid: string
    name: string
    phone: string
    email: string
    maincompany_id: string
    createdAt: string
    updatedAt: string
  }
  message: string
  success: boolean
}

export const createUserApi = (
  data: CreateUserRequest
): Promise<CreateUserResponse> => {
  return client.post("/maincompanyuser/register", data).then((res) => res.data)
}

export interface UpdateUserRequest {
  name: string
  phone: string
  email: string
  password?: string
}

export interface UpdateUserResponse {
  statusCode: number
  data: {
    maincompanyuser_uuid: string
    name: string
    email: string
    phone: string
    isActive: boolean
    role_id: string | null
    updatedAt: string
  }
  message: string
  success: boolean
}

export const updateUserApi = (
  userUuid: string,
  data: UpdateUserRequest
): Promise<UpdateUserResponse> => {
  return client.put(`/maincompanyuser/user/${userUuid}`, data).then((res) => res.data)
}

export interface DeleteUserResponse {
  statusCode: number
  data?: null
  message: string
  success: boolean
}

export const deleteUserApi = (userUuid: string): Promise<DeleteUserResponse> => {
  return client.delete(`/maincompanyuser/user/${userUuid}`).then((res) => res.data)
}

interface ApiResponse<T> { statusCode: number; data: T; message: string; success: boolean }
export interface UserPermissionState { permission: string; allowed: boolean }
export interface UserPermissionOverride { permissionId: string; allowed: boolean }

export const assignUserRoleApi = (userUuid: string, roleId: string) =>
  client.patch<ApiResponse<unknown>>(`/maincompanyuser/assign-role/${userUuid}`, { roleId }).then((res) => res.data)

export const getUserPermissionOverridesApi = (userUuid: string) =>
  client.get<ApiResponse<UserPermissionState[]>>(`/maincompanyuser/user/permissions/${userUuid}`).then((res) => res.data)

export const getEffectiveUserPermissionsApi = (userUuid: string) =>
  client.get<ApiResponse<UserPermissionState[]>>(`/maincompanyuser/user/all-permissions/${userUuid}`).then((res) => res.data)

export const overrideUserPermissionsApi = (userUuid: string, permissions: UserPermissionOverride[]) =>
  client.post<ApiResponse<null>>(`/maincompanyuser/override-permission/${userUuid}`, { permissions }).then((res) => res.data)


// export const getUserRolesApi = (userUuid) => {
//   return client.get(`/maincompanyuser/user/${userUuid}/roles`).then((res) => res.data)
// }
