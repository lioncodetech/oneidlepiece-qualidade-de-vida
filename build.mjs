import { build } from 'vite';
import { writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('.', import.meta.url));
const result = await build({
  configFile: false,
  root,
  publicDir: false,
  build: {
    target: 'es2022',
    minify: false,
    write: false,
    lib: {
      entry: 'src/index.ts',
      name: 'Provisoes',
      formats: ['iife'],
      fileName: () => 'provisoes.js',
    },
  },
});

const { output } = Array.isArray(result) ? result[0] : result;
if (output.length !== 1 || output[0].type !== 'chunk' || output[0].fileName !== 'provisoes.js') {
  throw new Error('Saída inesperada do Vite. Confira os arquivos gerados.');
}
await writeFile(new URL('provisoes.js', import.meta.url), output[0].code);
