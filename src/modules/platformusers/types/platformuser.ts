export interface User {
  maincompanyuser_uuid: string
  name: string
  email: string
  role_id: string | null
  createdAt: string
  updatedAt: string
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

export interface TableFilters {
  search?: string
  sortBy?: string
  order?: 'asc' | 'desc'
  page?: number
  limit?: number
  name?: string
  email?: string
  role?: "assigned" | "unassigned"
  dateFrom?: string
  dateTo?: string
}

export type ExportFormat = 'csv' | 'excel' | 'pdf'
export type ExportDataSource = 'all' | 'filtered' | 'selected'
