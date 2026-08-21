import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"

import {
  createRoleApi,
  deleteRoleApi,
  getRolesApi,
  type CreateRoleRequest,
  type UpdateRoleRequest,
  updateRoleApi,
} from "@/lib/apis/platformrole/platformrole.api"
import { assignPermissionsToRoleApi, getRolePermissionsApi } from "@/lib/apis/platformrolepermission/platformrolepermission.api"

export const PLATFORM_ROLES_QUERY_KEY = "platform-roles"
export const ROLE_PERMISSIONS_QUERY_KEY = "role-permissions"

export const useRolePermissions = (roleUuid?: string) =>
  useQuery({
    queryKey: [ROLE_PERMISSIONS_QUERY_KEY, roleUuid],
    queryFn: () => getRolePermissionsApi(roleUuid!),
    enabled: Boolean(roleUuid),
    staleTime: 30 * 1000,
  })

export const useAssignRolePermissions = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ roleUuid, permissionIds }: { roleUuid: string; permissionIds: string[] }) => assignPermissionsToRoleApi(roleUuid, permissionIds),
    onSuccess: (_, variables) => queryClient.invalidateQueries({ queryKey: [ROLE_PERMISSIONS_QUERY_KEY, variables.roleUuid] }),
  })
}

export const usePlatformRoles = (companyUuid?: string) =>
  useQuery({
    queryKey: [PLATFORM_ROLES_QUERY_KEY, companyUuid],
    queryFn: () => {
      if (!companyUuid) {
        throw new Error("Company UUID missing")
      }

      return getRolesApi(companyUuid)
    },
    enabled: !!companyUuid,
    staleTime: 30 * 1000,
  })

export const useCreateRole = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (data: CreateRoleRequest) => createRoleApi(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [PLATFORM_ROLES_QUERY_KEY] })
    },
  })
}

export const useUpdateRole = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({
      roleUuid,
      data,
    }: {
      roleUuid: string
      data: UpdateRoleRequest
    }) => updateRoleApi(roleUuid, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [PLATFORM_ROLES_QUERY_KEY] })
    },
  })
}

export const useDeleteRole = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (roleUuid: string) => deleteRoleApi(roleUuid),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [PLATFORM_ROLES_QUERY_KEY] })
    },
  })
}
