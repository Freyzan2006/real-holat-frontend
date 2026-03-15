import { Route, Routes } from "react-router-dom";
import { HomePage } from "@/pages/homepage/HomePage";
import { NotFound } from "@/pages/notfound/NotFound";
import { Suspense, lazy } from "react";
import { Spinner } from "@/shared/components/ui/spinner";
import { AuthForm } from "@/pages/auth/AuthForm";

const SchoolPage = lazy(() =>
  import("@/pages/school/SchoolPage").then((m) => ({ default: m.SchoolPage })),
);

function App() {
  return (
    <Suspense fallback={<Spinner />}>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/schools/:id" element={<SchoolPage />} />
        <Route path="/auth" element={<AuthForm />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  );
}

export default App;
