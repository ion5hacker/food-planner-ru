import { useState } from 'react';
import { formatRub } from '@app/core';
import { Page } from '../layout/Page';
import { Button, Card, Chip, TextField } from '../ui';

const swatches = [
  ['Фон', 'bg-bg'],
  ['Поверхность', 'bg-surface'],
  ['Базилик', 'bg-primary'],
  ['Базилик, мягкий', 'bg-primary-soft'],
  ['Паприка', 'bg-accent'],
  ['Паприка, мягкий', 'bg-accent-soft'],
  ['Текст', 'bg-text'],
  ['Приглушённый', 'bg-muted'],
] as const;

const tags = ['Быстро', 'Много белка', 'Сытно', 'Постное', 'Для детей'];

export function ShowcasePage() {
  const [selected, setSelected] = useState<string[]>(['Быстро']);
  const toggle = (tag: string) =>
    setSelected((prev) => (prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]));

  return (
    <Page title="Витрина компонентов" subtitle="Дизайн-система «Сытой недели»">
      <section className="flex flex-col gap-3">
        <h2 className="text-lg font-bold">Цвета</h2>
        <div className="grid grid-cols-4 gap-3">
          {swatches.map(([name, cls]) => (
            <div key={name} className="flex flex-col gap-1">
              <div className={`h-12 rounded-xl border border-border ${cls}`} />
              <span className="text-xs text-muted">{name}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-2">
        <h2 className="text-lg font-bold">Типографика</h2>
        <p className="text-[28px] leading-tight font-extrabold">Заголовок экрана</p>
        <p className="text-lg font-bold">Заголовок блока</p>
        <p>Основной текст: гречка с грибами и луком, 35 минут.</p>
        <p className="text-sm text-muted">Подпись: 520 ккал · Б 18 · Ж 14 · У 74</p>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-lg font-bold">Кнопки</h2>
        <div className="flex flex-wrap gap-2">
          <Button>Основная</Button>
          <Button variant="secondary">Вторичная</Button>
          <Button variant="ghost">Тихая</Button>
          <Button variant="danger">Удалить</Button>
          <Button disabled>Недоступна</Button>
        </div>
        <Button size="lg">Составить меню</Button>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-lg font-bold">Чипы</h2>
        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <Chip key={tag} selected={selected.includes(tag)} onToggle={() => toggle(tag)}>
              {tag}
            </Chip>
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-lg font-bold">Поля</h2>
        <TextField label="Бюджет на неделю" inputMode="numeric" defaultValue="5000" suffix="₽" />
        <TextField label="Сколько человек" inputMode="numeric" hint="Включая детей" />
        <TextField label="Город" defaultValue="Мск" error="Выберите город из списка" />
      </section>

      <section className="flex flex-col gap-3 pb-4">
        <h2 className="text-lg font-bold">Карточки</h2>
        <Card className="flex items-center justify-between gap-3">
          <div>
            <p className="font-bold">Курица с гречкой в духовке</p>
            <p className="text-sm text-muted">45 мин · 4 порции</p>
          </div>
          <span className="rounded-full bg-accent-soft px-3 py-1 text-sm font-bold text-accent">
            {formatRub(486)}
          </span>
        </Card>
      </section>
    </Page>
  );
}
