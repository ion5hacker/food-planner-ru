import type { ComponentType, SVGProps } from 'react';
import { NavLink } from 'react-router-dom';
import { cx } from './cx';
import { BasketIcon, BookIcon, CalendarIcon, UserIcon } from './icons';

interface Tab {
  to: string;
  label: string;
  Icon: ComponentType<SVGProps<SVGSVGElement>>;
}

export const tabs: Tab[] = [
  { to: '/', label: 'План', Icon: CalendarIcon },
  { to: '/recipes', label: 'Рецепты', Icon: BookIcon },
  { to: '/list', label: 'Список', Icon: BasketIcon },
  { to: '/profile', label: 'Профиль', Icon: UserIcon },
];

export function BottomNav() {
  return (
    <nav
      aria-label="Основная навигация"
      className="fixed inset-x-0 bottom-0 z-10 border-t border-border bg-surface/95 pb-[env(safe-area-inset-bottom)] backdrop-blur"
    >
      <ul className="mx-auto grid max-w-md grid-cols-4">
        {tabs.map(({ to, label, Icon }) => (
          <li key={to}>
            <NavLink
              to={to}
              end={to === '/'}
              className={({ isActive }) =>
                cx(
                  'flex h-16 flex-col items-center justify-center gap-1 text-xs font-semibold transition',
                  isActive ? 'text-primary' : 'text-muted hover:text-text',
                )
              }
            >
              {({ isActive }) => (
                <>
                  <span
                    className={cx(
                      'flex h-7 w-12 items-center justify-center rounded-full',
                      isActive && 'bg-primary-soft',
                    )}
                  >
                    <Icon />
                  </span>
                  {label}
                </>
              )}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
