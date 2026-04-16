//src/hooks/auth/useLogin.tsx

import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { loginApi } from "@/lib/apis/auth/auth.api";
import { useAppDispatch } from "@/redux/hooks";
import { setAuth } from "@/redux/slice/authSlice";

export const useLogin = () => {
  const dispatch = useAppDispatch();
  const router   = useRouter();

  return useMutation({
    mutationFn: loginApi,

    onSuccess: ({ data }) => {
      const user = data.user;

      // 1. Persist token
      localStorage.setItem("token", user.token);

      // 2. Update Redux
      dispatch(setAuth(user));

      // 3. Redirect to dashboard (adjust route as needed)
      router.push("/dashboard");
    },
  });
};