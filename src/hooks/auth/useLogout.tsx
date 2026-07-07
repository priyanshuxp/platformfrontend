import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useAppDispatch } from "@/redux/hooks";
import { clearAuth } from "@/redux/slice/authSlice";
import { persistor } from "@/redux/store";
import { logoutApi } from "@/lib/apis/auth/auth.api";

export const useLogout = () => {
  const dispatch = useAppDispatch();
  const router = useRouter();

  return useMutation({
    mutationFn: logoutApi,

    onSuccess: async () => {
      dispatch(clearAuth());

      await persistor.purge();

      router.replace("/login");
    },

    onError: (error) => {
      console.error("Logout failed:", error);
    },
  });
};