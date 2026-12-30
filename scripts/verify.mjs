import assert from 'node:assert/strict';
import { readFile,stat,readdir } from 'node:fs/promises';
import { CHARACTERS,EXPRESSIONS,ageGroup } from '../src/data/characters.js';
const root=new URL('../public/characters/',import.meta.url);
assert.equal(CHARACTERS.length,100);assert.equal(new Set(CHARACTERS.map(c=>c.name)).size,100);assert.equal(new Set(CHARACTERS.map(c=>c.id)).size,100);
assert.equal(CHARACTERS.filter(c=>c.gender==='Nam').length,50);assert.equal(CHARACTERS.filter(c=>c.gender==='Nữ').length,50);
assert.equal(Math.min(...CHARACTERS.map(c=>c.age)),5);assert.equal(Math.max(...CHARACTERS.map(c=>c.age)),84);assert.equal(new Set(CHARACTERS.map(c=>ageGroup(c.age))).size,5);
let totalBytes=0,files=0;
const pngSignature=Buffer.from([137,80,78,71,13,10,26,10]);
for(const c of CHARACTERS){
  const folder=new URL(c.id+'/',root);
  for(const e of EXPRESSIONS){
    const svg=await readFile(new URL(`2d/${e.id}.svg`,folder),'utf8');assert.ok(svg.startsWith('<svg'));assert.ok(svg.includes(c.name));
    for(const dimension of ['2d','3d']){
      const p=new URL(`${dimension}/${e.id}.png`,folder),png=await readFile(p);
      assert.ok(png.subarray(0,8).equals(pngSignature),p.pathname);assert.equal(png.readUInt32BE(16),512);assert.ok(png.length>2000);totalBytes+=png.length;files++;
    }
    totalBytes+=Buffer.byteLength(svg);files++;
  }
  const glb=await readFile(new URL('model.glb',folder));assert.equal(glb.toString('utf8',0,4),'glTF');assert.equal(glb.readUInt32LE(4),2);assert.equal(glb.readUInt32LE(8),glb.length);totalBytes+=glb.length;files++;
  const sheet=await stat(new URL('expressions.svg',folder));assert.ok(sheet.size>10000);totalBytes+=sheet.size;files++;
  // Expressions must produce distinct image files in both media.
  for(const dimension of ['2d','3d']){
    const images=await Promise.all(EXPRESSIONS.map(e=>readFile(new URL(`${dimension}/${e.id}.png`,folder))));
    assert.equal(new Set(images.map(b=>b.toString('base64'))).size,8,`${c.id}: duplicated ${dimension} expressions`);
  }
}
const catalog=JSON.parse(await readFile(new URL('catalog.json',root),'utf8'));assert.equal(catalog.characters.length,100);
console.log(JSON.stringify({characters:100,male:50,female:50,ageRange:'5–84',ageGroups:5,expressionsPerCharacter:8,svg2d:800,png2d:800,png3d:800,sheets:100,glb:100,totalAssetFiles:files,megabytes:Math.round(totalBytes/1024/1024)},null,2));
