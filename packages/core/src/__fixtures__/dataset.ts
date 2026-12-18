import type { RawDataset } from '../validate';

export const ingredients = [
  {
    id: 'grechka',
    name: 'Гречка ядрица',
    aisle: 'grocery',
    baseUnit: 'g',
    densityGPerMl: 0.85,
    nutrition: { kcal: 343, protein: 13.3, fat: 3.4, carbs: 71.5 },
    nutritionSource: 'usda',
  },
  {
    id: 'yaytso',
    name: 'Яйцо куриное',
    aisle: 'dairy',
    baseUnit: 'pcs',
    gramsPerPiece: 55,
    nutrition: { kcal: 143, protein: 12.6, fat: 9.5, carbs: 0.7 },
    nutritionSource: 'usda',
    allergens: ['eggs'],
    tags: ['egg'],
  },
  {
    id: 'sol',
    name: 'Соль',
    aisle: 'spices',
    baseUnit: 'g',
    densityGPerMl: 1.2,
    nutrition: { kcal: 0, protein: 0, fat: 0, carbs: 0 },
    nutritionSource: 'manual',
  },
];

export const recipe = {
  id: 'grechka-s-yaytsom',
  title: 'Гречка с яйцом',
  description: 'Простой ужин из гречки и варёного яйца за 25 минут.',
  servings: 2,
  timeMin: 25,
  difficulty: 'easy',
  equipment: ['stove'],
  tags: ['quick', 'budget'],
  mealTypes: ['dinner', 'breakfast'],
  ingredients: [
    { ingredientId: 'grechka', amount: 1, unit: 'cup' },
    { ingredientId: 'yaytso', amount: 2, unit: 'pcs' },
    { ingredientId: 'sol', amount: 0.5, unit: 'tsp' },
  ],
  steps: [
    { text: 'Промойте гречку и залейте двумя стаканами воды.', timerMin: 20 },
    { text: 'Сварите яйца вкрутую, подавайте с гречкой.' },
  ],
  source: 'original',
};

export function makeDataset(overrides: Partial<RawDataset> = {}): RawDataset {
  return {
    ingredients: { 'ingredients.json': ingredients },
    recipes: { 'recipes/batch-01.json': [recipe] },
    regions: { 'regions.json': [{ id: 'moskva', name: 'Москва' }] },
    retailers: {
      'retailers.json': [
        {
          id: 'vkusvill',
          name: 'ВкусВилл',
          searchUrlTemplate: 'https://vkusvill.ru/search/?q={q}',
          cartMode: 'mcp',
        },
      ],
    },
    products: {
      'products.json': [
        {
          id: 'vv-grechka-800',
          retailerId: 'vkusvill',
          ingredientId: 'grechka',
          title: 'Гречка ядрица 800 г',
          packSize: 800,
          packUnit: 'g',
        },
      ],
    },
    prices: {
      'prices.json': [
        { productId: 'vv-grechka-800', priceRub: 119, source: 'manual', observedAt: '2026-12-18' },
        {
          ingredientId: 'yaytso',
          regionId: 'moskva',
          priceRub: 11.5,
          source: 'rosstat',
          observedAt: '2026-12-15',
        },
      ],
    },
    ...overrides,
  };
}
