import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {CHARACTERS} from '../src/data/characters.js';
import {disposeCharacter} from '../src/art/model.js';
const loader=new GLTFLoader();
let meshes=0;
for(const c of CHARACTERS){
  const bytes=await readFile(new URL(`../public/characters/${c.id}/model.glb`,import.meta.url));
  const result=await loader.parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength),'');
  let count=0,identityFound=false;result.scene.traverse(o=>{if(o.userData?.characterId===c.id)identityFound=true;if(o.isMesh){count++;assert.ok(o.geometry.attributes.position.count>0);}});
  assert.ok(count>30,`${c.id}: missing geometry`);assert.ok(identityFound,`${c.id}: missing identity metadata`);
  meshes+=count;disposeCharacter(result.scene);
}
console.log(`All 100 GLB files parsed with GLTFLoader: ${meshes} meshes, no missing geometry.`);
