import { useMutation, useQueryClient } from "@tanstack/react-query"
import { deleteUserApi } from "@/lib/apis/platformuser/platformuser.api"
import { USERS_QUERY_KEY } from "./usePlatformuser"

export const useDeleteUser = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (userUuid: string) => deleteUserApi(userUuid),
    onSuccess: () => {
      // Invalidate users list to refetch
      queryClient.invalidateQueries({ queryKey: [USERS_QUERY_KEY] })
    },
  })
}
