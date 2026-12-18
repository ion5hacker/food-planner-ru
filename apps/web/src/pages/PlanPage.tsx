import { formatRub } from '@app/core';
import { Page } from '../layout/Page';
import { Button, Card } from '../ui';

export function PlanPage() {
  return (
    <Page title="Меню на неделю" subtitle="Ужины на 7 дней под ваш бюджет">
      <Card className="flex flex-col gap-3">
        <p className="text-sm font-semibold text-muted">Бюджет на неделю</p>
        <p className="text-3xl font-extrabold">{formatRub(5000)}</p>
        <p className="text-sm text-muted">Планировщик появится в следующих версиях.</p>
        <Button size="lg" disabled>
          Составить меню
        </Button>
      </Card>
    </Page>
  );
}
