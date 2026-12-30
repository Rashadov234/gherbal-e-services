import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

/**
 * Writes a copy of the page to dist/en/ and dist/ar/, so that /en/ and /ar/
 * are real pages on any host, with no server rules needed.
 */
function languagePages() {
  let outDir;
  return {
    name: 'language-pages',
    apply: 'build',
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir);
    },
    async closeBundle() {
      const page = await readFile(resolve(outDir, 'index.html'), 'utf8');
      for (const [language, direction] of [['en', 'ltr'], ['ar', 'rtl']]) {
        await mkdir(resolve(outDir, language), { recursive: true });
        await writeFile(
          resolve(outDir, language, 'index.html'),
          page.replace('<html lang="en" dir="ltr">', `<html lang="${language}" dir="${direction}">`),
        );
      }
    },
  };
}

export default defineConfig({
  plugins: [react(), languagePages()],
});
