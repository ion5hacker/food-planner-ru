import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { App } from './App';

beforeEach(() => {
  window.location.hash = '#/';
  localStorage.clear();
  document.documentElement.classList.remove('dark');
});
afterEach(cleanup);

describe('App', () => {
  it('открывает экран плана и показывает 4 вкладки', () => {
    render(<App />);
    expect(screen.getByRole('heading', { name: 'Меню на неделю' })).toBeTruthy();
    const nav = screen.getByRole('navigation', { name: 'Основная навигация' });
    const links = nav.querySelectorAll('a');
    expect([...links].map((a) => a.textContent)).toEqual(['План', 'Рецепты', 'Список', 'Профиль']);
    expect(links[0]?.getAttribute('aria-current')).toBe('page');
  });

  it('переходит на вкладку по нажатию', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('link', { name: 'Список' }));
    expect(screen.getByRole('heading', { name: 'Список покупок' })).toBeTruthy();
  });

  it('включает тёмную тему и запоминает выбор', () => {
    window.location.hash = '#/profile';
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: /Тёмная/ }));
    expect(document.documentElement.classList.contains('dark')).toBe(true);
    expect(localStorage.getItem('theme')).toBe('dark');
  });

  it('открывает витрину компонентов', () => {
    window.location.hash = '#/ui';
    render(<App />);
    expect(screen.getByRole('heading', { name: 'Витрина компонентов' })).toBeTruthy();
  });
});
