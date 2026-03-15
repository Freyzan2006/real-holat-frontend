import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@/app/styles/index.css";
import App from "../App";
import { BrowserRouter as Router } from "react-router-dom";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "@/shared/api/queryClient";
import { AuthProvider } from "@/app/providers/AuthProvider";
import { Toaster } from "sonner";

import "@/shared/config/i18n";
import { ThemeProvider } from "@/features/theme/ThemeProvider";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Router>
      <QueryClientProvider client={queryClient}>
        <AuthProvider>
          <ThemeProvider>
            <App />
            <Toaster position="top-right" richColors closeButton />
          </ThemeProvider>
        </AuthProvider>
      </QueryClientProvider>
    </Router>
  </StrictMode>,
);
