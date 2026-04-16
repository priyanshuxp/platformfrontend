import { useQuery } from "@tanstack/react-query"
import { getUsersApi, type GetUsersParams } from "@/lib/apis/platformuser/platformuser.api"
import { useAppSelector } from "@/redux/hooks"

export const USERS_QUERY_KEY = "users"

export const useUsers = (params: GetUsersParams = {}) => {
  const companyUuid = useAppSelector(
    (state) => state.auth.user?.maincompany_id
  )

  return useQuery({
    queryKey: [USERS_QUERY_KEY, companyUuid, params],
    queryFn: () => {
      if (!companyUuid) throw new Error("Company UUID missing")
      return getUsersApi({ ...params, companyUuid })
    },
    enabled: !!companyUuid, // ⬅️ prevents early API call
    staleTime: 30 * 1000,
    placeholderData: (prev) => prev,
  })
}