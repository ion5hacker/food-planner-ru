import { Link } from 'react-router-dom';
import { Page } from '../layout/Page';
import type { ThemeChoice } from '../theme/theme';
import { useTheme } from '../theme/useTheme';
import { Card, Chip } from '../ui';

const themeOptions: Array<{ value: ThemeChoice; label: string }> = [
  { value: 'system', label: 'Как в системе' },
  { value: 'light', label: 'Светлая' },
  { value: 'dark', label: 'Тёмная' },
];

export function ProfilePage() {
  const { choice, setChoice } = useTheme();

  return (
    <Page title="Профиль" subtitle="Настройки приложения">
      <Card className="flex flex-col gap-3">
        <h2 className="font-bold">Тема оформления</h2>
        <div role="group" aria-label="Тема оформления" className="flex flex-wrap gap-2">
          {themeOptions.map((option) => (
            <Chip
              key={option.value}
              selected={choice === option.value}
              onToggle={() => setChoice(option.value)}
            >
              {option.label}
            </Chip>
          ))}
        </div>
      </Card>
      <Link
        to="/ui"
        className="text-sm font-semibold text-primary underline-offset-4 hover:underline"
      >
        Витрина компонентов
      </Link>
    </Page>
  );
}
