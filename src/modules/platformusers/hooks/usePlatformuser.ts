import { useQuery, type UseQueryOptions } from "@tanstack/react-query"

import { getUsersApi, type GetUsersParams } from "@/lib/apis/platformuser/platformuser.api"
import type { UsersResponse } from "@/modules/platformusers/types/platformuser"
import { useAppSelector } from "@/redux/hooks"

export const USERS_QUERY_KEY = "users"

export const useUsers = (
  params: GetUsersParams = {},
  options?: Omit<UseQueryOptions<UsersResponse, Error>, "queryKey" | "queryFn">
) => {
  const companyUuid = useAppSelector(
    (state) => state.auth.user?.maincompany_id
  )

  return useQuery({
    queryKey: [USERS_QUERY_KEY, companyUuid, params],
    queryFn: () => {
      if (!companyUuid) {
        throw new Error("Company UUID missing")
      }

      return getUsersApi({ ...params, companyUuid })
    },
    enabled: !!companyUuid && (options?.enabled ?? true),
    staleTime: 30 * 1000,
    placeholderData: (prev) => prev,
    ...options,
  })
}
