import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { LanguageSwitcher } from "@/shared/language-switcher/LanguageSwitcher";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/shared/components/ui/sheet";
import { CircleUserRound, CircleHelp, Bookmark, Menu } from "lucide-react";
import { UserInfo } from "./UserInfo";
import ThemeToggle from "./ThemeToggle";
import { useTranslation } from "react-i18next";
import { cn } from "@/shared/lib/utils";


const NavBar = () => {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const { t } = useTranslation();

  const handleNavigate = (path: string) => {
    setOpen(false);
    navigate(path);
  };

  const NAV_LINKS = [
  {
    path: "/auth",
    label: t('nav.auth'),
    icon: CircleUserRound,
  },
  {
    path: "/faq",
    label: t('nav.faq'),
    icon: CircleHelp,
  },
  {
    path: "/link-3",
    label: t('nav.link3'),
    icon: Bookmark,
  },
];

  return (
    <nav className="flex h-12 sm:h-14 items-center justify-between">
      {/* <Link to="/" aria-label="На главную">
        <Logo />
      </Link> */}
      <UserInfo />

      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger
          aria-label="Открыть меню"
          className={cn(
            "inline-flex items-center justify-center rounded-md w-8 h-8 sm:w-9 sm:h-9",
            "text-muted-foreground",
            "hover:bg-primary/10 hover:text-primary",
            "active:bg-primary/20",
            "transition-colors duration-200",
          )}
        >
          <Menu className="h-4 w-4 sm:h-5 sm:w-5" />
        </SheetTrigger>

        <SheetContent
          side="left"
          className="w-[80vw] max-w-xs flex flex-col px-0 py-0"
        >
          {/* Шапка drawer */}
          {/* <div className="flex items-center h-12 sm:h-14 px-4 border-b border-border/50">
            <Link to="/" onClick={() => setOpen(false)} aria-label="На главную">
              <Logo />
            </Link>
          </div> */}

          {/* Ссылки */}
          <nav className="flex flex-col gap-1 p-3 flex-1 justify-center">
            {NAV_LINKS.map(({ path, label, icon: Icon }) => (
              <button
                key={path}
                onClick={() => handleNavigate(path)}
                className={cn(
                  "flex items-center gap-3 w-full px-3 py-3 sm:py-2.5 rounded-xl text-sm font-medium",
                  "text-muted-foreground",

                  // основной hover-эффект — лёгкий зелёный фон + текст primary
                  "hover:bg-primary/15 hover:text-primary hover:shadow-sm",

                  // усиление при активном/выбранном состоянии (опционально)
                  "[&.active]:bg-primary/15 [&.active]:text-primary [&.active]:font-semibold",

                  "transition-colors duration-200",
                )}
              >
                <Icon className="h-5 w-5 shrink-0" />
                {label}
              </button>
            ))}
            <div className="flex flex-col items-center gap-5 p-4 border-t border-border/50">
              <ThemeToggle />
              <LanguageSwitcher />
            </div>
          </nav>
        </SheetContent>
      </Sheet>
    </nav>
  );
};

export { NavBar };
