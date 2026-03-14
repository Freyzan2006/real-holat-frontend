import { useNavigate } from "react-router-dom";
import { Button } from "@/shared/components/ui/button";

import { TextareaButton } from "./TextareaButton";
import { LanguageSwitcher } from "@/shared/language-switcher/LanguageSwitcher";
import { useTranslation } from "react-i18next";

export function Header() {
  const navigate = useNavigate();
  const { t } = useTranslation();
  return (
    <header className="w-full p-4 bg-background border-b">
      <div className="container mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
        <LanguageSwitcher />
        {/* button ui */}
        <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-2 w-full sm:w-auto">
          <Button
            variant="outline"
            onClick={() => navigate("/auth")}
            className="w-full sm:w-auto"
          >
            {t("login")}
          </Button>
          <Button variant="outline" className="w-full sm:w-auto">
            {t("register")}
          </Button>
          <Button variant="outline" className="w-full sm:w-auto">
            {t("complaint")}
          </Button>
          <Button variant="outline" className="w-full sm:w-auto">
            {t("comment")}
          </Button>
        </div>
      </div>

      <div className="mt-4 container mx-auto">
        {/* comment */}
        <TextareaButton />
      </div>
    </header>
  );
}
