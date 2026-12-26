import {theme as T} from './theme';import {mv,lerp} from './lib';
export const PLOT=[[1447,1190],[1656,1195],[1696,1221],[1698,1398],[1437,1398]],C0=[1568,1296];
export const POI={mosque:[790,440],school:[400,2310],hospital:[2440,820]} as Record<string,number[]>;
// [start, travel, cx, cy, scale, tilt, rot] + slow drift until the next move
type K=[number,number,number,number,number,number,number];
const KEYS:K[]=[[1.2,.1,1568,1330,.62,0,-14],[1.45,1.35,1568,1290,1.75,6,0],[2.75,.9,1608,1262,2.25,16,-4],[7.2,.85,1600,1262,1.95,20,5],[9.45,.8,1640,1290,1.9,20,-5],[10.75,.85,1195,745,.95,18,3],[11.95,.85,985,1600,.74,16,-20],[13.25,.9,1960,880,.96,18,-24],[15.05,.95,1568,1398,2.55,12,4],[18.75,.95,1568,1262,2.95,4,0],[22.05,.6,1568,1240,2.2,0,0]];
export const cam=(v:number)=>{let i=0;while(i<KEYS.length-1&&v>=KEYS[i+1][0])i++;const k=KEYS[i],pr=i?settle(i-1,k[0]):k.slice(2);const p=mv(v,k[0],k[1],T.ease.fly);const tgt=settle(i,v);const o=tgt.map((x,j)=>j===2?Math.exp(lerp(Math.log(pr[2]),Math.log(x),p)):lerp(pr[j],x,p));return{cx:o[0],cy:o[1],s:o[2],tilt:o[3],rot:o[4]}};
const settle=(i:number,v:number)=>{const k=KEYS[i],d=1-Math.exp(-Math.max(0,v-k[0])*.35);return[k[2],k[3],k[4]*(1+.07*d),k[5]+Math.sin(v*.7)*.8,k[6]+2.2*d*(i%2?1:-1)]};
export const PERSP=2200,AX=540,AY=900;
export const Z=2.5; // layout zoom: keeps the map layer rasterised sharp when the camera pushes in
export const css=(c:any)=>`translate(${AX}px,${AY}px) rotateX(${c.tilt}deg) rotateZ(${c.rot}deg) scale(${c.s/Z}) translate(${-c.cx*Z}px,${-c.cy*Z}px)`;
export const project=(c:any,x:number,y:number)=>{const a=c.rot*Math.PI/180,t=c.tilt*Math.PI/180;let X=(x-c.cx)*c.s,Y=(y-c.cy)*c.s;const X1=X*Math.cos(a)-Y*Math.sin(a),Y1=X*Math.sin(a)+Y*Math.cos(a);const z=Y1*Math.sin(t),k=PERSP/(PERSP-z);return[AX+X1*k,AY+Y1*Math.cos(t)*k]};
