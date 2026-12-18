import type { z } from 'zod';
import {
  ingredientSchema,
  priceSchema,
  productSchema,
  recipeSchema,
  regionSchema,
  retailerSchema,
  type Ingredient,
  type Price,
  type Product,
  type Recipe,
  type Region,
  type Retailer,
} from './schemas';
import { toBaseUnit, UNIT_INFO } from './units';

/** Сырые данные из файлов /data, ещё не проверенные. Ключ — имя файла. */
export interface RawDataset {
  ingredients: Record<string, unknown>;
  recipes: Record<string, unknown>;
  regions: Record<string, unknown>;
  retailers: Record<string, unknown>;
  products: Record<string, unknown>;
  prices: Record<string, unknown>;
}

export interface Dataset {
  ingredients: Ingredient[];
  recipes: Recipe[];
  regions: Region[];
  retailers: Retailer[];
  products: Product[];
  prices: Price[];
}

export interface DataIssue {
  file: string;
  where: string;
  message: string;
}

export interface ValidationResult {
  data: Dataset;
  issues: DataIssue[];
}

function parseFiles<T>(
  files: Record<string, unknown>,
  schema: z.ZodType<T>,
  issues: DataIssue[],
): Array<{ file: string; index: number; item: T }> {
  const out: Array<{ file: string; index: number; item: T }> = [];
  for (const [file, content] of Object.entries(files)) {
    if (!Array.isArray(content)) {
      issues.push({ file, where: '', message: 'файл должен содержать JSON-массив' });
      continue;
    }
    content.forEach((raw, index) => {
      const res = schema.safeParse(raw);
      if (res.success) {
        out.push({ file, index, item: res.data });
        return;
      }
      const id = typeof raw === 'object' && raw && 'id' in raw ? String(raw.id) : `#${index}`;
      for (const issue of res.error.issues) {
        issues.push({
          file,
          where: [id, ...issue.path.map(String)].join('.'),
          message: issue.message,
        });
      }
    });
  }
  return out;
}

function checkUniqueIds(
  entries: Array<{ file: string; item: { id: string } }>,
  issues: DataIssue[],
): void {
  const seen = new Map<string, string>();
  for (const { file, item } of entries) {
    const prev = seen.get(item.id);
    if (prev) issues.push({ file, where: item.id, message: `id повторяется (уже есть в ${prev})` });
    else seen.set(item.id, file);
  }
}

/** Проверяет все файлы данных: схемы, уникальность id и ссылки между сущностями. */
export function validateDataset(raw: RawDataset): ValidationResult {
  const issues: DataIssue[] = [];
  const ingredients = parseFiles(raw.ingredients, ingredientSchema, issues);
  const recipes = parseFiles(raw.recipes, recipeSchema, issues);
  const regions = parseFiles(raw.regions, regionSchema, issues);
  const retailers = parseFiles(raw.retailers, retailerSchema, issues);
  const products = parseFiles(raw.products, productSchema, issues);
  const prices = parseFiles(raw.prices, priceSchema, issues);

  for (const list of [ingredients, recipes, regions, retailers, products]) {
    checkUniqueIds(list, issues);
  }

  const ingredientById = new Map(ingredients.map((e) => [e.item.id, e.item]));
  const retailerIds = new Set(retailers.map((e) => e.item.id));
  const regionIds = new Set(regions.map((e) => e.item.id));
  const productIds = new Set(products.map((e) => e.item.id));

  for (const { file, item: recipe } of recipes) {
    const used = new Set<string>();
    recipe.ingredients.forEach((ri, i) => {
      const where = `${recipe.id}.ingredients.${i}`;
      const ing = ingredientById.get(ri.ingredientId);
      if (!ing) {
        issues.push({ file, where, message: `нет ингредиента «${ri.ingredientId}» в справочнике` });
        return;
      }
      if (used.has(ri.ingredientId)) {
        issues.push({ file, where, message: `ингредиент «${ri.ingredientId}» указан дважды` });
      }
      used.add(ri.ingredientId);
      if (toBaseUnit(ri.amount, ri.unit, ing) === null) {
        issues.push({
          file,
          where,
          message: `нельзя перевести «${UNIT_INFO[ri.unit].label}» в «${ing.baseUnit}» для «${ing.id}»: добавьте gramsPerPiece или densityGPerMl`,
        });
      }
    });
  }

  for (const { file, item: p } of products) {
    const ing = ingredientById.get(p.ingredientId);
    if (!retailerIds.has(p.retailerId)) {
      issues.push({ file, where: p.id, message: `нет сети «${p.retailerId}»` });
    }
    if (!ing) {
      issues.push({ file, where: p.id, message: `нет ингредиента «${p.ingredientId}»` });
    } else if (p.packUnit !== ing.baseUnit) {
      issues.push({
        file,
        where: p.id,
        message: `packUnit «${p.packUnit}» не совпадает с baseUnit «${ing.baseUnit}» ингредиента`,
      });
    }
  }

  for (const { file, index, item: price } of prices) {
    const where = `#${index}`;
    if (price.productId && !productIds.has(price.productId)) {
      issues.push({ file, where, message: `нет товара «${price.productId}»` });
    }
    if (price.ingredientId && !ingredientById.has(price.ingredientId)) {
      issues.push({ file, where, message: `нет ингредиента «${price.ingredientId}»` });
    }
    if (price.regionId && !regionIds.has(price.regionId)) {
      issues.push({ file, where, message: `нет региона «${price.regionId}»` });
    }
  }

  const items = <T>(list: Array<{ item: T }>) => list.map((e) => e.item);
  return {
    data: {
      ingredients: items(ingredients),
      recipes: items(recipes),
      regions: items(regions),
      retailers: items(retailers),
      products: items(products),
      prices: items(prices),
    },
    issues,
  };
}
