# Статус

Обновлено: 2026-12-18, после сессии 0.

## Сделано

- Сессия 0: монорепо pnpm (`apps/web`, `packages/core`), Vite + React + TS + Tailwind 4, HashRouter, PWA (manifest + service worker), Vitest, ESLint, Prettier.
- CI: `.github/workflows/ci.yml` — format, lint, typecheck, test, build; деплой на GitHub Pages из `main`.
- Документы: `CLAUDE.md`, `docs/SPEC.md` (полное ТЗ), `docs/PLAN.md`, `docs/DECISIONS.md`.

## Известные проблемы

- Репозиторий приватный. GitHub Pages для приватных репозиториев работает только на платном тарифе (GitHub Pro); на бесплатном нужно сделать репозиторий публичным.
- Иконка PWA пока только SVG; PNG-иконки 192/512 добавить в сессии 1 вместе с дизайн-системой.
- Название «Сытая неделя» рабочее, финальное выбирается в сессии 1.

## Следующая сессия

Сессия 1: дизайн-система (название, палитра, шрифты, иконки PNG, базовые компоненты, нижняя навигация, тёмная тема).
