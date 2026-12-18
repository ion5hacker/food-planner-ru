/**
 * Единицы измерения в рецептах и их перевод в базовые (г, мл, шт).
 * Ложки и стакан — объём: ст. л. = 15 мл, ч. л. = 5 мл, стакан = 200 мл (гранёный).
 */

export const UNITS = ['g', 'kg', 'ml', 'l', 'pcs', 'tbsp', 'tsp', 'cup'] as const;
export type Unit = (typeof UNITS)[number];

export const BASE_UNITS = ['g', 'ml', 'pcs'] as const;
export type BaseUnit = (typeof BASE_UNITS)[number];

export type Dimension = 'mass' | 'volume' | 'count';

interface UnitInfo {
  dimension: Dimension;
  /** Сколько базовых единиц своего измерения (г, мл или шт) в одной единице. */
  factor: number;
  label: string;
}

export const UNIT_INFO: Record<Unit, UnitInfo> = {
  g: { dimension: 'mass', factor: 1, label: 'г' },
  kg: { dimension: 'mass', factor: 1000, label: 'кг' },
  ml: { dimension: 'volume', factor: 1, label: 'мл' },
  l: { dimension: 'volume', factor: 1000, label: 'л' },
  pcs: { dimension: 'count', factor: 1, label: 'шт' },
  tbsp: { dimension: 'volume', factor: 15, label: 'ст. л.' },
  tsp: { dimension: 'volume', factor: 5, label: 'ч. л.' },
  cup: { dimension: 'volume', factor: 200, label: 'стакан' },
};

const DIMENSION_OF_BASE: Record<BaseUnit, Dimension> = {
  g: 'mass',
  ml: 'volume',
  pcs: 'count',
};

/** Свойства ингредиента, нужные для перевода между измерениями. */
export interface ConversionHints {
  baseUnit: BaseUnit;
  /** Вес одной штуки, г (яйцо ≈ 55 г). */
  gramsPerPiece?: number | undefined;
  /** Плотность, г/мл (мука ≈ 0.53, масло ≈ 0.92). */
  densityGPerMl?: number | undefined;
}

export function unitLabel(unit: Unit): string {
  return UNIT_INFO[unit].label;
}

/** Переводит количество в другую единицу того же измерения: 1.5 кг → 1500 г. */
export function convertSameDimension(amount: number, from: Unit, to: Unit): number | null {
  const a = UNIT_INFO[from];
  const b = UNIT_INFO[to];
  if (a.dimension !== b.dimension) return null;
  return (amount * a.factor) / b.factor;
}

/** Количество в граммах, если его можно вычислить. */
function toGrams(amount: number, unit: Unit, hints: ConversionHints): number | null {
  const { dimension, factor } = UNIT_INFO[unit];
  const base = amount * factor;
  if (dimension === 'mass') return base;
  if (dimension === 'volume') return hints.densityGPerMl ? base * hints.densityGPerMl : null;
  return hints.gramsPerPiece ? base * hints.gramsPerPiece : null;
}

/**
 * Переводит количество из рецепта в базовую единицу ингредиента.
 * Между измерениями переводит через вес штуки и плотность; без них возвращает null.
 */
export function toBaseUnit(amount: number, unit: Unit, hints: ConversionHints): number | null {
  const { dimension, factor } = UNIT_INFO[unit];
  const target = DIMENSION_OF_BASE[hints.baseUnit];
  if (dimension === target) return amount * factor;

  const grams = toGrams(amount, unit, hints);
  if (grams === null) return null;
  if (hints.baseUnit === 'g') return grams;
  if (hints.baseUnit === 'ml') return hints.densityGPerMl ? grams / hints.densityGPerMl : null;
  return hints.gramsPerPiece ? grams / hints.gramsPerPiece : null;
}

const ALIASES: Record<string, Unit> = {
  г: 'g',
  гр: 'g',
  грамм: 'g',
  кг: 'kg',
  мл: 'ml',
  л: 'l',
  литр: 'l',
  шт: 'pcs',
  штука: 'pcs',
  штуки: 'pcs',
  стл: 'tbsp',
  'ст ложка': 'tbsp',
  'столовая ложка': 'tbsp',
  чл: 'tsp',
  'ч ложка': 'tsp',
  'чайная ложка': 'tsp',
  стакан: 'cup',
};

/** Распознаёт единицу из русского текста («ст. л.», «гр», «кг»). */
export function parseUnit(text: string): Unit | null {
  const key = text.trim().toLowerCase().replace(/\./g, ' ').replace(/\s+/g, ' ').trim();
  if ((UNITS as readonly string[]).includes(key)) return key as Unit;
  return ALIASES[key] ?? ALIASES[key.replace(/ /g, '')] ?? null;
}
