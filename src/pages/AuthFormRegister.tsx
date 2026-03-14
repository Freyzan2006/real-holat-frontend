import { Input } from "../features/components/ui/input";
import { Button } from "../features/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../features/components/ui/card";
import { Label } from "../features/components/ui/label";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const loginSchema = z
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
    path: ["confirmPassword"], // ошибка будет привязана к полю confirmPassword
  });

type LoginFormValues = z.infer<typeof loginSchema>;

const AuthFormRegister = () => {
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
  });

  const telValue = watch("tel");
  const passwordValue = watch("password");
  const confirmPasswordValue = watch("confirmPassword");

  const onSubmit = async (data: LoginFormValues) => {
    const fullPhone = "+998" + data.tel;
    console.log({ ...data, tel: fullPhone });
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
            {/* Поле телефона */}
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
                <p className="text-sm text-red-500">{errors.tel.message}</p>
              )}
            </div>

            {/* Поле пароля */}
            <div className="grid gap-2">
              <Label htmlFor="password">Пароль</Label>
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
                <p className="text-sm text-red-500">{errors.password.message}</p>
              )}
            </div>

            {/* Поле подтверждения пароля */}
            <div className="grid gap-2">
              <Label htmlFor="confirmPassword">Повторите пароль</Label>
              <Input
                id="confirmPassword"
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