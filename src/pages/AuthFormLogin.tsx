// import React from "react";
import { Input } from "../features/components/ui/input";
import { Button } from "../features/components/ui/button";

import {
  Card,
  // CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../features/components/ui/card";
import { Label } from "../features/components/ui/label";
import { Container } from "../features/components/ui/container";

const AuthFormLogin = () => {
  return (
    <Container>
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle>Вход в аккаунт</CardTitle>
          <CardDescription>
            Введите электронную почту, чтобы войти в свой аккаунт
          </CardDescription>
          {/* <CardAction>
            <Button variant="link">Зарегестрироваться</Button>
          </CardAction> */}
        </CardHeader>
        <CardContent>
          <form>
            <div className="flex flex-col gap-6">
              <div className="grid gap-2">
                <Label htmlFor="email">Почта</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="email@example.com"
                  required
                />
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
                <Input id="password" type="password" required />
              </div>
            </div>
          </form>
        </CardContent>
        <CardFooter className="flex-col gap-2">
          <Button type="submit" className="w-full">
            Войти
          </Button>
        </CardFooter>
      </Card>
    </Container>
  );
};

export default AuthFormLogin;
