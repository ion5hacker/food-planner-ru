/** Форматирует сумму в рублях для интерфейса: 1234.5 → «1 235 ₽». */
export function formatRub(amount: number): string {
  const rounded = Math.round(amount);
  return `${new Intl.NumberFormat('ru-RU').format(rounded)} ₽`;
}
