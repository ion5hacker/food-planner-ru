import type { ButtonHTMLAttributes } from 'react';
import { cx } from './cx';

export interface ChipProps extends Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'onChange' | 'onToggle'
> {
  selected?: boolean;
  onToggle?: (selected: boolean) => void;
}

/** Переключаемый чип для фильтров и предпочтений («Быстро», «Без глютена»). */
export function Chip({ selected = false, onToggle, className, children, ...rest }: ChipProps) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={() => onToggle?.(!selected)}
      className={cx(
        'inline-flex h-9 items-center gap-1.5 rounded-full border px-3.5 text-sm font-medium transition',
        selected
          ? 'border-primary bg-primary-soft text-primary-strong'
          : 'border-border bg-surface text-text hover:bg-surface-muted',
        className,
      )}
      {...rest}
    >
      {selected && <span aria-hidden="true">✓</span>}
      {children}
    </button>
  );
}
