// @ts-nocheck
import React,{useLayoutEffect,useRef} from 'react';import * as THREE from 'three';import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import {theme as H} from './theme';import {mv,lerp,useV} from './lib';import {T,IN,EX,START,TIPS} from './time';
const C=H.colors,rnd=(()=>{let s=11;return()=>(s=(s*16807)%2147483647)/2147483647})();
const cvs=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t};
// one bundle = 100 riyals: 11 already in the box, 19 come in, 13 go out
const slabs=[];for(let i=0;i<START;i++)slabs.push({in:-9});IN.forEach(p=>{for(let i=0;i<p.k;i++)slabs.push({in:p.d+i*.075})});
let top=slabs.length-1;EX.forEach(e=>{for(let i=0;i<e.k;i++)slabs[top--].out={t:e.t+i*.06,d:e===EX[0]?1:-1}});
const W=3.5,D=2.3,Hh=2.0;
slabs.forEach((s,i)=>{const L=Math.floor(i/6),k=i%6;s.p=[(k%2-.5)*1.66+(rnd()-.5)*.05,.31+L*.27,(Math.floor(k/2)-1)*.735+(rnd()-.5)*.02];s.r=(rnd()-.5)*.045;s.q=[(rnd()-.5)*2,(rnd()-.5)*2,(rnd()-.5)*2]});
export const impacts=[T.prev+1.05,...IN.map(p=>p.d+.42),T.hit];
const coins=[];const add=(t,n,pow)=>{for(let i=0;i<n;i++){const a=rnd()*6.283,v=pow*(.45+rnd()*.75);coins.push({t:t+rnd()*.12,x:(rnd()-.5)*2,z:(rnd()-.5)*1.2,vx:Math.cos(a)*v*.55,vz:Math.sin(a)*v*.42+.8,vy:4.2+rnd()*pow*1.5,s:[rnd()*14,rnd()*14],y0:Hh})}};
add(T.prev+1.05,8,2);IN.forEach(p=>add(p.d+.42,Math.round(p.k*.9)+3,2));add(T.hit,110,4.2);TIPS.forEach(t=>add(t.tb+.1,12,2.4));
for(let i=0;i<10;i++){const a=rnd()*6.283;coins.push({rest:1,x:Math.cos(a)*(2.5+rnd()*.9),z:Math.sin(a)*1.9+.9,t:-9})}
const G=11;
const build=(cv,im)=>{const r=new THREE.WebGLRenderer({canvas:cv,alpha:true,antialias:true,preserveDrawingBuffer:true});r.setSize(1080,1920,false);r.shadowMap.enabled=true;r.shadowMap.dype=THREE.PCFSoftShadowMap;r.toneMapping=THREE.ACESFilmicToneMapping;r.toneMappingExposure=.92;
 const s=new THREE.Scene(),cam=new THREE.PerspectiveCamera(34,1080/1920,.1,80);s.environment=new THREE.PMREMGenerator(r).fromScene(new RoomEnvironment(),.04).texture;s.environmentIntensity=.75;
 const sun=new THREE.DirectionalLight('#fff0d8',2.9);sun.position.set(-4,10,6);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.radius=6;Object.assign(sun.shadow.camera,{left:-7,right:7,top:7,bottom:-7,far:30});sun.shadow.bias=-.0005;sun.shadow.normalBias=.02;s.add(sun);
 const fl=new THREE.Mesh(new THREE.PlaneGeometry(60,60),new THREE.ShadowMaterial({opacity:.3}));fl.rotation.x=-Math.PI/2;fl.receiveShadow=true;s.add(fl);
 const root=new THREE.Group();s.add(root);
 const gold=new THREE.MeshStandardMaterial({color:'#f2b134',metalness:1,roughness:.24}),wood=new THREE.MeshStandardMaterial({color:'#7d0c15',roughness:.35,metalness:.1});
 const glass=new THREE.MeshStandardMaterial({color:'#dff5ec',transparent:true,opacity:.13,roughness:.04,metalness:.1,depthWrite:false,side:THREE.DoubleSide});
 const bx=(w,h,d,x,y,z,m,p=root,sh=1)=>{const k=new THREE.Mesh(m===glass?new THREE.BoxGeometry(w,h,d):new RoundedBoxGeometry(w,h,d,3,Math.min(w,h,d)*.3),m);k.position.set(x,y,z);k.castShadow=!!sh&&m!==glass;k.receiveShadow=m!==glass;p.add(k);return k};
 const b=.12;bx(W+.34,.24,D+.34,0,.0,0,wood);bx(W+.16,.1,D+.16,0,.13,0,gold);
 for(const x of[-W/2,W/2])for(const z of[-D/2,D/2])bx(b,Hh,b,x,Hh/2+.05,z,gold);for(const z of[-D/2,D/2])bx(W+b,b,b,0,Hh,z,gold);for(const x of[-W/2,W/2])bx(b,b,D+b,x,Hh,0,gold);
 bx(W,Hh,.03,0,Hh/2,D/2,glass);bx(W,Hh,.03,0,Hh/2,-D/2,glass);bx(.03,Hh,D,-W/2,Hh/2,0,glass);bx(.03,Hh,D,W/2,Hh/2,0,glass);
 const lid=new THREE.Group();lid.position.set(0,Hh+.06,-D/2);root.add(lid);bx(W+.22,.2,D+.22,0,.12,D/2,wood,lid);bx(W+.3,.07,D+.3,0,.03,D/2,gold,lid);bx(.7,.1,.2,0,.26,D/2,gold,lid);
 const plate=new THREE.Mesh(new RoundedBoxGeometry(2.3,.62,.08,3,.03),[0,1,2,3,4,5].map(()=>gold));plate.position.set(0,.62,D/2+.09);plate.castShadow=true;root.add(plate);
 const lab=new THREE.Mesh(new THREE.PlaneGeometry(2.16,.5),new THREE.MeshBasicMaterial({toneMapped:false,map:cvs(1296,300,(x,w,h)=>{x.drawImage(im.plate,0,0,w,h)})}));lab.position.set(0,.62,D/2+.135);root.add(lab);
 // Saudi notes and coins taken from the reference picture supplied for this film
 const pic=k=>{const t=new THREE.Texture(im[k]);t.needsUpdate=true;t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=16;return t};
 const EDGE={500:'#3f69a8',100:'#c04a50',50:'#3f9a55'};
 const edge=v=>cvs(256,64,(x,w,h)=>{x.fillStyle='#f3efe6';x.fillRect(0,0,w,h);for(let i=0;i<16;i++){x.fillStyle=i%2?EDGE[v]:'#fff';x.globalAlpha=i%2?.75:.8;x.fillRect(0,i*4,w,2)}x.globalAlpha=1});
 const M={};for(const v of[500,100,50]){const f=k=>new THREE.MeshStandardMaterial({map:pic(k),color:'#d2d2d2',roughness:.9,envMapIntensity:.22}),e=new THREE.MeshStandardMaterial({map:edge(v),color:'#c4c4c4',roughness:.9,envMapIntensity:.25});M[v]=[e,e,f('n'+v+'f'),f('n'+v+'b'),e,e]}
 const MIX=[500,100,50,100,500,500,50,500,100],band=new THREE.MeshStandardMaterial({color:'#f7efdc',roughness:.6,envMapIntensity:.5});
 const sg=new THREE.BoxGeometry(1.58,.24,.71),bg=new THREE.BoxGeometry(.13,.252,.722);
 slabs.forEach((o,i)=>{const g=new THREE.Group(),m=new THREE.Mesh(sg,M[MIX[(i*4+Math.floor(i/6))%9]]),q=new THREE.Mesh(bg,band);q.position.x=-.27;m.castShadow=m.receiveShadow=q.castShadow=true;g.add(m,q);root.add(g);o.g=g});
 const cg=new THREE.CylinderGeometry(.17,.17,.045,28),cap=k=>new THREE.MeshStandardMaterial({color:'#cfcfcf',metalness:.35,roughness:.42,envMapIntensity:.6,map:pic(k)}),silver=new THREE.MeshStandardMaterial({color:'#c9ced4',metalness:1,roughness:.28}),cm2=new THREE.InstancedMesh(cg,[silver,cap('c2'),cap('c2')],coins.length),cm=new THREE.InstancedMesh(cg,[gold,cap('c1'),cap('c1')],coins.length);for(const c of[cm,cm2]){c.castShadow=true;c.frustumCulled=false;s.add(c)};const O=new THREE.Object3D();
 return v=>{
  const open=mv(v,T.qatta-.1,.55,H.ease.fly)*(1-mv(v,T.rem-.1,.45,H.ease.fly))+mv(v,T.hit-.04,.4,H.ease.out);lid.rotation.x=-open*2.75;
  slabs.forEach(o=>{const g=o.g;let[x,y,z]=o.p,rx=0,ry=o.r,rz=0,vis=true;const a=v-o.in;if(a<0)vis=false;else if(a<.9){const f=Math.min(1,a/.4),h=1-f*f;y+=h*6.4;const w=(1-f);rx+=o.q[0]*w*1.4;ry+=o.q[1]*w;rz+=o.q[2]*w*1.2;if(a>.4){const u=(a-.4)/.28;if(u<1)y+=Math.sin(u*Math.PI)*.13}}
   if(o.out){const u=v-o.out.t;if(u>0){const p=Math.min(1,u/.85),e=H.ease.in(p)*.55+p*.45,up=mv(u,0,.42,H.ease.out);y+=up*2.6+e*3.4;x=lerp(x,o.out.d*5.4,H.ease.in(p));z=lerp(z,3.2,p*p);rx+=o.q[0]*p*3;ry+=o.q[1]*p*3;rz+=o.q[2]*p*3;if(p>=1)vis=false}}
   const b=Math.max(0,...[T.prev+1,T.hit].map(t=>v>t&&v<t+.7?Math.sin((v-t)/.7*Math.PI)*.35:0));g.position.set(x,y+b*(.3+y*.3),z);g.rotation.set(rx,ry,rz);g.visible=vis});
  coins.forEach((c,i)=>{let x=c.x,z=c.z,y=.03,rx=0,rz=0,k=1;if(!c.rest){const u=v-c.t;if(u<0)k=.0001;else{const tl=(c.vy+Math.sqrt(c.vy*c.vy+2*G*c.y0))/G,m=Math.min(u,tl);x+=c.vx*m;z+=c.vz*m;y=Math.max(.03,c.y0+c.vy*m-.5*G*m*m);if(u<tl){rx=c.s[0]*u;rz=c.s[1]*u}else{const w=u-tl;if(w<.35)y+=Math.sin(w/.35*Math.PI)*.22;if(Math.abs(x)<W/2+.4&&Math.abs(z)<D/2+.4)z=D/2+.6+(i%5)*.12}}}O.position.set(x,y,z);O.rotation.set(rx,(i*2.4)%6.28,rz);const two=i%3===0;O.scale.setScalar(k);O.updateMatrix();(two?cm2:cm).setMatrixAt(i,O.matrix);O.scale.setScalar(.0001);O.updateMatrix();(two?cm:cm2).setMatrixAt(i,O.matrix)});cm.instanceMatrix.needsUpdate=cm2.instanceMatrix.needsUpdate=true;
  const spin=mv(v,T.exp-.35,1.05,H.ease.fly)*6.2832+mv(v,T.rem-.3,1.05,H.ease.fly)*6.2832;let sh=0;impacts.forEach(t=>{const u=v-t;if(u>0&&u<.4)sh+=(1-u/.4)*(t===T.hit?.1:.05)*Math.sin(u*70)});
  const arr=mv(v,-.2,1.2,H.ease.out),az=Math.sin(v*.55)*.3+(1-arr)*1.4,push=mv(v,T.hit-.05,.5,H.ease.out),fin=mv(v,T.out-.15,.7,H.ease.fly);root.rotation.y=spin;
  const d=lerp(lerp(17,14.6,arr),13.4,push)+fin*2.6;cam.position.set(Math.sin(az)*d,4.6+sh,Math.cos(az)*d);cam.lookAt(0,2.75+sh+fin*.95,0);
  root.position.y=(1-mv(v,T.kashf-1.2,.7,H.ease.out))*-0;r.render(s,cam)}};
export const Box=(im)=>{const v=useV(),r=useRef(null),d=useRef(null);useLayoutEffect(()=>{if(!d.current)d.current=build(r.current,im);d.current(v)},[v]);return <canvas ref={r} width={1080} height={1920} style={{position:'absolute',left:0,top:0}}/>};
