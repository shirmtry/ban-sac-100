import { mkdir, writeFile, stat } from 'node:fs/promises';
import { spawn } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from '@playwright/test';
import { GLTFExporter } from 'three/addons/exporters/GLTFExporter.js';
import { CHARACTERS,EXPRESSIONS } from '../src/data/characters.js';
import { portraitSVG,expressionSheetSVG } from '../src/art/portrait.js';
import { createCharacter,disposeCharacter } from '../src/art/model.js';

const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const output=path.join(root,'public','characters');
const skipExisting=process.argv.includes('--resume');
class NodeFileReader {
  async readAsArrayBuffer(blob){try{this.result=await blob.arrayBuffer();this.onloadend?.({target:this});}catch(e){this.onerror?.(e);}}
  async readAsDataURL(blob){try{this.result=`data:${blob.type};base64,${Buffer.from(await blob.arrayBuffer()).toString('base64')}`;this.onloadend?.({target:this});}catch(e){this.onerror?.(e);}}
}
globalThis.FileReader=NodeFileReader;
await mkdir(output,{recursive:true});
const exporter=new GLTFExporter();
for(const [index,c] of CHARACTERS.entries()){
  const folder=path.join(output,c.id);await mkdir(path.join(folder,'2d'),{recursive:true});await mkdir(path.join(folder,'3d'),{recursive:true});
  await Promise.all(EXPRESSIONS.map(e=>writeFile(path.join(folder,'2d',`${e.id}.svg`),portraitSVG(c,e.id))));
  await writeFile(path.join(folder,'expressions.svg'),expressionSheetSVG(c));
  if(!skipExisting||!(await stat(path.join(folder,'model.glb')).catch(()=>null))){
    const model=createCharacter(c,'neutral');
    const binary=await exporter.parseAsync(model,{binary:true,onlyVisible:true});
    await writeFile(path.join(folder,'model.glb'),Buffer.from(binary));disposeCharacter(model);
  }
  if((index+1)%20===0)console.log(`Vector + GLB: ${index+1}/100`);
}
await writeFile(path.join(output,'catalog.json'),JSON.stringify({
  title:'Bản Sắc — 100 nhân vật',version:'1.0.0',license:'CC0-1.0',
  expressions:EXPRESSIONS,characters:CHARACTERS.map(c=>({...c,assets:{svg:`${c.id}/2d/{expression}.svg`,png2d:`${c.id}/2d/{expression}.png`,png3d:`${c.id}/3d/{expression}.png`,glb:`${c.id}/model.glb`,sheet:`${c.id}/expressions.svg`}})),
},null,2));
console.log('Starting browser renderer...');
const port=5187;
const server=spawn(process.execPath,[path.join(root,'node_modules','vite','bin','vite.js'),'--host','127.0.0.1','--port',String(port),'--strictPort','--bypass-lock'],{cwd:root,stdio:['ignore','pipe','pipe'],windowsHide:true});
let serverLog='';server.stderr.on('data',data=>serverLog+=String(data));
let browser;
try{
  for(let attempt=0;attempt<120;attempt++){try{if((await fetch(`http://127.0.0.1:${port}/render.html`)).ok)break;}catch{}if(attempt===119)throw new Error('Renderer server failed: '+serverLog);await new Promise(r=>setTimeout(r,250));}
  browser=await chromium.launch({headless:true,args:['--use-angle=swiftshader','--enable-webgl','--ignore-gpu-blocklist']});
  const page=await browser.newPage({viewport:{width:640,height:736},deviceScaleFactor:1});
  page.on('pageerror',e=>console.error('Render error:',e.message));
  await page.goto(`http://127.0.0.1:${port}/render.html`);await page.waitForFunction(()=>window.renderTools,{timeout:120000});
  for(const [index,c] of CHARACTERS.entries()){
    const folder=path.join(output,c.id);
    const already=skipExisting&&(await Promise.all(EXPRESSIONS.flatMap(e=>['2d','3d'].map(kind=>stat(path.join(folder,kind,`${e.id}.png`)).catch(()=>null))))).every(Boolean);
    if(already){console.log(`PNG ${index+1}/100: ${c.name} (already rendered)`);continue;}
    const outputs=await page.evaluate(index=>window.renderTools.renderCharacter(index),index);
    await Promise.all(outputs.flatMap(o=>[writeFile(path.join(folder,'2d',`${o.expression}.png`),Buffer.from(o.png2d,'base64')),writeFile(path.join(folder,'3d',`${o.expression}.png`),Buffer.from(o.png3d,'base64'))]));
    console.log(`PNG ${index+1}/100: ${c.name}`);
    // Reuse a single WebGL context; only the model geometry changes.
  }
}finally{await browser?.close();server.kill();}
console.log('Done: 800 SVG + 800 PNG 2D + 800 PNG 3D + 100 expression sheets + 100 GLB.');
