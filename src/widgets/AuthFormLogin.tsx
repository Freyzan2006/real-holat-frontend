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

type LoginFormValues = z.infer<typeof loginSchema>;

const loginSchema = z.object({
  tel: z
    .string()
    .min(1, "Введите номер телефона")
    .regex(/^\d{9}$/, "Введите 9 цифр номера"),
  password: z
    .string()
    .min(1, "Введите пароль")
    .min(12, "Пароль должен содержать минимум 12 символов")
    .max(72, "Пароль не должен превышать 72 символа"),
});

const AuthFormLogin = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { tel: "", password: "" },
  });

  const telValue = watch("tel");
  const passwordValue = watch("password");

  const onSubmit = async (data: LoginFormValues) => {
    setServerError(null);
    try {
      await login({ phone: "+998" + data.tel, password: data.password });
      navigate("/");
    } catch (err) {
      if (err instanceof AxiosError) {
        const msg =
          (err.response?.data as ApiResponse<unknown>)?.errors?.message ??
          "Ошибка входа";
        setServerError(msg);
      } else {
        setServerError("Произошла неизвестная ошибка");
      }
    }
  };

  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Вход в аккаунт</CardTitle>
        <CardDescription>
          Введите номер телефона, чтобы войти в свой аккаунт
        </CardDescription>
      </CardHeader>

      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="flex flex-col gap-6">
            {serverError && (
              <p className="text-sm text-red-500 text-center">{serverError}</p>
            )}

            <div className="grid gap-2">
              <Label htmlFor="tel">Номер телефона</Label>
              <Input
                id="tel"
                type="tel"
                inputMode="numeric"
                placeholder="991234567"
                prefix="+998"
                {...register("tel")}
                value={telValue}
                onClear={() => setValue("tel", "")}
                onChange={(e) => {
                  const digits = e.target.value.replace(/\D/g, "").slice(0, 9);
                  setValue("tel", digits, { shouldValidate: true });
                }}
              />
              {errors.tel && (
                <p className="text-sm text-destructive">{errors.tel.message}</p>
              )}
            </div>

            <div className="grid gap-2">
              <div className="flex items-center">
                <Label htmlFor="password">Пароль</Label>
                <a
                  href="#"
                  className="ml-auto inline-block text-sm underline-offset-4 hover:underline"
                >
                  Забыл пароль?
                </a>
              </div>
              <Input
                id="password"
                variant="password"
                maxLength={72}
                placeholder="Пароль"
                {...register("password")}
                value={passwordValue}
                onClear={() => setValue("password", "")}
              />
              {errors.password && (
                <p className="text-sm text-destructive">
                  {errors.password.message}
                </p>
              )}
            </div>
          </div>

          <CardFooter className="flex-col gap-2 px-0 pt-6">
            <Button type="submit" className="w-full bg-primary text-primary-foreground hover:bg-primary/90" disabled={isSubmitting}>
              {isSubmitting ? "Вход..." : "Войти"}
            </Button>
          </CardFooter>
        </form>
      </CardContent>
    </Card>
  );
};

export default AuthFormLogin;
