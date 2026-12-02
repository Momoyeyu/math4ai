import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

export default defineConfig({
  site: 'https://momoyeyu.github.io',
  base: process.env.MATH4AI_PAGES === '1' ? '/math4ai' : '/',
  integrations: [react()],
  markdown: { remarkPlugins: [remarkMath, remarkGfm], rehypePlugins: [rehypeKatex] },
  server: { host: '127.0.0.1' },
  devToolbar: { enabled: false },
});
