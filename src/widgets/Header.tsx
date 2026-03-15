import { LanguageSwitcher } from "@/shared/language-switcher/LanguageSwitcher";
import { UserInfo } from "@/widgets/UserInfo";

export function Header() {
  return (
    <header className="w-full p-4 bg-background border-b">
      <div className="container mx-auto flex items-center justify-between">
        <LanguageSwitcher />
        <UserInfo />
      </div>
    </header>
  );
}
