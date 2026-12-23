import { readFileSync } from 'node:fs';
import type { Plugin } from 'vite';

const ENUMS_ID = '\0virtual:prisma-enums';
const DATABASE_ID = '\0virtual:prisma-database';

const VIRTUAL_IDS: Record<string, string> = {
  '@prisma/client': ENUMS_ID,
  '@documenso/prisma/generated/types': ENUMS_ID,
  '@documenso/prisma': DATABASE_ID,
};

/**
 * Stands in for the Prisma client, generated or not, so that results match
 * everywhere and no database is ever opened.
 */
export const prismaEnumsPlugin = (schemaPath: string): Plugin => ({
  name: 'prisma-enums',
  enforce: 'pre',
  resolveId(id) {
    return VIRTUAL_IDS[id];
  },
  load(id) {
    if (id === DATABASE_ID) {
      return 'export const prisma = {};';
    }

    if (id === ENUMS_ID) {
      this.addWatchFile(schemaPath);

      return buildEnumsModule(readFileSync(schemaPath, 'utf-8'));
    }
  },
});

const buildEnumsModule = (schema: string) => {
  const enums: Record<string, Record<string, string>> = {};

  let currentEnum: Record<string, string> | null = null;

  for (const rawLine of schema.split('\n')) {
    const line = rawLine.replace(/\/\/.*$/, '').trim();
    const enumName = line.match(/^enum\s+(\w+)\s*\{$/)?.[1];

    if (enumName) {
      currentEnum = {};
      enums[enumName] = currentEnum;
    } else if (line === '}') {
      currentEnum = null;
    } else if (currentEnum) {
      // Takes the leading name only, which drops attributes such as @map and skips @@ lines.
      const value = line.match(/^\w+/)?.[0];

      if (value) {
        currentEnum[value] = value;
      }
    }
  }

  return Object.entries(enums)
    .map(([name, values]) => `export const ${name} = ${JSON.stringify(values)};`)
    .join('\n');
};
