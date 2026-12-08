import {FlatCompat} from '@eslint/eslintrc';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const compat = new FlatCompat({baseDirectory: path.dirname(fileURLToPath(import.meta.url))});

export default [
  ...compat.extends('next/core-web-vitals', 'next/typescript'),
  {
    ignores: ['.next/**', 'node_modules/**', 'next-env.d.ts'],
  },
  {
    files: ['src/app/page.tsx', 'src/app/admin/page.tsx', 'src/app/support/page.tsx'],
    rules: {
      '@typescript-eslint/no-explicit-any': 'off',
    },
  },
  {
    files: ['src/app/page.tsx'],
    rules: {
      'react/jsx-key': 'off',
    },
  },
];
