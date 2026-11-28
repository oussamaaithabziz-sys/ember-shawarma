import * as THREE from './vendor/three.module.min.js';

const host = document.querySelector('#food-stage');
const journey = document.querySelector('#story');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const captureMode = new URLSearchParams(location.search).has('capture');
const clamp = THREE.MathUtils.clamp;
const mix = THREE.MathUtils.lerp;
const ease = (a,b,x) => {const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t)};
let renderer;
try {
 renderer = new THREE.WebGLRenderer({alpha:true,antialias:true,powerPreference:'high-performance'});
} catch {
 document.body.classList.add('scene-fallback');
}
if(renderer) init();

async function init(){
 renderer.setPixelRatio(Math.min(devicePixelRatio,1.7));
 renderer.setClearColor(0x000000,0);
 renderer.outputColorSpace=THREE.SRGBColorSpace;
 renderer.toneMapping=THREE.ACESFilmicToneMapping;
 renderer.toneMappingExposure=.87;
 host.appendChild(renderer.domElement);
 renderer.domElement.setAttribute('aria-hidden','true');
 const scene=new THREE.Scene();
 const camera=new THREE.PerspectiveCamera(33,1,.1,40);
 camera.position.set(0,.3,9.4);
 camera.lookAt(0,.1,0);
 scene.add(new THREE.HemisphereLight(0xffe8cc,0x171a28,1.1));
 const key=new THREE.DirectionalLight(0xffefdd,2.7);key.position.set(-3,4,5);scene.add(key);
 const rim=new THREE.DirectionalLight(0xffa24b,3);rim.position.set(3,2,-2);scene.add(rim);
 const fill=new THREE.DirectionalLight(0xe2eaff,.7);fill.position.set(-3,-1,2);scene.add(fill);
 const fire=new THREE.PointLight(0xff7430,7,8);fire.position.set(1,-1,1);scene.add(fire);
 const loader=new THREE.TextureLoader();
 let meat,bread,filling;
 try{[meat,bread,filling]=await Promise.all([loader.loadAsync('assets/meat-texture.webp'),loader.loadAsync('assets/bread-texture.webp'),loader.loadAsync('assets/filling.webp')])}catch{document.body.classList.add('scene-fallback');renderer.dispose();return}
 for(const texture of [meat,bread,filling]){texture.colorSpace=THREE.SRGBColorSpace;texture.wrapS=texture.wrapT=THREE.RepeatWrapping;texture.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy())}
 meat.repeat.set(1.8,2.4);
 const roastMat=new THREE.MeshStandardMaterial({map:meat,bumpMap:meat,bumpScale:.035,roughness:.67,metalness:0});
 const metal=new THREE.MeshStandardMaterial({color:0xaaa9a3,roughness:.28,metalness:.85});
 const copper=new THREE.MeshStandardMaterial({color:0xa9653c,roughness:.42,metalness:.72});
 const roast=new THREE.Group();scene.add(roast);
 const coneGroup=new THREE.Group();roast.add(coneGroup);
 // A continuous irregular surface with ridges matching the thin stacked meat layers.
 const points=[];
 for(let i=0;i<=190;i++){const t=i/190;const bulge=Math.sin(t*Math.PI)*.13;const radius=.27+t*.41+bulge;const ridge=Math.sin(i*2.35)*.019+Math.sin(i*.73)*.012;points.push(new THREE.Vector2(radius+ridge,-1.45+t*3.15))}
 const geometry=new THREE.LatheGeometry(points,100);
 const pos=geometry.attributes.position;
 for(let i=0;i<pos.count;i++){const x=pos.getX(i),y=pos.getY(i),z=pos.getZ(i);const theta=Math.atan2(z,x);const wobble=1+.027*Math.sin(theta*9+y*24)+.018*Math.sin(theta*17-y*41)+.012*Math.sin(theta*29+y*57);pos.setXYZ(i,x*wobble,y+.012*Math.sin(theta*11+y*31),z*wobble)}
 geometry.computeVertexNormals();
 const cone=new THREE.Mesh(geometry,roastMat);coneGroup.add(cone);
 const top=new THREE.Mesh(new THREE.CylinderGeometry(.73,.73,.07,64),roastMat);top.position.y=1.7;coneGroup.add(top);
 const pole=new THREE.Mesh(new THREE.CylinderGeometry(.026,.026,4.5,16),metal);pole.position.y=.12;roast.add(pole);
 const tip=new THREE.Mesh(new THREE.ConeGeometry(.027,.21,12),metal);tip.position.y=2.48;roast.add(tip);
 const tray=new THREE.Mesh(new THREE.CylinderGeometry(1.38,1.30,.055,96),copper);tray.position.y=-1.9;roast.add(tray);
 const lip=new THREE.Mesh(new THREE.TorusGeometry(1.36,.025,8,96),copper);lip.rotation.x=Math.PI/2;lip.position.y=-1.87;roast.add(lip);
 const foot=new THREE.Mesh(new THREE.CylinderGeometry(.15,.22,.13,24),metal);foot.position.y=-1.81;roast.add(foot);
 const grill=new THREE.Group();roast.add(grill);grill.position.set(.8,.2,-.85);grill.rotation.y=-.24;
 const frameMat=new THREE.MeshStandardMaterial({color:0x302321,roughness:.6,metalness:.7});
 const back=new THREE.Mesh(new THREE.BoxGeometry(1.48,2.88,.12),frameMat);grill.add(back);
 const panel=new THREE.Mesh(new THREE.PlaneGeometry(1.32,2.68),new THREE.MeshStandardMaterial({color:0xffb347,emissive:0xff8c26,emissiveIntensity:1.6,roughness:1}));panel.position.z=.07;grill.add(panel);
 const wireMat=new THREE.MeshBasicMaterial({color:0x6a361c});
 for(let i=0;i<20;i++){const w=new THREE.Mesh(new THREE.BoxGeometry(.012,2.7,.015),wireMat);w.position.set(-.64+i*.067,0,.09);grill.add(w)}
 for(let i=0;i<39;i++){const w=new THREE.Mesh(new THREE.BoxGeometry(1.34,.012,.015),wireMat);w.position.set(0,-1.31+i*.069,.095);grill.add(w)}
 // Loose roasted shavings: instanced geometry keeps the animated sequence lightweight.
 let seed=149;const random=()=>{seed=(seed*16807)%2147483647;return(seed-1)/2147483646};
 const shardGeo=new THREE.SphereGeometry(1,7,4);
 const bits=new THREE.InstancedMesh(shardGeo,roastMat,90);roast.add(bits);
 const dummy=new THREE.Object3D();
 const flakes=Array.from({length:90},()=>({a:random()*Math.PI*2,r:.18+random()*1.05,s:.025+random()*.045,z:random(),spin:random()*5}));
 const knife=new THREE.Group();roast.add(knife);
 const blade=new THREE.Mesh(new THREE.BoxGeometry(.18,1.55,.018),new THREE.MeshStandardMaterial({color:0xd4e0e7,metalness:.9,roughness:.15}));knife.add(blade);
 const handle=new THREE.Mesh(new THREE.CylinderGeometry(.055,.045,.46,12),new THREE.MeshStandardMaterial({color:0x211b18,roughness:.8}));handle.position.y=.98;knife.add(handle);
 knife.rotation.z=-.14;
 // Three toasted sections form a whole wrap, then separate to expose the filling.
 const wrap=new THREE.Group();scene.add(wrap);
 const tortilla=new THREE.MeshStandardMaterial({map:bread,bumpMap:bread,bumpScale:.016,roughness:.9,side:THREE.DoubleSide});
 const fillingMat=new THREE.MeshStandardMaterial({map:filling,bumpMap:filling,bumpScale:.025,roughness:.8});
 const sections=[];
 for(let k=0;k<3;k++){
  const part=new THREE.Group();wrap.add(part);sections.push(part);
  const shellGeometry=new THREE.CylinderGeometry(.34,.32,1.01,64,12,true);
  const shellPosition=shellGeometry.attributes.position;
  for(let n=0;n<shellPosition.count;n++){const x=shellPosition.getX(n),y=shellPosition.getY(n),z=shellPosition.getZ(n);const a=Math.atan2(z,x);const r=1+.025*Math.sin(a*7+y*14)+.012*Math.cos(a*13-y*19);shellPosition.setXYZ(n,x*r,y,z*r)}
  shellGeometry.computeVertexNormals();
  const shell=new THREE.Mesh(shellGeometry,tortilla);shell.rotation.z=Math.PI/2;part.add(shell);
  for(const side of [-1,1]){
   const disk=new THREE.Mesh(new THREE.CircleGeometry(side<0?.34:.32,64),fillingMat);disk.rotation.y=side*Math.PI/2;disk.position.x=side*.505;part.add(disk);
  }
 }
 const emberCount=55;const embers=new THREE.BufferGeometry();const emberPositions=new Float32Array(emberCount*3);
 for(let i=0;i<emberCount;i++){emberPositions[i*3]=(random()-.5)*7;emberPositions[i*3+1]=(random()-.5)*5;emberPositions[i*3+2]=-1-random()*2}embers.setAttribute('position',new THREE.BufferAttribute(emberPositions,3));
 scene.add(new THREE.Points(embers,new THREE.PointsMaterial({color:0xd87a38,size:.014,transparent:true,opacity:.65})));
 document.body.classList.add('scene-ready');
 const texts=[...document.querySelectorAll('.scene-copy')];
 const dots=[...document.querySelectorAll('.chapter-nav button')];
 let progress=0,target=0,raf=0,visible=true,last=0;
 function measure(){const r=journey.getBoundingClientRect();target=clamp(-r.top/(journey.offsetHeight-innerHeight),0,1)}
 function resize(){const w=host.clientWidth,h=host.clientHeight;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();measure();renderOnce()}
 function draw(p,time){
  const mobile=innerWidth<700;
  const lift=ease(.43,.65,p),cut=ease(.2,.42,p),split=ease(.78,.94,p);
  roast.visible=lift<1;wrap.visible=lift>0;
  roast.position.set(mobile?.15:1.6,mix(0,5,lift),0);
  roast.scale.setScalar(mobile?.76:1+cut*.07);
  coneGroup.rotation.y=(reduced.matches||captureMode?0:time*.12)+p*2.7;
  grill.rotation.y=-.24+Math.sin(p*2)*.1;
  knife.visible=p>.19&&p<.49;
  knife.position.set(.73,1.2-cut*2.3,.5);
  for(let i=0;i<flakes.length;i++){
   const f=flakes[i];let x=Math.cos(f.a)*f.r,y=-1.84,z=Math.sin(f.a)*f.r;
   if(i<45&&p>.23&&p<.52){const t=(p*10+f.z)%1;x=.5+f.z*.35;y=1.1-t*3;z=.5+Math.sin(f.a)*t*.75}
   dummy.position.set(x,y,z);dummy.scale.set(f.s*1.7,f.s*.3,f.s);dummy.rotation.set(f.spin,p*5+f.a,f.a);dummy.updateMatrix();bits.setMatrixAt(i,dummy.matrix)
  }bits.instanceMatrix.needsUpdate=true;
  wrap.position.set(mobile?0:1.4,mix(-4.5,-.1,lift),.4);
  wrap.scale.setScalar(mobile?.92:1.25);
  wrap.rotation.set(.25, mix(-.2,.3,split),mix(-.25,.02,split));
  sections.forEach((part,i)=>{part.position.set((i-1)*(1.02+split*.31),Math.sin(i*2)*split*.09,0);part.rotation.y=(i-1)*split*.13});
  const chapter=p<.18?0:p<.51?1:p<.78?2:3;
  texts.forEach((el,i)=>{el.classList.toggle('active',i===chapter);el.inert=i!==chapter;el.setAttribute('aria-hidden',String(i!==chapter))});
  dots.forEach((el,i)=>{el.classList.toggle('active',i===chapter);el.setAttribute('aria-current',i===chapter?'step':'false')});
  journey.dataset.chapter=String(chapter);
  renderer.render(scene,camera);
 }
 function tick(now){raf=0;if(!visible||document.hidden)return;const delta=Math.min(50,now-last);last=now;progress+= (target-progress)*(1-Math.exp(-delta/90));if(reduced.matches)progress=target;draw(progress,now/1000);if(!reduced.matches)raf=requestAnimationFrame(tick)}
 function renderOnce(){draw(reduced.matches?target:progress,performance.now()/1000);if(!raf&&!reduced.matches&&visible&&!document.hidden)raf=requestAnimationFrame(tick)}
 addEventListener('scroll',()=>{measure();if(reduced.matches)renderOnce()},{passive:true});
 addEventListener('resize',resize);
 reduced.addEventListener('change',()=>{if(raf)cancelAnimationFrame(raf);raf=0;renderOnce()});
 document.addEventListener('visibilitychange',renderOnce);
 new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;if(visible)renderOnce()},{rootMargin:'100px'}).observe(journey);
 dots.forEach((el,i)=>el.addEventListener('click',()=>{const p=[0,.3,.65,.9][i];scrollTo({top:journey.offsetTop+p*(journey.offsetHeight-innerHeight),behavior:reduced.matches?'instant':'smooth'})}));
 renderer.domElement.addEventListener('webglcontextlost',e=>{e.preventDefault();document.body.classList.remove('scene-ready');document.body.classList.add('scene-fallback');if(raf)cancelAnimationFrame(raf)});
 resize();
}

