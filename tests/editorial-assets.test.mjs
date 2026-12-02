import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {photoSources,isAiImage,heroMobile} from '../app/data/photo-sources.mjs';
import {photos} from '../app/data/photos.mjs';
import {cares,gallery} from '../app/data/content.mjs';

test('fontes de fotografia abrangem a home, os cuidados e a galeria',()=>{
  const names=['hero',...cares.map(c=>c.image),...gallery.map(g=>g[0])];
  assert.deepEqual(new Set(photoSources.map(p=>p.name)),new Set(names));
  assert.equal(photoSources.length,names.length);
  for(const p of photoSources){if(p.origin==='ai'){assert.match(p.sha256,/^[a-f0-9]{64}$/);assert(p.alt.length>0);assert(!p.page);}else{assert.match(p.page,/^https:\/\/unsplash\.com\/photos\/[\w-]+$/);assert.match(p.imageId,/^photo-[\d]+-[a-f\d]+$/);assert(p.author.length>0);}}
});
test('cada fotografia importada tem arquivo WebP local válido, sem links externos',{skip:Object.keys(photos).length===0?'Fotografias ainda não importadas':false},()=>{
  assert.equal(Object.keys(photos).length,photoSources.length,'Importação incompleta');
  for(const [name,path] of Object.entries(photos)){
    assert.equal(path,`/images/editorial/${name}.webp`);
    assert(photoSources.some(p=>p.name===name));
    const b=readFileSync(new URL(`../public${path}`,import.meta.url));
    assert.equal(b.toString('ascii',0,4),'RIFF');assert.equal(b.toString('ascii',8,12),'WEBP');assert(b.length>1024&&b.length<=900000);
  }
});

test('imagens de IA correspondem aos arquivos fornecidos e mantêm origem explícita',()=>{
  const names=['hero','hidratacao','facial','massagem','ritual','espaco-1','espaco-2'];
  assert.deepEqual(photoSources.filter(p=>p.origin==='ai').map(p=>p.name).sort(),names.sort());
  for(const name of names){
    assert(isAiImage(name));
    const source=photoSources.find(p=>p.name===name);
    const bytes=readFileSync(new URL(`../public/images/editorial/${name}.webp`,import.meta.url));
    assert.equal(createHash('sha256').update(bytes).digest('hex'),source.sha256);
    assert(bytes.length<=180000);
  }
  assert(!isAiImage('pes'));
  const mobile=readFileSync(new URL(`../public${heroMobile.path}`,import.meta.url));
  assert.equal(createHash('sha256').update(mobile).digest('hex'),heroMobile.sha256);
  assert(mobile.length<=90000);
});
