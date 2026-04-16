// src/hooks/auth/useRegister.tsx
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { registerApi } from "@/lib/apis/auth/auth.api";

export const useRegister = () => {
  const router = useRouter();

  return useMutation({
    mutationFn: registerApi,

    onSuccess: () => {
      // No token returned → just redirect to login
      router.push("/login");
    },
  });
};