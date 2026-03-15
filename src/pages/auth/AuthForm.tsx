import AuthFormLogin from "@/widgets/AuthFormLogin";
import AuthFormRegister from "@/widgets/AuthFormRegister";
import { Container } from "@/shared/components/ui/container";
import {
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
} from "@/shared/components/ui/tabs";

function AuthForm() {
  return (
    <Container className="min-h-screen flex items-center justify-center">
      <Tabs defaultValue="login" className="flex-col">
        <TabsList>
          <TabsTrigger value="login">Вход</TabsTrigger>
          <TabsTrigger value="register">Регистрация</TabsTrigger>
        </TabsList>

        <TabsContent value="login">
          <AuthFormLogin />
        </TabsContent>

        <TabsContent value="register">
          <AuthFormRegister />
        </TabsContent>
      </Tabs>
    </Container>
  );
}

export { AuthForm };
