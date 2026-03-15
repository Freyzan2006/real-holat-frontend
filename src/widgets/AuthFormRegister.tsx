  import { Input } from "@/shared/components/ui/input";
import { Button } from "@/shared/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/shared/components/ui/card";
import { Label } from "@/shared/components/ui/label";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useAuth } from "@/app/providers/AuthProvider";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { AxiosError } from "axios";
import type { ApiResponse } from "@/shared/types/api";

const registerSchema = z
  .object({
    tel: z
      .string()
      .min(1, "Введите номер телефона")
      .regex(/^\d{9}$/, "Введите 9 цифр номера"),
    password: z
      .string()
      .min(1, "Введите пароль")
      .min(12, "Пароль должен содержать минимум 12 символов")
      .max(72, "Пароль не должен превышать 72 символа"),
    confirmPassword: z.string().min(1, "Повторите пароль"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Пароли не совпадают",
    path: ["confirmPassword"],
  });

type RegisterFormValues = z.infer<typeof registerSchema>;

const AuthFormRegister = () => {
  const { register: registerUser } = useAuth();
  const navigate = useNavigate();
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: { tel: "", password: "", confirmPassword: "" },
  });

  const telValue = watch("tel");
  const passwordValue = watch("password");
  const confirmPasswordValue = watch("confirmPassword");

  const onSubmit = async (data: RegisterFormValues) => {
    setServerError(null);
    try {
      await registerUser({ phone: "+998" + data.tel, password: data.password });
      navigate("/");
    } catch (err) {
      if (err instanceof AxiosError) {
        const msg =
          (err.response?.data as ApiResponse<unknown>)?.errors?.message ??
          "Ошибка регистрации";
        setServerError(msg);
      } else {
        setServerError("Произошла неизвестная ошибка");
      }
    }
  };

  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Регистрация</CardTitle>
        <CardDescription>
          Введите номер телефона и пароль чтобы зарегистрироваться
        </CardDescription>
      </CardHeader>

      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="flex flex-col gap-6">
            {serverError && (
              <p className="text-sm text-red-500 text-center">{serverError}</p>
            )}

            <div className="grid gap-2">
              <Label htmlFor="reg-tel">Номер телефона</Label>
              <Input
                id="reg-tel"
                type="tel"
                inputMode="numeric"
                placeholder="991234567"
                prefix="+998"
                {...register("tel")}
                value={telValue}
                onClear={() => setValue("tel", "")}
                onChange={(e) => {
                  const digits = e.target.value
                    .replace(/\D/g, "")
                    .slice(0, 9);
                  setValue("tel", digits, { shouldValidate: true });
                }}
              />
              {errors.tel && (
                <p className="text-sm text-red-500">{errors.tel.message}</p>
              )}
            </div>

            <div className="grid gap-2">
              <Label htmlFor="reg-password">Пароль</Label>
              <Input
                id="reg-password"
                variant="password"
                maxLength={72}
                placeholder="Пароль"
                {...register("password")}
                value={passwordValue}
                onClear={() => setValue("password", "")}
              />
              {errors.password && (
                <p className="text-sm text-red-500">
                  {errors.password.message}
                </p>
              )}
            </div>

            <div className="grid gap-2">
              <Label htmlFor="reg-confirmPassword">Повторите пароль</Label>
              <Input
                id="reg-confirmPassword"
                variant="password"
                maxLength={72}
                placeholder="Повторите пароль"
                {...register("confirmPassword")}
                value={confirmPasswordValue}
                onClear={() => setValue("confirmPassword", "")}
              />
              {errors.confirmPassword && (
                <p className="text-sm text-red-500">
                  {errors.confirmPassword.message}
                </p>
              )}
            </div>
          </div>

          <CardFooter className="flex-col gap-2 px-0 pt-6">
            <Button type="submit" className="w-full" disabled={isSubmitting}>
              {isSubmitting ? "Регистрация..." : "Зарегистрироваться"}
            </Button>
          </CardFooter>
        </form>
      </CardContent>
    </Card>
  );
};

export default AuthFormRegister;
