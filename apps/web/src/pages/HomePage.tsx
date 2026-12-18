import { formatRub } from '@app/core';

export function HomePage() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-md flex-col justify-center gap-4 p-6">
      <h1 className="text-3xl font-bold">Сытая неделя</h1>
      <p className="text-lg text-neutral-600">
        Меню на неделю под ваш бюджет и список покупок. Скоро здесь будет планировщик.
      </p>
      <p className="text-sm text-neutral-500">Пример бюджета: {formatRub(5000)} в неделю</p>
    </main>
  );
}
