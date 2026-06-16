import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"

import {
  createPermissionApi,
  getPermissionsApi,
  type CreatePermissionRequest,
} from "@/lib/apis/platformpermission/platformpermission.api"

export const PLATFORM_PERMISSIONS_QUERY_KEY = "platform-permissions"

export const usePlatformPermissions = () =>
  useQuery({
    queryKey: [PLATFORM_PERMISSIONS_QUERY_KEY],
    queryFn: getPermissionsApi,
    staleTime: 60 * 1000,
  })

export const useCreatePermission = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (data: CreatePermissionRequest) => createPermissionApi(data),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [PLATFORM_PERMISSIONS_QUERY_KEY],
      })
    },
  })
}
