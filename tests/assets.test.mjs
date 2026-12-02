import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {cares,gallery,professionals} from '../app/data/content.mjs';
test('cada cuidado, imagem do espaço e personagem tem ilustração local',()=>{const images=['hero',...cares.map(c=>c.image),...gallery.map(g=>g[0]),...professionals.map(p=>p.image)];assert.equal(new Set(images).size,14);for(const name of images){const text=readFileSync(new URL(`../public/images/${name}.svg`,import.meta.url),'utf8');assert.match(text,/viewBox="0 0 960 720"/);assert(!/<(?:script|foreignObject)\b/i.test(text));}});
test('imagem de compartilhamento tem 1200 × 630 pixels',()=>{const b=readFileSync(new URL('../public/social-preview.png',import.meta.url));assert.equal(b.readUInt32BE(16),1200);assert.equal(b.readUInt32BE(20),630);assert(existsSync(new URL('../public/favicon.svg',import.meta.url)));});
