import AuthFormLogin from "../pages/AuthFormLogin";
import AuthFormRegister from "../pages/AuthFormRegister";
import { Container } from "../features/components/ui/container";
import {
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
} from "../features/components/ui/tabs";

function App() {
  return (
    <Container>
      <Tabs defaultValue="login">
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

export default App;