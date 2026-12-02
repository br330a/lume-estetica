import type { Config } from '@react-router/dev/config';
import { paths } from './app/data/content.mjs';

export default {
  ssr: false,
  prerender: [...paths, '/agendar/', '/privacidade/', '/404.html']
    .map(path => path.replace(/\/+$/, '') || '/'),
} satisfies Config;
