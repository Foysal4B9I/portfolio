import * as T from 'three';
import { EffectComposer } from '../vendor/three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from '../vendor/three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from '../vendor/three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from '../vendor/three/addons/postprocessing/OutputPass.js';
import { ShaderPass } from '../vendor/three/addons/postprocessing/ShaderPass.js';
// Original procedural floating CPU package. Local Three.js r170; no models or textures.
export function initScene(){
const canvas=document.getElementById('cloud-scene'),reduced=matchMedia('(prefers-reduced-motion: reduce)'),touch=matchMedia('(pointer: coarse)');let renderer,composer,baseTarget,bloom,alphaPass,frame=0,dead=false,last=0,time=0,p=0;const owned=new Set(),listeners=[];const own=x=>(owned.add(x),x),on=(o,k,f)=>{o.addEventListener(k,f);listeners.push(()=>o.removeEventListener(k,f));};
function dispose(){if(dead)return;dead=true;cancelAnimationFrame(frame);listeners.forEach(f=>f());owned.forEach(x=>x.dispose());composer?.dispose();baseTarget?.dispose();bloom?.dispose();alphaPass?.dispose();renderer?.dispose();canvas.hidden=true;document.documentElement.classList.remove('scene-ready');}
try{const context=canvas.getContext('webgl2',{alpha:true,antialias:true});if(!context)return;renderer=new T.WebGLRenderer({canvas,context,alpha:true,antialias:true});renderer.setClearColor(0,0);renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.2;renderer.outputColorSpace=T.SRGBColorSpace;
const scene=new T.Scene();scene.fog=new T.FogExp2(0x101b2a,.028);const camera=new T.PerspectiveCamera(46,1,.1,100);const accent=new T.Color(getComputedStyle(document.documentElement).getPropertyValue('--accent').trim()||'#3d6bff');
const tower=new T.Group();tower.rotation.z=-.045;scene.add(tower);const black=own(new T.MeshPhysicalMaterial({color:0x111722,metalness:.9,roughness:.25,clearcoat:1})),edge=own(new T.MeshStandardMaterial({color:accent,emissive:accent,emissiveIntensity:2}));
// Extruded rounded rectangles create real rounded edges without model downloads.
function rounded(w,h,r,depth=.35){const s=new T.Shape();s.moveTo(-w/2+r,-h/2);s.lineTo(w/2-r,-h/2);s.quadraticCurveTo(w/2,-h/2,w/2,-h/2+r);s.lineTo(w/2,h/2-r);s.quadraticCurveTo(w/2,h/2,w/2-r,h/2);s.lineTo(-w/2+r,h/2);s.quadraticCurveTo(-w/2,h/2,-w/2,h/2-r);s.lineTo(-w/2,-h/2+r);s.quadraticCurveTo(-w/2,-h/2,-w/2+r,-h/2);const g=own(new T.ExtrudeGeometry(s,{depth,bevelEnabled:true,bevelSize:.045,bevelThickness:.045,bevelSegments:2,steps:1,curveSegments:5}));g.translate(0,0,-depth/2);return g;}
// CPU package: ceramic substrate, brushed-metal lid, exposed silicon and pins.
const metal=own(new T.MeshPhysicalMaterial({color:0x8d9eaf,metalness:.8,roughness:.32,clearcoat:.5}));
const substrate=own(new T.MeshStandardMaterial({color:0x122b38,metalness:.55,roughness:.48}));
const silicon=own(new T.MeshPhysicalMaterial({color:0x102543,metalness:.65,roughness:.2,clearcoat:1}));
function plate(w,h,z,material,depth=.2){const m=new T.Mesh(rounded(w,h,.13,depth),material);m.position.z=z;tower.add(m);return m;}
plate(4.3,4.3,0,substrate,.32);plate(3.9,3.9,.21,metal,.18);
plate(3.52,3.52,.33,black,.12);plate(2.45,2.45,.43,edge,.07);plate(2.36,2.36,.48,silicon,.09);
// Four precision pin banks make the silhouette immediately recognizable as a CPU.
const pinGeometry=own(new T.BoxGeometry(.12,.48,.13));
for(let side=0;side<4;side++)for(let i=0;i<15;i++){
 const pin=new T.Mesh(pinGeometry,metal);const a=(i-7)*.255;
 if(side<2){pin.position.set(a,side===0?2.3:-2.3,-.02);}else{pin.position.set(side===2?2.3:-2.3,a,-.02);pin.rotation.z=Math.PI/2;}tower.add(pin);
}
// Parallel die cores and fine circuit paths; no external textures or logos.
const coreGeometry=own(new T.BoxGeometry(.4,.4,.025));
for(let row=0;row<4;row++)for(let col=0;col<4;col++){
 const m=new T.Mesh(coreGeometry,(row+col)%5===0?edge:metal);m.position.set((col-1.5)*.51,(row-1.5)*.51,.62);tower.add(m);
}
const traceMaterial=own(new T.LineBasicMaterial({color:accent,transparent:true,opacity:.8}));
for(let side=0;side<4;side++)for(let i=0;i<9;i++){
 const a=(i-4)*.3;const points=[new T.Vector3(a,1.24,.45),new T.Vector3(a,1.43,.45),new T.Vector3(a+.08,1.52,.45),new T.Vector3(a+.08,1.73,.45)];
 const line=new T.Line(own(new T.BufferGeometry().setFromPoints(points)),traceMaterial);line.rotation.z=side*Math.PI/2;tower.add(line);
}
const screwGeometry=own(new T.CylinderGeometry(.065,.065,.035,12));
for(const x of [-1.8,1.8])for(const y of [-1.8,1.8]){const m=new T.Mesh(screwGeometry,black);m.rotation.x=Math.PI/2;m.position.set(x,y,.32);tower.add(m);}
tower.rotation.x=.12;tower.rotation.z=-.12;
scene.add(new T.HemisphereLight(0xa8c3eb,0x05080d,2));const rim=new T.DirectionalLight(0xbed8ff,5);rim.position.set(-5,5,-3);scene.add(rim);const key=new T.DirectionalLight(0xdce6f5,3);key.position.set(4,3,6);scene.add(key);const back=new T.PointLight(accent,65,20);back.position.set(0,2,-4);scene.add(back);const warm=new T.PointLight(0xff6128,0,13);warm.position.set(3,0,3);scene.add(warm);
let seed=82;const rand=()=>{seed=(1664525*seed+1013904223)>>>0;return seed/4294967296;};const debris=[];const rock=own(new T.IcosahedronGeometry(.4,0)),cube=own(new T.BoxGeometry(.4,.4,.4));for(let i=0;i<28;i++){const m=new T.Mesh(i%3?cube:rock,own(black.clone()));m.position.set((rand()-.5)*19,(rand()-.5)*12,(rand()-.5)*18);m.rotation.set(rand()*3,rand()*3,0);m.scale.setScalar(.3+rand());scene.add(m);m.material.transparent=true;m.material.depthWrite=false;debris.push({m,y:m.position.y,phase:rand()*6,scale:m.scale.x});}
// Soft procedural cloud texture. Sprites provide restrained bloom-like glow.
const texCanvas=document.createElement('canvas');texCanvas.width=texCanvas.height=128;const ctx=texCanvas.getContext('2d');for(let i=0;i<45;i++){const x=20+rand()*88,y=20+rand()*88,r=18+rand()*28,g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'rgba(155,178,210,.045)');g.addColorStop(1,'rgba(155,178,210,0)');ctx.fillStyle=g;ctx.fillRect(0,0,128,128);}const texture=own(new T.CanvasTexture(texCanvas)),cloudMat=own(new T.SpriteMaterial({map:texture,transparent:true,opacity:.4,depthWrite:false,color:0x7593b7}));const clouds=[];for(let i=0;i<18;i++){const s=new T.Sprite(cloudMat);s.position.set((rand()-.5)*26,-3.5+rand(),(rand()-.5)*20);s.scale.set(15,4,1);scene.add(s);clouds.push(s);}
const glowMat=own(new T.SpriteMaterial({map:texture,color:accent,transparent:true,opacity:.5,blending:T.AdditiveBlending,depthWrite:false}));const glow=new T.Sprite(glowMat);glow.position.set(0,0,-1);glow.scale.set(6,6,1);scene.add(glow);
const ground=new T.Mesh(own(new T.PlaneGeometry(100,100)),own(new T.MeshPhysicalMaterial({color:0x0a1421,metalness:.8,roughness:.25,transparent:true,opacity:.55})));ground.rotation.x=-Math.PI/2;ground.position.y=-3.65;scene.add(ground);
const beam=new T.Mesh(own(new T.ConeGeometry(2.8,15,24,1,true)),own(new T.MeshBasicMaterial({color:0x8caeff,transparent:true,opacity:.025,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide})));beam.position.set(-3,3,-3);beam.rotation.z=-.7;scene.add(beam);
// Preserve original scene alpha so bloom never covers the DOM headline with black.
if(innerWidth>=760&&!touch.matches){
baseTarget=new T.WebGLRenderTarget(innerWidth,innerHeight);
composer=new EffectComposer(renderer);composer.addPass(new RenderPass(scene,camera));
bloom=new UnrealBloomPass(new T.Vector2(innerWidth,innerHeight),.18,.35,.8);composer.addPass(bloom);
const output=new OutputPass();composer.addPass(output);owned.add(output);
alphaPass=new ShaderPass({uniforms:{tDiffuse:{value:null},baseTexture:{value:null}},vertexShader:'varying vec2 vUv; void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}',fragmentShader:'uniform sampler2D tDiffuse; uniform sampler2D baseTexture; varying vec2 vUv; void main(){vec4 c=texture2D(tDiffuse,vUv);float a=texture2D(baseTexture,vUv).a;float glow=dot(c.rgb,vec3(.2126,.7152,.0722));gl_FragColor=vec4(c.rgb,max(a,min(.25,glow)));}'});alphaPass.uniforms.baseTexture.value=baseTarget.texture;composer.addPass(alphaPass);
}
// Section-aligned wide, low dolly, seam macro, orbit, closing-wide shots.
const path=new T.CatmullRomCurve3([[4.5,1.4,14],[-4,-1.2,12],[2.8,.8,8.5],[6,3,13],[-5,2.5,15]].map(v=>new T.Vector3(...v)));const targets=new T.CatmullRomCurve3([[0,0,0],[0,-1.6,0],[.4,.1,.5],[0,0,0],[0,0,0]].map(v=>new T.Vector3(...v)));const pos=new T.Vector3(),look=new T.Vector3();let targetP=0,anchors=[];
// A conservative CPU envelope keeps at least 82% of each headline glyph's
// vertical extent unobstructed, including between camera waypoints.
const envelope=[];for(const x of [-2.6,2.6])for(const y of [-2.6,2.6])for(const z of [-.3,.8])envelope.push(new T.Vector3(x,y,z));
const projected=new T.Vector3(),cameraPoint=new T.Vector3();
function composeFrame(){
 camera.clearViewOffset();camera.updateMatrixWorld();tower.updateMatrixWorld(true);
 let left=Infinity,right=-Infinity,top=Infinity;
 for(const corner of envelope){projected.copy(corner).applyMatrix4(tower.matrixWorld).project(camera);const x=(projected.x+1)*innerWidth/2,y=(1-projected.y)*innerHeight/2;left=Math.min(left,x);right=Math.max(right,x);top=Math.min(top,y);}
 const word=document.getElementById('scene-headline').getBoundingClientRect();
 const centerX=innerWidth*(innerWidth<760?.79:.74);
 const shiftX=centerX-(left+right)/2;
 const shiftY=Math.max(0,word.bottom-word.height*.18-top);
 camera.setViewOffset(innerWidth,innerHeight,-shiftX,-shiftY,innerWidth,innerHeight);camera.updateMatrixWorld();
 // Fade continuously before debris enters copy/headline zones. No position jumps.
 const zones=[...document.querySelectorAll('.section-content,#scene-headline')].map(el=>el.getBoundingClientRect()).filter(r=>r.bottom>=0&&r.top<=innerHeight);
 for(const d of debris){
  cameraPoint.copy(d.m.position).applyMatrix4(camera.matrixWorldInverse);
  const depth=-cameraPoint.z,viewHeight=2*Math.max(.1,depth)*Math.tan(T.MathUtils.degToRad(camera.fov/2));
  d.m.scale.setScalar(Math.min(d.scale,viewHeight*.075/.8));
  projected.copy(d.m.position).project(camera);
  const x=(projected.x+1)*innerWidth/2,y=(1-projected.y)*innerHeight/2;
  const radius=.4*d.m.scale.x/viewHeight*innerHeight;
  let visibility=depth>.5?1:0;
  for(const r of zones){
   const dx=Math.max(r.left-x,0,x-r.right),dy=Math.max(r.top-y,0,y-r.bottom);
   visibility=Math.min(visibility,T.MathUtils.smoothstep(Math.hypot(dx,dy),radius+32,radius+150));
  }
  d.m.material.opacity=.65*visibility;
 }
}
function scroll(){const y=scrollY;let i=0;while(i<3&&y>anchors[i+1])i++;targetP=T.MathUtils.clamp((i+(y-anchors[i])/Math.max(1,anchors[i+1]-anchors[i]))/4,0,1);}
function resize(){const mobile=innerWidth<760||touch.matches;renderer.setPixelRatio(Math.min(devicePixelRatio||1,mobile?1.25:2));renderer.setSize(innerWidth,innerHeight);composer?.setPixelRatio(renderer.getPixelRatio());composer?.setSize(innerWidth,innerHeight);baseTarget?.setSize(innerWidth*renderer.getPixelRatio(),innerHeight*renderer.getPixelRatio());camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();const max=document.documentElement.scrollHeight-innerHeight;anchors=[...document.querySelectorAll('[data-stop]')].map((s,i)=>i===0?0:i===4?max:Math.min(max,s.offsetTop-s.offsetHeight*.05));debris.forEach((d,i)=>d.m.visible=!mobile||i<12);clouds.forEach((c,i)=>c.visible=!mobile||i<8);scroll();request();}
function request(){if(!dead&&!document.hidden&&!frame)frame=requestAnimationFrame(render);}
function render(now){frame=0;if(dead||document.hidden)return;try{const dt=last?Math.min(.05,(now-last)/1000):1/60;last=now;p+=(targetP-p)*(1-Math.exp(-4.5*dt));if(!reduced.matches)time+=dt;const t=reduced.matches?0:p;path.getPoint(t,pos);targets.getPoint(t,look);camera.position.copy(pos);if(camera.aspect<.8)camera.position.multiplyScalar(1.3);camera.lookAt(look);camera.rotateZ(reduced.matches?0:Math.sin(t*Math.PI*2)*.035);tower.rotation.y=reduced.matches?-.3:-.3+Math.sin(time*.12)*.12;edge.emissiveIntensity=reduced.matches?1.6:1.7+Math.sin(time*1.4)*.25;debris.forEach(d=>{if(!reduced.matches){d.m.position.y=d.y+Math.sin(time*.22+d.phase)*.25;d.m.rotation.y+=dt*.025;}});composeFrame();beam.rotation.z=-.7+Math.sin(t*Math.PI)*.8;warm.intensity=reduced.matches?0:Math.max(0,1-Math.abs(t-.64)/.018)*25;clouds.forEach((cloud,i)=>{if(!reduced.matches)cloud.position.x+=Math.sin(time*.07+i)*dt*.035;});if(composer&&innerWidth>=760&&!touch.matches){renderer.setRenderTarget(baseTarget);renderer.render(scene,camera);renderer.setRenderTarget(null);composer.render();}else renderer.render(scene,camera);canvas.hidden=false;document.documentElement.classList.add('scene-ready');if(!reduced.matches)request();}catch{dispose();}}
on(window,'scroll',scroll);on(window,'resize',resize);on(reduced,'change',()=>{last=0;request();});on(document,'visibilitychange',()=>{cancelAnimationFrame(frame);frame=0;last=0;request();});on(canvas,'webglcontextlost',e=>{e.preventDefault();dispose();});on(window,'pagehide',()=>{dispose();window.addEventListener('pageshow',e=>{if(e.persisted)initScene();},{once:true});});resize();p=targetP;
}catch{dispose();}return dispose;
}
