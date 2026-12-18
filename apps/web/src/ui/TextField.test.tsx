import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { TextField } from './TextField';

afterEach(cleanup);

describe('TextField', () => {
  it('связывает подпись и ошибку с полем', () => {
    render(<TextField label="Бюджет" error="Укажите сумму" />);
    const input = screen.getByLabelText('Бюджет');
    expect(input.getAttribute('aria-invalid')).toBe('true');
    const noteId = input.getAttribute('aria-describedby');
    expect(noteId && document.getElementById(noteId)?.textContent).toBe('Укажите сумму');
  });
});
