import { mkdir, readFile, writeFile, rename } from 'node:fs/promises';
import { join } from 'node:path';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { photoSources, heroMobile } from '../app/data/photo-sources.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const dir = join(root, 'public', 'images', 'editorial');
const manifest = join(root, 'app', 'data', 'photos.mjs');
const isWebp = b => b.length > 1024 && b.toString('ascii', 0, 4) === 'RIFF' && b.toString('ascii', 8, 12) === 'WEBP';
await mkdir(dir, { recursive: true });
const mapping = {};
for (const item of photoSources) {
  const { name, imageId, width } = item;
  const file = join(dir, `${name}.webp`);
  try {
    let bytes;
    try { bytes = await readFile(file); } catch { /* Download when absent. */ }
    if (item.origin === 'ai') {
      if (!bytes || !isWebp(bytes) || createHash('sha256').update(bytes).digest('hex') !== item.sha256) throw new Error('Imagem gerada por IA ausente ou modificada. Restaure-a pelo ZIP de atualização.');
    } else if (!bytes || !isWebp(bytes)) {
      const url = new URL(`https://images.unsplash.com/${imageId}`);
      url.search = new URLSearchParams({ w: String(width), h: String(Math.round(width * .8)), fit: 'crop', crop: 'entropy', fm: 'webp', q: '76' }).toString();
      const response = await globalThis.fetch(url, { signal: globalThis.AbortSignal.timeout(30000) });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      bytes = Buffer.from(await response.arrayBuffer());
      if (!isWebp(bytes) || bytes.length > 900000) throw new Error('Arquivo de imagem inválido ou acima de 900 KB.');
      await writeFile(`${file}.tmp`, bytes);
      await rename(`${file}.tmp`, file);
    }
    mapping[name] = `/images/editorial/${name}.webp`;
    console.log(`OK: ${name} (${Math.round(bytes.length / 1024)} KB)`);
  } catch (error) {
    console.warn(`PENDENTE: ${name}: ${error.message}`);
  }
}
const missing = photoSources.filter(item => !mapping[item.name]);
const mobile = await readFile(join(dir, 'hero-mobile.webp')).catch(() => null);
if (!mobile || !isWebp(mobile) || createHash('sha256').update(mobile).digest('hex') !== heroMobile.sha256) {
  throw new Error('Variante mobile da imagem de IA ausente ou modificada. Restaure-a pelo ZIP.');
}
// Persist successful imports, retaining the existing SVG fallback for missing assets.
await writeFile(`${manifest}.tmp`, `// Gerado por scripts/import-photos.mjs. Imagens locais.\nexport const photos = ${JSON.stringify(mapping, null, 2)};\n`);
await rename(`${manifest}.tmp`, manifest);
if (missing.length) {
  console.error(`${missing.length} fotografia(s) não importada(s). Execute o importador novamente antes do commit.`);
  process.exitCode = 1;
} else {
  console.log(`${photoSources.length} imagens editoriais importadas. Nenhum acesso externo durante a navegação.`);
}
