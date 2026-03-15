import { useAuth } from '@/app/providers/AuthProvider';
import { Button } from '@/shared/components/ui/button';
import { Spinner } from '@/shared/components/ui/spinner';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { cn } from "@/shared/lib/utils";

export function UserInfo() {
  const { user, isAuthenticated, isLoading, logout } = useAuth();
  const navigate = useNavigate();
  const { t } = useTranslation()

  if (isLoading) {
    return <Spinner className="h-5 w-5" />;
  }

  if (!isAuthenticated || !user) {
    return (
      <Button
        variant="outline"
        size="sm"
        className={cn(
          "border-border",
          "hover:bg-primary/10 hover:text-primary hover:border-primary/30",
          "active:bg-primary/15",
          "transition-colors",
        )}
        onClick={() => navigate("/auth")}
      >
        {t("login")}
      </Button>
    );
  }

  return (
    <Button
      variant="outline"
      size="sm"
      className={cn(
        "border-destructive/60 text-destructive",
        "hover:bg-destructive/10 hover:text-destructive",
        // или если хотите унифицировать стиль выхода — можно сделать зелёным, но обычно выход красный
        "transition-colors",
      )}
      onClick={async () => {
        await logout();
        navigate("/");
      }}
    >
      Выйти
    </Button>
  );
}
