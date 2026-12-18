import { describe, expect, it } from 'vitest';
import { convertSameDimension, parseUnit, toBaseUnit, unitLabel } from './units';

describe('convertSameDimension', () => {
  it('переводит кг в г и л в мл', () => {
    expect(convertSameDimension(1.5, 'kg', 'g')).toBe(1500);
    expect(convertSameDimension(250, 'ml', 'l')).toBe(0.25);
    expect(convertSameDimension(2, 'tbsp', 'ml')).toBe(30);
    expect(convertSameDimension(1, 'cup', 'tsp')).toBe(40);
  });

  it('не переводит между разными измерениями', () => {
    expect(convertSameDimension(1, 'kg', 'l')).toBeNull();
    expect(convertSameDimension(1, 'pcs', 'g')).toBeNull();
  });
});

describe('toBaseUnit', () => {
  const flour = { baseUnit: 'g', densityGPerMl: 0.53 } as const;
  const egg = { baseUnit: 'pcs', gramsPerPiece: 55 } as const;
  const milk = { baseUnit: 'ml', densityGPerMl: 1.03 } as const;
  const onion = { baseUnit: 'g', gramsPerPiece: 100 } as const;
  const salt = { baseUnit: 'g' } as const;

  it('в пределах одного измерения работает без подсказок', () => {
    expect(toBaseUnit(0.5, 'kg', salt)).toBe(500);
    expect(toBaseUnit(3, 'pcs', egg)).toBe(3);
    expect(toBaseUnit(1, 'l', milk)).toBe(1000);
  });

  it('объём в граммы через плотность', () => {
    expect(toBaseUnit(1, 'cup', flour)).toBeCloseTo(106);
    expect(toBaseUnit(2, 'tbsp', flour)).toBeCloseTo(15.9);
  });

  it('штуки в граммы через вес штуки', () => {
    expect(toBaseUnit(2, 'pcs', onion)).toBe(200);
  });

  it('граммы в штуки и граммы в мл', () => {
    expect(toBaseUnit(110, 'g', egg)).toBe(2);
    expect(toBaseUnit(103, 'g', milk)).toBeCloseTo(100);
  });

  it('возвращает null, если не хватает данных', () => {
    expect(toBaseUnit(1, 'tbsp', salt)).toBeNull();
    expect(toBaseUnit(1, 'pcs', salt)).toBeNull();
    expect(toBaseUnit(1, 'tbsp', egg)).toBeNull();
  });
});

describe('parseUnit', () => {
  it.each([
    ['г', 'g'],
    ['гр.', 'g'],
    ['КГ', 'kg'],
    ['ст. л.', 'tbsp'],
    ['ст.л.', 'tbsp'],
    ['ч. л.', 'tsp'],
    ['стакан', 'cup'],
    ['шт.', 'pcs'],
    ['ml', 'ml'],
  ])('«%s» → %s', (text, unit) => {
    expect(parseUnit(text)).toBe(unit);
  });

  it('незнакомое возвращает null', () => {
    expect(parseUnit('щепотка')).toBeNull();
  });

  it('подписи на русском', () => {
    expect(unitLabel('tbsp')).toBe('ст. л.');
  });
});
