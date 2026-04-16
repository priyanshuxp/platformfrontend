import { useMutation, useQueryClient } from "@tanstack/react-query"
import { updateUserApi, type UpdateUserRequest } from "@/lib/apis/platformuser/platformuser.api"
import { USERS_QUERY_KEY } from "./usePlatformuser"

interface UpdateUserParams {
  userUuid: string
  data: UpdateUserRequest
}

export const useUpdateUser = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ userUuid, data }: UpdateUserParams) => updateUserApi(userUuid, data),
    onSuccess: () => {
      // Invalidate users list to refetch
      queryClient.invalidateQueries({ queryKey: [USERS_QUERY_KEY] })
    },
  })
}
