export interface UserRole {
  role_uuid: string
  name: string
}

export interface User {
  maincompanyuser_uuid: string
  name: string
  email: string
  phone: string
  isActive: boolean
  role_id: string | null
  role: UserRole | null
  createdAt: string
  updatedAt: string
  maincompany_id?: string
}

export interface PaginationInfo {
  total: number
  page: number
  limit: number
  totalPages: number
}

export interface UsersResponse {
  statusCode: number
  data: {
    data: User[]
    pagination: PaginationInfo
  }
  message: string
  success: boolean
}

export interface UserResponse {
  statusCode: number
  data: User
  message: string
  success: boolean
}

export interface TableFilters {
  search?: string
  sortBy?: string
  order?: "asc" | "desc"
  page?: number
  limit?: number
  name?: string
  email?: string
  role?: "assigned" | "unassigned"
  isActive?: boolean
  dateFrom?: string
  dateTo?: string
}

export type ExportFormat = "csv" | "excel" | "pdf"
export type ExportDataSource = "all" | "filtered" | "selected"
