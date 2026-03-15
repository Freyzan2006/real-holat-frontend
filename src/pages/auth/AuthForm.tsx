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
    <Container className="min-h-screen flex flex-col items-center justify-center">
      <Tabs defaultValue="login">
        <TabsList>
          <TabsTrigger value="login">(t{"login"})</TabsTrigger>
          <TabsTrigger value="register">(t{"register"})</TabsTrigger>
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
