import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { Chip } from './Chip';

afterEach(cleanup);

describe('Chip', () => {
  it('сообщает новое состояние и отражает его в aria-pressed', () => {
    const onToggle = vi.fn();
    render(
      <Chip selected={false} onToggle={onToggle}>
        Быстро
      </Chip>,
    );
    const chip = screen.getByRole('button', { name: 'Быстро' });
    expect(chip.getAttribute('aria-pressed')).toBe('false');
    fireEvent.click(chip);
    expect(onToggle).toHaveBeenCalledWith(true);
  });
});
