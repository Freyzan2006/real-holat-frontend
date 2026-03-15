import { useAuth } from '@/app/providers/AuthProvider';
import { Button } from '@/shared/components/ui/button';
import { Spinner } from '@/shared/components/ui/spinner';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';

export function UserInfo() {
  const { user, isAuthenticated, isLoading, logout } = useAuth();
  const navigate = useNavigate();
  const { t } = useTranslation()

  if (isLoading) {
    return <Spinner className="h-5 w-5" />;
  }

  if (!isAuthenticated || !user) {
    return (
      <Button variant="outline" size="sm" onClick={() => navigate('/auth')}>
        {t("login")}
      </Button>
    );
  }

  return (
    <div className="flex items-center gap-3">
      <div className="text-sm">
        <span className="text-muted-foreground">Тел: </span>
        <span className="font-medium">{user.phone}</span>
      </div>
      <Button
        variant="outline"
        size="sm"
        onClick={async () => {
          await logout();
          navigate('/');
        }}
      >
        Выйти
      </Button>
    </div>
  );
}
