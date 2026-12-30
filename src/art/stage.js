import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { createCharacter, disposeCharacter } from './model.js';

export class CharacterStage {
  constructor(container, { interactive=true, transparent=false, size=640 }={}) {
    this.container=container;this.transparent=transparent;this.disposed=false;
    this.scene=new THREE.Scene();
    this.camera=new THREE.PerspectiveCamera(32,1,.1,50);
    this.camera.position.set(4.25,3.0,6.6);
    this.target=new THREE.Vector3(0,1.87,0);
    this.camera.lookAt(this.target);
    this.renderer=new THREE.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true,powerPreference:'low-power'});
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2));
    this.renderer.setSize(size,size);
    this.renderer.outputColorSpace=THREE.SRGBColorSpace;
    this.renderer.toneMapping=THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure=1.3;
    this.renderer.shadowMap.enabled=true;
    this.renderer.shadowMap.type=THREE.PCFSoftShadowMap;
    this.renderer.setClearColor(0x000000,0);
    container.appendChild(this.renderer.domElement);
    this.renderer.domElement.setAttribute('aria-label','Mô hình nhân vật 3D. Kéo để xoay, cuộn để phóng to.');
    this.renderer.domElement.setAttribute('role','img');
    this.scene.add(new THREE.HemisphereLight('#fff6e9','#8d9f87',3.4));
    const key=new THREE.DirectionalLight('#fff4df',4.5);key.position.set(-3,6,5);key.castShadow=true;
    key.shadow.mapSize.set(1024,1024);key.shadow.camera.left=-3;key.shadow.camera.right=3;key.shadow.camera.top=5;key.shadow.camera.bottom=-2;
    key.shadow.normalBias=.025;key.shadow.bias=-.0001;this.scene.add(key);
    const fill=new THREE.DirectionalLight('#d9e9ff',2);fill.position.set(4,3,0);this.scene.add(fill);
    const rim=new THREE.DirectionalLight('#ffffff',3);rim.position.set(0,5,-4);this.scene.add(rim);
    const ground=new THREE.Mesh(new THREE.PlaneGeometry(200,200),new THREE.ShadowMaterial({color:'#4c6757',opacity:.13}));
    ground.rotation.x=-Math.PI/2;ground.position.y=.015;ground.receiveShadow=true;this.scene.add(ground);
    if(interactive) {
      this.controls=new OrbitControls(this.camera,this.renderer.domElement);
      this.controls.target.copy(this.target);this.controls.enableDamping=true;
      this.controls.minDistance=4;this.controls.maxDistance=12;
      this.controls.minPolarAngle=.25;this.controls.maxPolarAngle=Math.PI*.51;this.controls.enablePan=false;
      this.controls.autoRotate=false;this.controls.autoRotateSpeed=.7;
      this.resizeObserver=new ResizeObserver(()=>this.resize());this.resizeObserver.observe(container);
      this.loop=()=> {if(this.disposed)return;this.frame=requestAnimationFrame(this.loop);this.controls.update();this.render();};
      this.loop();
    }
    this.resize();
  }
  setCharacter(character,expression='neutral') {
    if(this.model){this.scene.remove(this.model);disposeCharacter(this.model);}
    this.model=createCharacter(character,expression);this.scene.add(this.model);this.character=character;this.expression=expression;
    this.render();
  }
  resize() {
    const w=this.container.clientWidth||640,h=this.container.clientHeight||640;
    this.renderer.setSize(w,h);this.camera.aspect=w/h;this.camera.updateProjectionMatrix();this.render();
  }
  render(){if(!this.disposed)this.renderer.render(this.scene,this.camera);}
  reset(){this.camera.position.set(4.25,3,6.6);this.camera.lookAt(this.target);if(this.controls){this.controls.target.copy(this.target);this.controls.update();}this.render();}
  setFront(){this.camera.position.set(0,2.4,8.3);this.camera.lookAt(this.target);this.render();}
  capture(size=800){
    const oldSize=this.renderer.getSize(new THREE.Vector2()),ratio=this.renderer.getPixelRatio(),aspect=this.camera.aspect;
    this.renderer.setPixelRatio(1);this.renderer.setSize(size,Math.round(size*1.15),false);
    this.camera.aspect=1/1.15;this.camera.updateProjectionMatrix();this.render();
    const data=this.renderer.domElement.toDataURL('image/png');
    this.renderer.setPixelRatio(ratio);this.renderer.setSize(oldSize.x,oldSize.y,false);this.camera.aspect=aspect;this.camera.updateProjectionMatrix();this.render();return data;
  }
  dispose(){
    this.disposed=true;cancelAnimationFrame(this.frame);this.resizeObserver?.disconnect();this.controls?.dispose();
    this.scene.traverse(o=>{if(o.isMesh&&o!==this.model){o.geometry?.dispose();if(o.material?.dispose)o.material.dispose();}});
    this.renderer.dispose();this.renderer.domElement.remove();
  }
}
