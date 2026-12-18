import { z } from 'zod';
import { BASE_UNITS, UNITS } from './units';

/** Идентификатор-слаг: латиница, цифры, дефис («grechka», «kuritsa-file»). */
export const idSchema = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'латиница, цифры и дефис');

export const AISLES = [
  'vegetables',
  'meat',
  'fish',
  'dairy',
  'grocery',
  'bakery',
  'frozen',
  'canned',
  'spices',
  'drinks',
  'other',
] as const;
export type Aisle = (typeof AISLES)[number];

/** Отделы магазина в порядке обхода (так сортируется список покупок). */
export const AISLE_LABELS: Record<Aisle, string> = {
  vegetables: 'Овощи и фрукты',
  meat: 'Мясо и птица',
  fish: 'Рыба',
  dairy: 'Молочное и яйца',
  grocery: 'Бакалея',
  bakery: 'Хлеб',
  frozen: 'Заморозка',
  canned: 'Консервы и соусы',
  spices: 'Специи',
  drinks: 'Напитки',
  other: 'Другое',
};

export const ALLERGENS = [
  'gluten',
  'milk',
  'eggs',
  'fish',
  'shellfish',
  'nuts',
  'peanuts',
  'soy',
  'sesame',
  'celery',
  'mustard',
] as const;
export type Allergen = (typeof ALLERGENS)[number];

export const ALLERGEN_LABELS: Record<Allergen, string> = {
  gluten: 'Глютен',
  milk: 'Молоко',
  eggs: 'Яйца',
  fish: 'Рыба',
  shellfish: 'Морепродукты',
  nuts: 'Орехи',
  peanuts: 'Арахис',
  soy: 'Соя',
  sesame: 'Кунжут',
  celery: 'Сельдерей',
  mustard: 'Горчица',
};

/** Происхождение ингредиента: по этим меткам считаются диеты (вегетарианство, пост). */
export const INGREDIENT_TAGS = [
  'meat',
  'poultry',
  'fish',
  'seafood',
  'dairy',
  'egg',
  'honey',
] as const;
export type IngredientTag = (typeof INGREDIENT_TAGS)[number];

export const EQUIPMENT = [
  'stove',
  'oven',
  'multicooker',
  'airfryer',
  'microwave',
  'blender',
] as const;
export type Equipment = (typeof EQUIPMENT)[number];

export const EQUIPMENT_LABELS: Record<Equipment, string> = {
  stove: 'Плита',
  oven: 'Духовка',
  multicooker: 'Мультиварка',
  airfryer: 'Аэрогриль',
  microwave: 'Микроволновка',
  blender: 'Блендер',
};

export const RECIPE_TAGS = [
  'quick',
  'high-protein',
  'hearty',
  'light',
  'budget',
  'kids',
  'soup',
] as const;
export type RecipeTag = (typeof RECIPE_TAGS)[number];

export const RECIPE_TAG_LABELS: Record<RecipeTag, string> = {
  quick: 'Быстро',
  'high-protein': 'Много белка',
  hearty: 'Сытно',
  light: 'Легко',
  budget: 'Недорого',
  kids: 'Для детей',
  soup: 'Суп',
};

export const MEAL_TYPES = ['breakfast', 'lunch', 'dinner'] as const;
export type MealType = (typeof MEAL_TYPES)[number];

const positive = z.number().positive();
const nonNegative = z.number().nonnegative();

export const nutritionSchema = z.object({
  kcal: nonNegative.max(900),
  protein: nonNegative.max(100),
  fat: nonNegative.max(100),
  carbs: nonNegative.max(100),
});

export const ingredientSchema = z
  .object({
    id: idSchema,
    name: z.string().min(2),
    aisle: z.enum(AISLES),
    baseUnit: z.enum(BASE_UNITS),
    gramsPerPiece: positive.optional(),
    densityGPerMl: positive.max(3).optional(),
    /** КБЖУ на 100 г (для baseUnit «ml» — на 100 мл). */
    nutrition: nutritionSchema,
    nutritionSource: z.enum(['usda', 'label', 'manual']),
    allergens: z.array(z.enum(ALLERGENS)).default([]),
    tags: z.array(z.enum(INGREDIENT_TAGS)).default([]),
  })
  .strict()
  .refine((i) => i.baseUnit !== 'pcs' || i.gramsPerPiece !== undefined, {
    message: 'для baseUnit «pcs» нужен gramsPerPiece, чтобы считать КБЖУ',
    path: ['gramsPerPiece'],
  });
export type Ingredient = z.infer<typeof ingredientSchema>;

export const recipeIngredientSchema = z
  .object({
    ingredientId: idSchema,
    amount: positive,
    unit: z.enum(UNITS),
    optional: z.boolean().optional(),
    note: z.string().optional(),
  })
  .strict();
export type RecipeIngredient = z.infer<typeof recipeIngredientSchema>;

export const recipeStepSchema = z
  .object({
    text: z.string().min(5),
    timerMin: positive.optional(),
  })
  .strict();

export const recipeSchema = z
  .object({
    id: idSchema,
    title: z.string().min(3),
    description: z.string().min(10),
    servings: z.number().int().min(1).max(12),
    timeMin: z.number().int().min(5).max(600),
    difficulty: z.enum(['easy', 'medium', 'hard']),
    equipment: z.array(z.enum(EQUIPMENT)).min(1),
    tags: z.array(z.enum(RECIPE_TAGS)).default([]),
    mealTypes: z.array(z.enum(MEAL_TYPES)).min(1),
    ingredients: z.array(recipeIngredientSchema).min(2),
    steps: z.array(recipeStepSchema).min(2),
    imageUrl: z.url().nullable().default(null),
    source: z.literal('original'),
  })
  .strict();
export type Recipe = z.infer<typeof recipeSchema>;

export const regionSchema = z
  .object({
    id: idSchema,
    name: z.string().min(2),
    rosstatCode: z.string().optional(),
  })
  .strict();
export type Region = z.infer<typeof regionSchema>;

export const retailerSchema = z
  .object({
    id: idSchema,
    name: z.string().min(2),
    /** Ссылка на поиск, «{q}» заменяется на запрос. */
    searchUrlTemplate: z.url().refine((u) => u.includes('%7Bq%7D') || u.includes('{q}'), {
      message: 'шаблон должен содержать {q}',
    }),
    cartMode: z.enum(['link', 'mcp', 'api']),
    affiliateUrlTemplate: z.url().optional(),
  })
  .strict();
export type Retailer = z.infer<typeof retailerSchema>;

export const productSchema = z
  .object({
    id: idSchema,
    retailerId: idSchema,
    ingredientId: idSchema,
    title: z.string().min(2),
    packSize: positive,
    packUnit: z.enum(BASE_UNITS),
    externalId: z.string().optional(),
    url: z.url().optional(),
  })
  .strict();
export type Product = z.infer<typeof productSchema>;

/**
 * Цена: либо товара сети (priceRub — за упаковку),
 * либо средняя цена ингредиента в регионе (priceRub — за 1 кг, 1 л или 1 шт по baseUnit).
 */
export const priceSchema = z
  .object({
    productId: idSchema.optional(),
    ingredientId: idSchema.optional(),
    regionId: idSchema.optional(),
    priceRub: positive,
    source: z.enum(['manual', 'rosstat', 'vkusvill']),
    observedAt: z.iso.date(),
  })
  .strict()
  .refine((p) => Boolean(p.productId) !== Boolean(p.ingredientId && p.regionId), {
    message: 'укажите либо productId, либо ingredientId вместе с regionId',
  });
export type Price = z.infer<typeof priceSchema>;
