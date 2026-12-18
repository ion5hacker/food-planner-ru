import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <main className="mx-auto max-w-md p-6">
      <h1 className="text-2xl font-bold">Страница не найдена</h1>
      <Link className="mt-4 inline-block text-green-700 underline" to="/">
        На главную
      </Link>
    </main>
  );
}
