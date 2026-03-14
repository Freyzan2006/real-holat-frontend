
import { LanguageSwitcher } from "@/shared/language-switcher/LanguageSwitcher";
import { useTranslation } from "react-i18next";

export function Header() {
  const { t } = useTranslation();
  return (
    <header className="w-full p-4 bg-background border-b">
        <LanguageSwitcher />

    </header>
  );
}
