import { Page } from '../layout/Page';
import { Card } from '../ui';

export function RecipesPage() {
  return (
    <Page title="Рецепты" subtitle="Домашние блюда с КБЖУ и пошаговым приготовлением">
      <Card>
        <p className="text-muted">Каталог рецептов скоро будет здесь.</p>
      </Card>
    </Page>
  );
}
