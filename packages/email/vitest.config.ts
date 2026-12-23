import { fileURLToPath } from 'node:url';
import { lingui } from '@lingui/vite-plugin';
import macrosPlugin from 'vite-plugin-babel-macros';
import { defineConfig } from 'vitest/config';

import { prismaEnumsPlugin } from './tests/prisma-enums-plugin';

const fromHere = (path: string) => fileURLToPath(new URL(path, import.meta.url));

export default defineConfig({
  plugins: [
    prismaEnumsPlugin(fromHere('../prisma/schema.prisma')),
    macrosPlugin(),
    lingui({ configPath: fromHere('../../lingui.config.ts') }),
  ],
  esbuild: {
    // The templates rely on the automatic runtime and do not import React.
    jsx: 'automatic',
  },
  resolve: {
    // In a git worktree node_modules can link to another clone, so pin these to this checkout.
    alias: [
      {
        find: /^@documenso\/lib(?=\/|$)/,
        replacement: fromHere('../lib'),
      },
      {
        find: /^@documenso\/email(?=\/|$)/,
        replacement: fromHere('.'),
      },
    ],
  },
  test: {
    include: ['tests/**/*.test.ts', 'tests/**/*.test.tsx'],
    coverage: {
      provider: 'v8',
      // Templates load files from `../lib`, outside this root.
      allowExternal: true,
      include: [
        'templates/**/*.{ts,tsx}',
        'template-components/**/*.{ts,tsx}',
        '**/packages/lib/**/*.{ts,tsx}',
      ],
      exclude: ['**/*.test.ts', '**/*.test.tsx', '**/tests/**', '**/node_modules/**'],
      reportsDirectory: 'coverage',
      // SonarQube needs paths relative to the repository root.
      reporter: [['lcovonly', { projectRoot: fromHere('../..') }]],
    },
    // The first render compiles the templates, which can exceed 5s on a busy machine.
    testTimeout: 30_000,
    hookTimeout: 30_000,
    env: {
      // Lingui catalogues are only loaded from `.po` files in development.
      NODE_ENV: 'development',
    },
    server: {
      deps: {
        // tailwind-config is CommonJS and nodemailer-resend is a published build.
        inline: [/@documenso\/(?!tailwind-config|nodemailer-resend)/],
      },
    },
  },
});
