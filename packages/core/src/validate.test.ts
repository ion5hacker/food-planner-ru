import { describe, expect, it } from 'vitest';
import { ingredients, makeDataset, recipe } from './__fixtures__/dataset';
import { validateDataset } from './validate';

const messages = (raw = makeDataset()) => validateDataset(raw).issues.map((i) => i.message);

describe('validateDataset', () => {
  it('принимает корректный набор и заполняет значения по умолчанию', () => {
    const { data, issues } = validateDataset(makeDataset());
    expect(issues).toEqual([]);
    expect(data.recipes).toHaveLength(1);
    expect(data.ingredients[0]?.allergens).toEqual([]);
    expect(data.recipes[0]?.imageUrl).toBeNull();
  });

  it('пустые файлы — это не ошибка', () => {
    const empty = {
      ingredients: {},
      recipes: {},
      regions: {},
      retailers: {},
      products: {},
      prices: {},
    };
    expect(validateDataset(empty).issues).toEqual([]);
  });

  it('требует JSON-массив', () => {
    expect(messages(makeDataset({ regions: { 'regions.json': { id: 'x' } } }))).toContain(
      'файл должен содержать JSON-массив',
    );
  });

  it('сообщает об ошибке схемы с id и путём', () => {
    const bad = { ...recipe, servings: 0 };
    const { issues } = validateDataset(makeDataset({ recipes: { 'r.json': [bad] } }));
    expect(issues[0]).toMatchObject({ file: 'r.json', where: 'grechka-s-yaytsom.servings' });
  });

  it('запрещает лишние поля', () => {
    const bad = { ...ingredients[0], color: 'brown' };
    expect(
      validateDataset(makeDataset({ ingredients: { 'i.json': [bad, ...ingredients.slice(1)] } }))
        .issues,
    ).not.toEqual([]);
  });

  it('требует вес штуки для baseUnit pcs', () => {
    const egg = { ...ingredients[1], gramsPerPiece: undefined };
    const issues = validateDataset(
      makeDataset({ ingredients: { 'i.json': [ingredients[0], egg, ingredients[2]] } }),
    ).issues;
    expect(issues.some((i) => i.where === 'yaytso.gramsPerPiece')).toBe(true);
  });

  it('находит повторяющиеся id', () => {
    expect(
      messages(makeDataset({ recipes: { 'a.json': [recipe], 'b.json': [recipe] } })),
    ).toContain('id повторяется (уже есть в a.json)');
  });

  it('находит неизвестный ингредиент и дубль в рецепте', () => {
    const bad = {
      ...recipe,
      ingredients: [
        { ingredientId: 'grechka', amount: 100, unit: 'g' },
        { ingredientId: 'grechka', amount: 50, unit: 'g' },
        { ingredientId: 'kartoshka', amount: 3, unit: 'pcs' },
      ],
    };
    const msgs = messages(makeDataset({ recipes: { 'r.json': [bad] } }));
    expect(msgs).toContain('нет ингредиента «kartoshka» в справочнике');
    expect(msgs).toContain('ингредиент «grechka» указан дважды');
  });

  it('находит единицу, которую нельзя перевести', () => {
    const bad = {
      ...recipe,
      ingredients: [
        { ingredientId: 'grechka', amount: 2, unit: 'pcs' },
        { ingredientId: 'sol', amount: 1, unit: 'g' },
      ],
    };
    expect(messages(makeDataset({ recipes: { 'r.json': [bad] } }))[0]).toMatch(
      /нельзя перевести «шт» в «g» для «grechka»/,
    );
  });

  it('проверяет ссылки товаров и цен', () => {
    const raw = makeDataset({
      products: {
        'p.json': [
          {
            id: 'p1',
            retailerId: 'lenta',
            ingredientId: 'yaytso',
            title: 'Яйца 10 шт',
            packSize: 600,
            packUnit: 'g',
          },
        ],
      },
      prices: {
        'pr.json': [
          { productId: 'nope', priceRub: 10, source: 'manual', observedAt: '2026-12-18' },
          {
            ingredientId: 'sol',
            regionId: 'spb',
            priceRub: 30,
            source: 'rosstat',
            observedAt: '2026-12-18',
          },
        ],
      },
    });
    const msgs = messages(raw);
    expect(msgs).toContain('нет сети «lenta»');
    expect(msgs).toContain('packUnit «g» не совпадает с baseUnit «pcs» ингредиента');
    expect(msgs).toContain('нет товара «nope»');
    expect(msgs).toContain('нет региона «spb»');
  });

  it('цена должна ссылаться либо на товар, либо на ингредиент с регионом', () => {
    const raw = makeDataset({
      prices: {
        'pr.json': [
          { ingredientId: 'sol', priceRub: 30, source: 'manual', observedAt: '2026-12-18' },
        ],
      },
    });
    expect(messages(raw)).toContain('укажите либо productId, либо ingredientId вместе с regionId');
  });

  it('шаблон поиска сети должен содержать {q}', () => {
    const raw = makeDataset({
      retailers: {
        'r.json': [
          {
            id: 'vkusvill',
            name: 'ВкусВилл',
            searchUrlTemplate: 'https://vkusvill.ru/',
            cartMode: 'link',
          },
        ],
      },
    });
    expect(messages(raw)).toContain('шаблон должен содержать {q}');
  });
});
