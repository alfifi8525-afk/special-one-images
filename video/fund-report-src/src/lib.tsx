import React from 'react';
import {interpolate,spring,useCurrentFrame,useVideoConfig} from 'remotion';
import {theme as T} from './theme';
import {OFF,DUR} from "./time";export {OFF,DUR};
export const useV=()=>{const f=useCurrentFrame(),{fps}=useVideoConfig();return f/fps-OFF}; // seconds on the voice-over clock
export const mv=(v:number,a:number,d:number,e:any=T.ease.out)=>interpolate(v,[a,a+d],[0,1],{easing:e,extrapolateLeft:'clamp',extrapolateRight:'clamp'});
export const lerp=(a:number,b:number,p:number)=>a+(b-a)*p;
export const useSp=(a:number,config:any=T.spring.snappy)=>{const f=useCurrentFrame(),{fps}=useVideoConfig();return spring({frame:f-Math.round((a+OFF)*fps),fps,config})};
// *word* = released (swash) letters, a Thmanyah stylistic alternate; one word per line
export const K=(t:any)=>typeof t==='string'&&t.includes('*')?t.split(/(\*[^*]+\*)/).map((p,i)=>p[0]==='*'?<span key={i} style={{fontFeatureSettings:"'salt'"}}>{p.slice(1,-1)}</span>:p):t;
const face=(size:number)=>size>=60?T.title:T.font;
export const S:React.FC<any>=({x=0,y,w=1080,size,weight=700,color=T.colors.text,align='center',style,children})=><div style={{position:'absolute',left:x,top:y,width:w,fontFamily:face(size),fontSize:size,fontWeight:weight,color,textAlign:align,lineHeight:1.3,whiteSpace:'nowrap',direction:'rtl',...style}}>{Array.isArray(children)?children.map((c:any,i:number)=><React.Fragment key={i}>{K(c)}</React.Fragment>):K(children)}</div>;
export const N:React.FC<any>=({children,style})=><span style={{direction:'ltr',unicodeBidi:'isolate',display:'inline-block',fontVariantNumeric:'tabular-nums',...style}}>{children}</span>;
// entrance: opacity + rise + scale spring; exit: faster, upwards
export const In:React.FC<any>=({a,b=99,dy=60,s=.88,o='50% 50%',cfg,children,style})=>{const v=useV(),p=useSp(a,cfg),q=mv(v,b-.25,.25,T.ease.in);if(v<a-.05||v>b)return null;return <div style={{position:'absolute',inset:0,transformOrigin:o,opacity:Math.min(1,p*1.5)*(1-q),transform:`translateY(${(1-p)*dy-q*50}px) scale(${lerp(s,1,p)})`,...style}}>{children}</div>};
export const Words:React.FC<any>=({t,a,b,y,size,weight=800,color,per=.1,hero=-1})=>{const v=useV();if(v<a-.05||v>b)return null;const q=mv(v,b-.25,.25,T.ease.in);return <div style={{position:'absolute',top:y,width:1080,display:'flex',justifyContent:'center',direction:'rtl',gap:size*.24,opacity:1-q,transform:`translateY(${-q*50}px)`}}>{t.split(' ').map((w:string,i:number)=><Word key={i} a={a+i*per} size={size} weight={weight} color={i===hero?T.colors.hero:color||T.colors.text}>{w}</Word>)}</div>};
const Word:React.FC<any>=({a,size,weight,color,children})=>{const p=useSp(a);return <span style={{fontFamily:T.title,fontSize:size,fontWeight:weight,color,lineHeight:1.25,opacity:Math.min(1,p*1.4),transform:`translateY(${(1-p)*70}px) scale(${lerp(.8,1,p)})`,textShadow:'0 10px 26px rgba(90,50,10,.18)',display:'inline-block'}}>{K(children)}</span>};
