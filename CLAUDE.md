# Сытая неделя — правила для Claude Code

Веб-приложение (PWA): меню на неделю под бюджет, вкусы и технику на кухне, список покупок по ценам российских сетей.
Полное ТЗ: `docs/SPEC.md`. Работа идёт короткими сессиями по `docs/PLAN.md`.

## Стек

- Монорепо pnpm: `apps/web` (Vite, React 19, TypeScript, Tailwind CSS 4, React Router в режиме HashRouter, vite-plugin-pwa), `packages/core` (чистый TypeScript без зависимостей от UI).
- Тесты: Vitest (`*.test.ts(x)` рядом с кодом). Линтер: ESLint (flat config). Форматирование: Prettier.
- Деплой: GitHub Actions → GitHub Pages из `main`. Позже Supabase (с сессии 17), затем свой VPS.
- TypeScript держим на 6.x: typescript-eslint пока не поддерживает 7.x.

## Команды

- `pnpm install` — зависимости
- `pnpm dev` — локальный сервер
- `pnpm test` — все тесты; `pnpm vitest run packages/core` — только ядро
- `pnpm typecheck`, `pnpm lint`, `pnpm format:check`, `pnpm format`
- `pnpm build` — сборка (`VITE_BASE` задаёт base-путь, по умолчанию `/food-planner-ru/`)

## Порядок работы в сессии

1. Прочитать только этот файл, `docs/STATUS.md` и строку своей сессии в `docs/PLAN.md`. В `docs/SPEC.md` открывать только нужные разделы. Не сканировать весь репозиторий.
2. Делать только задачу сессии. Найденные посторонние проблемы записывать в `docs/STATUS.md`, а не чинить.
3. Тесты гонять точечно; полный прогон (`format:check`, `lint`, `typecheck`, `test`, `build`) один раз в конце.
4. Не успеваешь — остановись на рабочем состоянии, раздели задачу на «а»/«б» в `docs/PLAN.md`. Сломанный код в `main` не коммитить.
5. В конце: обновить `docs/STATUS.md` (не длиннее 60 строк) и галочку в `docs/PLAN.md`, решения — в `docs/DECISIONS.md`, коммит с понятным сообщением на русском, push.

## Запреты

- Не копировать название, логотип, дизайн, тексты и рецепты whipp.app. Берём только идеи функций.
- Не парсить сайты торговых сетей. Цены: Росстат, ручной ввод, официальные API/MCP (ВкусВилл).
- Не брать чужие тексты рецептов и фото. КБЖУ: USDA FoodData Central (CC0); Open Food Facts только как подсказку, не импортировать в свою базу (ODbL).
- Не коммитить секреты: только `.env.local` и GitHub Secrets.
- Схема БД меняется только новыми SQL-миграциями в `supabase/migrations`; применённые миграции не редактировать.
- Логика планирования живёт в `packages/core`, не в UI, не в SQL и не в Edge Functions.

## Стиль

- Тексты интерфейса на русском, обращение на «вы».
- Строгий TypeScript (`noUncheckedIndexedAccess`), без `any`.
- Деньги в рублях числом, форматирование через `formatRub` из `@app/core`.
