import client from "@/lib/apis/api.client"
import type { UsersResponse, TableFilters, User } from "@/modules/platformusers/types/platformuser"

export interface GetUsersParams extends TableFilters {
  companyUuid?: string // now REQUIRED
}

export const getUsersApi = (
  params: GetUsersParams
): Promise<UsersResponse> => {
  const { companyUuid, ...rest } = params

  const queryParams = new URLSearchParams()

  if (rest.page) queryParams.append("page", rest.page.toString())
  if (rest.limit) queryParams.append("limit", rest.limit.toString())
  if (rest.search) queryParams.append("search", rest.search)
  if (rest.sortBy) queryParams.append("sortBy", rest.sortBy)
  if (rest.order) queryParams.append("order", rest.order)

  const url = `/maincompanyuser/users/${companyUuid}${
    queryParams.toString() ? `?${queryParams}` : ""
  }`

  return client.get(url).then((res) => res.data)
}

// export interface CreateUserRequest {
//   name: string
//   email: string
//   password: string
//   role_id?: string
// }

// export interface CreateUserResponse {
//   statusCode: number
//   data: User
//   message: string
//   success: boolean
// }

// export const createUserApi = (data: CreateUserRequest): Promise<CreateUserResponse> => {
//   const companyUuid = getCompanyUuid()
//   return client.post(`/maincompanyuser/users/${companyUuid}`, data).then((res) => res.data)
// }

export interface UpdateUserRequest {
  name?: string
  email?: string
  role_id?: string
}

export interface UpdateUserResponse {
  statusCode: number
  data: User
  message: string
  success: boolean
}

export const updateUserApi = (
  userUuid: string,
  data: UpdateUserRequest
): Promise<UpdateUserResponse> => {
  return client.patch(`/maincompanyuser/users/${userUuid}`, data).then((res) => res.data)
}

export interface DeleteUserResponse {
  statusCode: number
  message: string
  success: boolean
}

export const deleteUserApi = (userUuid: string): Promise<DeleteUserResponse> => {
  return client.delete(`/maincompanyuser/users/${userUuid}`).then((res) => res.data)
}
