import { Page } from '../layout/Page';
import { Card } from '../ui';

export function ListPage() {
  return (
    <Page title="Список покупок" subtitle="Всё для меню недели, по отделам магазина">
      <Card>
        <p className="text-muted">Составьте меню, и список соберётся сам.</p>
      </Card>
    </Page>
  );
}
