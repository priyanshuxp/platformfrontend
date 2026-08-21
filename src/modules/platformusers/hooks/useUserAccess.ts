import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { assignUserRoleApi, getEffectiveUserPermissionsApi, getUserPermissionOverridesApi, overrideUserPermissionsApi, type UserPermissionOverride } from "@/lib/apis/platformuser/platformuser.api"
import { USERS_QUERY_KEY } from "./usePlatformuser"

export const useAssignUserRole = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ userUuid, roleId }: { userUuid: string; roleId: string }) => assignUserRoleApi(userUuid, roleId),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: [USERS_QUERY_KEY] }),
  })
}

const OVERRIDES_KEY = "user-permission-overrides"
const EFFECTIVE_KEY = "effective-user-permissions"

export const useUserPermissionOverrides = (userUuid?: string) => useQuery({
  queryKey: [OVERRIDES_KEY, userUuid], queryFn: () => getUserPermissionOverridesApi(userUuid!), enabled: Boolean(userUuid), staleTime: 30 * 1000,
})

export const useEffectiveUserPermissions = (userUuid?: string) => useQuery({
  queryKey: [EFFECTIVE_KEY, userUuid], queryFn: () => getEffectiveUserPermissionsApi(userUuid!), enabled: Boolean(userUuid), staleTime: 30 * 1000,
})

export const useOverrideUserPermissions = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ userUuid, permissions }: { userUuid: string; permissions: UserPermissionOverride[] }) => overrideUserPermissionsApi(userUuid, permissions),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: [OVERRIDES_KEY, variables.userUuid] })
      queryClient.invalidateQueries({ queryKey: [EFFECTIVE_KEY, variables.userUuid] })
    },
  })
}
