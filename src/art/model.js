import * as THREE from 'three';

// The same identity data drives the vector drawing and this real 3D geometry.
export function createCharacter(c, expression='neutral') {
  const group = new THREE.Group();
  group.name = `${c.id} ${c.name} ${expression}`;
  group.userData = { characterId:c.id, name:c.name, age:c.age, gender:c.gender, expression, license:'CC0-1.0', author:'Bản Sắc' };
  const materials = new Map();
  const mat=(color,roughness=.83)=> {
    const key=color+roughness;
    if(!materials.has(key)) materials.set(key,new THREE.MeshStandardMaterial({color,roughness,metalness:0}));
    return materials.get(key);
  };
  const mesh=(geometry,color,position,scale,roughness)=> {
    const m=new THREE.Mesh(geometry,mat(color,roughness));
    m.position.set(...position);
    if(scale) m.scale.set(...scale);
    m.castShadow=true; m.receiveShadow=true; group.add(m); return m;
  };
  const sphere=(color,p,s,detail=24,roughness)=>mesh(new THREE.SphereGeometry(1,detail,Math.round(detail*.66)),color,p,s,roughness);
  const line=(points,color,radius=.02)=> {
    const curve=new THREE.CatmullRomCurve3(points.map(p=>new THREE.Vector3(...p)));
    return mesh(new THREE.TubeGeometry(curve,Math.max(12,points.length*5),radius,6,false),color,[0,0,0]);
  };
  const skin=c.skin, dark='#33292a';
  const child=c.age<10;
  const headY=2.77, headX=.72*c.headWidth, headH=.82*(child?1.02:c.headHeight);
  // Tailored clothing, small hands, and flat-soled trainers.
  sphere(c.shirt,[0,1.48,0],[.57,.67,.32],24);
  [-1,1].forEach(side=> {
    sphere(c.pants,[side*.235,.66,-.015],[.205,.57,.23],20);
    sphere('#f7f1e5',[side*.24,.16,.12],[.26,.16,.38],24);
    sphere('#deded4',[side*.24,.07,.12],[.265,.052,.385],20);
    sphere(c.shirt,[side*.54,1.68,0],[.24,.34,.27],20);
    const arm=sphere(skin,[side*.645,1.27,.025],[.15,.34,.155],20);
    arm.rotation.z=side*.13;
    sphere(skin,[side*.68,1.03,.04],[.165,.19,.165],20);
    // Thumb gives the silhouette a recognizable hand.
    sphere(skin,[side*.56,1.035,.135],[.07,.11,.08],12);
  });
  mesh(new THREE.CylinderGeometry(.20,.22,.33,24),skin,[0,2.055,0]);
  const collar=new THREE.Mesh(new THREE.TorusGeometry(.23,.055,8,32),mat(c.accent));
  collar.rotation.x=Math.PI/2;collar.position.set(0,2.0,0);group.add(collar);
  if(c.shirtStyle===1) {
    [-.12,.08].forEach(y=> {
      const band=mesh(new THREE.CylinderGeometry(.53,.53,.065,32,1,true),c.accent,[0,1.5+y,0]);
      band.scale.z=.61;
    });
  } else if(c.shirtStyle===2) {
    const patch=mesh(new THREE.BoxGeometry(.48,.30,.025),c.accent,[0,1.55,.303]);
    patch.name='Decorative shirt patch';
    sphere(c.shirt,[0,1.55,.327],[.09,.09,.016],16);
  } else if(c.shirtStyle===3) {
    line([[0,1.96,.24],[0,1.5,.336],[0,1.01,.235]],c.accent,.015);
    [1.74,1.52,1.30].forEach(y=>sphere(c.accent,[.055,y,.335],[.021,.021,.012],10));
  }
  // Back hair is behind the skull, keeping the face readable from every angle.
  const long=['long','bob','braids'].includes(c.hairStyle);
  if(long) sphere(c.hair,[0,long&&c.hairStyle!=='bob'?2.75:2.92,-.22],[.79,c.hairStyle==='long'?.94:.75,.51],28);
  if(c.hairStyle==='bun') sphere(c.hair,[.06,3.59,-.21],[.37,.33,.34],24);
  if(c.hairStyle==='ponytail') {
    sphere(c.hair,[.54,3.24,-.26],[.29,.28,.3],20);
    const tail=sphere(c.hair,[.75,2.85,-.29],[.26,.53,.26],24);tail.rotation.z=.23;
    sphere(c.accent,[.67,3.17,-.19],[.15,.10,.17],16);
  }
  if(c.hairStyle==='pigtails'||c.hairStyle==='braids') [-1,1].forEach(side=> {
    if(c.hairStyle==='pigtails') {
      const tail=sphere(c.hair,[side*.79,2.65,-.12],[.25,.44,.28],24);tail.rotation.z=side*-.28;
    } else {
      for(let i=0;i<5;i++) sphere(c.hair,[side*(.72+Math.sin(i*2)*.018),2.88-i*.17,-.02],[.16,.14,.19],16);
    }
    sphere(c.accent,[side*.74,2.93,.02],[.16,.067,.18],16);
  });
  const head=sphere(skin,[0,headY,0],[headX,headH,.60],40);
  head.name='Head';
  [-1,1].forEach(side=> {
    sphere(skin,[side*(headX-.005),2.72,0],[.155,.21,.145],20);
    sphere('#c68a75',[side*(headX+.045),2.72,.112],[.06,.11,.027],16);
    sphere('#d9897e',[side*.45,2.54,.473],[.13,.065,.019],20);
    if(c.earrings) sphere(c.accent,[side*(headX+.01),2.53,.07],[.065,.065,.05],16,.33);
  });
  sphere(skin,[0,2.66,.59],[c.noseSize,.13,.135],24);
  const spacing=c.eyeSpacing;
  [-1,1].forEach(side=> {
    const x=side*spacing, closed=expression==='laugh'||expression==='sleepy'||(expression==='wink'&&side===1);
    if(closed) {
      const y=2.86;
      line([[x-.09,y,.574],[x,y+(expression==='sleepy'?-.035:.065),.608],[x+.09,y,.574]],dark,.022);
    } else {
      const eh=expression==='surprised'?.15:.119;
      sphere('#fffaf1',[x,2.86,.548],[.102,eh,.061],24,.45);
      sphere(dark,[x+.009,2.855,.604],[.052,eh*.75,.035],20,.33);
      sphere('#ffffff',[x+.023,2.89,.635],[.017,.024,.01],12,.3);
    }
    const inner=x-side*.10, outer=x+side*.105;
    const browY=expression==='surprised'?3.15:3.08;
    const innerY=expression==='angry'?browY-.06:expression==='sad'?browY+.06:browY;
    const outerY=expression==='angry'?browY+.025:expression==='sad'?browY-.025:browY;
    line([[inner,innerY,.553],[x,browY+.035,.575],[outer,outerY,.547]],c.hair,.027);
  });
  const mouthZ=.539, mouthY=2.40;
  if(['happy','laugh','surprised','sleepy'].includes(expression)) {
    const width=expression==='surprised'?.10:expression==='sleepy'?.065:expression==='laugh'?.215:.18;
    const height=expression==='surprised'?.145:expression==='sleepy'?.045:expression==='laugh'?.15:.11;
    sphere('#6d3736',[0,mouthY,mouthZ],[width,height,.027],28);
    if(expression==='happy'||expression==='laugh') {
      sphere('#fffaf1',[0,mouthY+height*.48,mouthZ+.021],[width*.82,height*.24,.012],20);
      sphere('#dd8288',[0,mouthY-height*.64,mouthZ+.018],[width*.57,height*.28,.012],20);
    }
  } else {
    const dy=['sad','angry'].includes(expression)?.047:-.055;
    line([[-.13,mouthY,mouthZ],[0,mouthY+dy,mouthZ+.02],[.13,mouthY+(expression==='wink'?.02:0),mouthZ]],'#92594f',.018);
  }
  if(expression==='sad') {
    const tear=sphere('#79bfda',[spacing+.10,2.57,.516],[.038,.09,.025],20,.25);tear.rotation.z=-.13;
  }
  if(c.freckles) [-1,1].forEach(side=> {
    [[.39,2.57],[.48,2.60],[.47,2.51]].forEach(([x,y])=>sphere('#a56f56',[side*x,y,.49],[.013,.013,.01],8));
  });
  if(c.age>=50) {
    const wrinkle='#bc8d77';
    [-1,1].forEach(side=>line([[side*.46,2.87,.47],[side*.51,2.85,.44],[side*.54,2.84,.41]],wrinkle,.007));
    line([[-.16,3.17,.51],[0,3.18,.53],[.16,3.17,.51]],wrinkle,.006);
  }
  if(c.beard) {
    // Small individual tufts follow the lower face instead of hiding the mouth.
    for(let i=0;i<9;i++) {
      const a=-1.1+i/8*2.2;
      sphere(c.hair,[Math.sin(a)*.36,2.19+Math.abs(Math.sin(a))*.16,.38],[.12,.10,.08],14);
    }
  }
  // A cropped upper cap with sculpted locks gives each hairstyle its silhouette.
  const cap=mesh(new THREE.SphereGeometry(1,32,16,0,Math.PI*2,0,1.12),c.hair,[0,headY,0],[headX+.035,headH+.045,.645]);
  cap.name='Hair cap';
  const lock=(x,y,z,s,rz=0)=> {const l=sphere(c.hair,[x,y,z],s,22);l.rotation.z=rz;return l;};
  if(c.hairStyle==='curls') {
    for(let i=0;i<9;i++) {
      const a=(i/8-.5)*2.5;
      lock(Math.sin(a)*.61,3.32+Math.cos(a)*.17,.30+Math.cos(a)*.19,[.20,.19,.19]);
    }
  } else if(c.hairStyle==='spikes') {
    for(let i=0;i<5;i++) {
      const spike=mesh(new THREE.ConeGeometry(.19,.40,10),c.hair,[(i-2)*.24,3.55+Math.sin(i)*.06,.20]);
      spike.rotation.z=(2-i)*.16;
    }
  } else if(c.hairStyle==='crop'||c.hairStyle==='bob') {
    for(let i=0;i<5;i++)lock((i-2)*.22,3.25+Math.abs(i-2)*.025,.48-Math.abs(i-2)*.045,[.16,.16,.16]);
  } else if(c.hairStyle==='part') {
    lock(-.24,3.36,.39,[.32,.19,.22],.27);lock(.28,3.34,.38,[.28,.17,.22],-.24);
  } else {
    lock(-.19,3.35,.42,[.44,.23,.22],-.28);lock(.26,3.35,.37,[.30,.19,.22],.12);
    if(c.hairStyle==='wave')lock(-.35,3.49,.26,[.29,.24,.24],-.35);
  }
  [-1,1].forEach(side=>lock(side*(headX-.025),3.10,.09,[.09,.23,.35],0));
  if(c.glasses) {
    [-1,1].forEach(side=> {
      const frame=mesh(new THREE.TorusGeometry(.16,.014,8,40),c.age>55?'#8b704e':'#454744',[side*spacing,2.86,.632]);
      frame.scale.set(1,.88,1);
      line([[side*(spacing+.16),2.87,.628],[side*.65,2.88,.37],[side*.72,2.81,.06]],'#454744',.013);
    });
    line([[-spacing+.16,2.89,.637],[0,2.92,.665],[spacing-.16,2.89,.637]],'#454744',.013);
  }
  return group;
}

export function disposeCharacter(model) {
  const materials=new Set();
  model.traverse(o=> {if(o.isMesh){o.geometry.dispose();if(Array.isArray(o.material))o.material.forEach(m=>materials.add(m));else materials.add(o.material);}});
  materials.forEach(m=>m.dispose());
}
