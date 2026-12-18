import { Link } from 'react-router-dom';
import { Page } from '../layout/Page';

export function NotFoundPage() {
  return (
    <Page title="Страница не найдена">
      <Link className="font-semibold text-primary underline" to="/">
        На главную
      </Link>
    </Page>
  );
}
