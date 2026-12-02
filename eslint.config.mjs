import js from '@eslint/js';
import tseslint from 'typescript-eslint';
export default tseslint.config({ignores:['build/**','.react-router/**','node_modules/**','.wrangler/**']},js.configs.recommended,...tseslint.configs.recommended,{files:['**/*.mjs'],languageOptions:{globals:{process:'readonly',console:'readonly',URL:'readonly',URLSearchParams:'readonly',Intl:'readonly',Date:'readonly',Buffer:'readonly'}}});
