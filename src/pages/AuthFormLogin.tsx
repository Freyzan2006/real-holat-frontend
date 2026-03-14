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

  const onSubmit = async (data: LoginFormValues) => {
    const fullPhone = "+998" + data.tel; // ← собираем полный номер здесь
    console.log({ ...data, tel: fullPhone });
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
                  <p className="text-sm text-red-500">
                    {errors.password.message}
                  </p>
                )}
              </div>
            </div>

            <CardFooter className="flex-col gap-2 px-0 pt-6">
              <Button type="submit" className="w-full" disabled={isSubmitting}>
                {isSubmitting ? "Вход..." : "Войти"}
              </Button>
            </CardFooter>
          </form>
        </CardContent>
      </Card>
  );
};

export default AuthFormLogin;
