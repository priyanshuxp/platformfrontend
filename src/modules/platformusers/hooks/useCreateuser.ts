import { useMutation, useQueryClient } from "@tanstack/react-query"
import { createUserApi, type CreateUserRequest } from "@/lib/apis/platformuser/platformuser.api"
import { USERS_QUERY_KEY } from "./usePlatformuser"

export const useCreateUser = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (data: CreateUserRequest) => createUserApi(data),
    onSuccess: () => {
      // Invalidate users list to refetch
      queryClient.invalidateQueries({ queryKey: [USERS_QUERY_KEY] })
    },
  })
}
