import { CHARACTERS, EXPRESSIONS } from '../src/data/characters.js';
import { portraitSVG,svgDataURL } from '../src/art/portrait.js';
import { CharacterStage } from '../src/art/stage.js';
const stage=new CharacterStage(document.querySelector('#stage'),{interactive:false,size:640});
window.renderTools={
  async renderCharacter(index){
    const c=CHARACTERS[index],outputs=[];
    for(const e of EXPRESSIONS){
      const image=new Image();image.src=svgDataURL(portraitSVG(c,e.id));await image.decode();
      const canvas=document.createElement('canvas');canvas.width=512;canvas.height=600;
      const ctx=canvas.getContext('2d');ctx.drawImage(image,0,0,512,600);
      stage.setCharacter(c,e.id);
      outputs.push({expression:e.id,png2d:canvas.toDataURL('image/png').split(',')[1],png3d:stage.capture(512).split(',')[1]});
    }
    return outputs;
  },
  renderOne(index,expression='neutral'){stage.setCharacter(CHARACTERS[index],expression);return stage.capture(900);},
};
