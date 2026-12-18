import { describe, expect, it } from 'vitest';
import { formatRub } from './money';

describe('formatRub', () => {
  it('округляет до рубля и разделяет разряды', () => {
    expect(formatRub(1234.5).replace(/\s/g, ' ')).toBe('1 235 ₽');
  });

  it('форматирует ноль', () => {
    expect(formatRub(0)).toBe('0 ₽');
  });
});
