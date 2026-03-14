import { Route, Routes } from "react-router-dom";
import { HomePage } from "@/pages/homepage/HomePage";
import { NotFound } from "@/pages/notfound/NotFound";
import { Suspense } from "react";
import { Spinner } from "@/shared/components/ui/spinner";
import { AuthForm } from "@/pages/auth/AuthForm";

function App() {
  return (
    <>
      <Suspense fallback={<Spinner />}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/auth" element={<AuthForm />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </>
  );
}

export default App;
