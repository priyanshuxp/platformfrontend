"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Field,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { registerSchema, type RegisterFormData } from "@/schemas/auth.schema";
import { useRegister } from "@/hooks/auth/useRegister";
import { Loader } from "lucide-react";

export default function RegisterPage() {
  const registerUser = useRegister();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
  });

  return (
    <main className="flex min-h-screen items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardContent className="p-6">
          <form
            onSubmit={handleSubmit((data) => registerUser.mutate(data))}
            className="flex flex-col gap-4"
          >
            <h1 className="text-xl font-bold text-center">Create Account</h1>

            {/* NAME */}
            <Field>
              <FieldLabel>Name</FieldLabel>
              <Input {...register("name")} />
              {errors.name && <p className="text-xs text-destructive">{errors.name.message}</p>}
            </Field>

            {/* PHONE */}
            <Field>
              <FieldLabel>Phone</FieldLabel>
              <Input {...register("phone")} />
              {errors.phone && <p className="text-xs text-destructive">{errors.phone.message}</p>}
            </Field>

            {/* EMAIL */}
            <Field>
              <FieldLabel>Email</FieldLabel>
              <Input type="email" {...register("email")} />
              {errors.email && <p className="text-xs text-destructive">{errors.email.message}</p>}
            </Field>

            {/* PASSWORD */}
            <Field>
              <FieldLabel>Password</FieldLabel>
              <Input type="password" {...register("password")} />
              {errors.password && <p className="text-xs text-destructive">{errors.password.message}</p>}
            </Field>

            {/* COMPANY ID */}
            <Field>
              <FieldLabel>Company ID</FieldLabel>
              <Input {...register("maincompany_id")} />
              {errors.maincompany_id && (
                <p className="text-xs text-destructive">
                  {errors.maincompany_id.message}
                </p>
              )}
            </Field>

            {/* ERROR */}
            {registerUser.isError && (
              <p className="text-xs text-destructive text-center">
                {(registerUser.error as any)?.message ||
                  "Registration failed"}
              </p>
            )}

            {/* SUBMIT */}
            <Button disabled={registerUser.isPending}>
              {registerUser.isPending ? (
                <Loader className="h-4 w-4 animate-spin" />
              ) : (
                "Sign Up"
              )}
            </Button>
          </form>
        </CardContent>
      </Card>
    </main>
  );
}