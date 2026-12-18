/**
 * Проверка справочников в /data: `pnpm validate:data`.
 * Ищет файлы: ingredients.json, recipes/*.json, regions.json, retailers.json, products.json, prices.json.
 * Отсутствующий файл считается пустым списком.
 */
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { validateDataset, type RawDataset } from '../src/validate';

const root = resolve(fileURLToPath(import.meta.url), '../../../..');
const dataDir = process.argv[2] ? resolve(process.argv[2]) : join(root, 'data');

function readJson(path: string): Record<string, unknown> {
  if (!existsSync(path)) return {};
  const name = relative(root, path);
  try {
    return { [name]: JSON.parse(readFileSync(path, 'utf8')) as unknown };
  } catch (error) {
    console.error(`✗ ${name}: некорректный JSON — ${(error as Error).message}`);
    process.exit(1);
  }
}

function readDir(dir: string): Record<string, unknown> {
  if (!existsSync(dir)) return {};
  return Object.assign(
    {},
    ...readdirSync(dir)
      .filter((f) => f.endsWith('.json'))
      .sort()
      .map((f) => readJson(join(dir, f))),
  );
}

const raw: RawDataset = {
  ingredients: readJson(join(dataDir, 'ingredients.json')),
  recipes: readDir(join(dataDir, 'recipes')),
  regions: readJson(join(dataDir, 'regions.json')),
  retailers: readJson(join(dataDir, 'retailers.json')),
  products: readJson(join(dataDir, 'products.json')),
  prices: readJson(join(dataDir, 'prices.json')),
};

const { data, issues } = validateDataset(raw);

for (const issue of issues) {
  console.error(`✗ ${issue.file} ${issue.where}: ${issue.message}`);
}

const summary = Object.entries(data)
  .map(([key, list]) => `${key}: ${list.length}`)
  .join(', ');

if (issues.length > 0) {
  console.error(`\nНайдено проблем: ${issues.length}. Прошли проверку — ${summary}.`);
  process.exit(1);
}
console.log(`✓ Данные в порядке — ${summary}.`);
