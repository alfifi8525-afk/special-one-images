import React from 'react';import {AbsoluteFill,Img,staticFile} from 'remotion';
import {theme as T} from './theme';import {mv,lerp,useV,useSp} from './lib';import {cam,css,Z,PERSP,PLOT,C0,POI,project} from './camera';import {Villa} from './villa';
const C=T.colors,sf=(f:string)=>staticFile('re/'+f);
const poly=(o:number[]=[0,0])=>PLOT.map(([x,y])=>`${x-o[0]}px ${y-o[1]}px`).join(',');
const inner=[[1450,1208],[1655,1208],[1693,1230],[1694,1397],[1440,1397]];
const feather='radial-gradient(closest-side,#000 86%,transparent 100%)';
// a road beam: wide soft pass + bright core, with a pulse travelling along it
const Beam:React.FC<{d:string,a:number,b?:number,w:number,dur?:number,col?:string}>=({d,a,b=99,w,dur=.7,col=C.beam})=>{const v=useV();if(v<a||v>b)return null;const p=mv(v,a,dur,T.ease.inOut),q=1-mv(v,b-.3,.3,T.ease.in);const L=(sw:number,o:number,c:string)=><path d={d} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1-p} stroke={c} strokeWidth={sw} opacity={o*q} fill="none" strokeLinecap="butt" strokeLinejoin="round"/>;
 return <g>{L(w*2.1,.10,col)}{L(w*1.5,.16,col)}{L(w,.62,col)}{L(w*.1,w>30?.35:.95,'#fff')}<path d={d} pathLength={1} strokeDasharray=".07 1.2" strokeDashoffset={-((v-a)*.55%1.15)} stroke="#fff" strokeWidth={w*.7} opacity={.55*q*p} fill="none"/></g>};
const Route:React.FC<{to:number[],a:number,b:number,bend:number}>=({to,a,b,bend})=>{const v=useV();if(v<a||v>b)return null;const p=mv(v,a,.75,T.ease.inOut),q=1-mv(v,b-.25,.25,T.ease.in),mx=(C0[0]+to[0])/2+(to[1]-C0[1])*bend,my=(C0[1]+to[1])/2-(to[0]-C0[0])*bend,d=`M${C0[0]} ${C0[1]} Q${mx} ${my} ${to[0]} ${to[1]}`;
 return <g opacity={q}><path d={d} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1-p} stroke={C.hero} strokeWidth={40} opacity={.2} fill="none"/><path d={d} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1-p} stroke={C.hero} strokeWidth={13} fill="none" strokeLinecap="round"/>{[0,1,2].map(i=>{const k=mv(v,a+.45+i*.13,.9),r=lerp(40,250,k);return <ellipse key={i} cx={to[0]} cy={to[1]} rx={r} ry={r*.78} stroke={C.hero} strokeWidth={10*(1-k)} fill="none" opacity={k>0?1:0}/>})}</g>};
export const darkness=(v:number)=>mv(v,2.75,.6,T.ease.soft)*(1-mv(v,18.95,.8,T.ease.soft));
export const MapScene:React.FC=()=>{const v=useV();const vis=v>1.1;const c=cam(Math.max(v,1.2)),pr=cam(Math.max(v-1/30,1.2)),dk=darkness(v);
 const sp=Math.hypot((c.cx-pr.cx)*c.s,(c.cy-pr.cy)*c.s)+Math.abs(Math.log(c.s/pr.s))*700+Math.abs(c.rot-pr.rot)*10,blur=Math.min(5,Math.max(0,sp-14)*.09); // motion blur only on fast moves
 const out=mv(v,2.62,.5,T.ease.inOut),glow=.75+.25*Math.sin(v*4),pd=PLOT.map(p=>p.join(' ')).join(' L');const dim=mv(v,4.05,.6,T.ease.inOut)*(1-mv(v,7.05,.25,T.ease.in));
 const scan=mv(v,15.45,1.1,T.ease.inOut);const night=mv(v,2.75,.5);
 return <AbsoluteFill style={{background:C.night,opacity:vis?1:0}}><AbsoluteFill style={{perspective:PERSP,perspectiveOrigin:'540px 900px',filter:blur>.3?`blur(${blur}px)`:'none'}}>
  <div style={{position:'absolute',width:2880*Z,height:2880*Z,transformOrigin:'0 0',transform:css(c)}}><div style={{zoom:Z,position:'absolute',width:2880,height:2880}}>
   <Img src={sf('w.jpg')} style={{position:'absolute',left:-700,top:-700,width:4280}}/>
   <Img src={sf('h.jpg')} style={{position:'absolute',left:1088,top:816,width:960,maskImage:feather}}/>
   <div style={{opacity:dk}}><Img src={sf('wd.jpg')} style={{position:'absolute',left:-700,top:-700,width:4280}}/><Img src={sf('hd.jpg')} style={{position:'absolute',left:1088,top:816,width:960,maskImage:feather}}/></div>
   <div style={{position:'absolute',left:1088,top:816,width:960,height:960,clipPath:`polygon(${poly([1088,816])})`,opacity:dk}}><Img src={sf('h.jpg')} style={{width:960,filter:'brightness(1.18) saturate(1.15)'}}/></div>
   <svg width={2880} height={2880} style={{position:'absolute',overflow:'visible'}}>
    <defs><pattern id="g" width="21" height="16" patternUnits="userSpaceOnUse"><path d="M21 0H0V16" fill="none" stroke={C.hero} strokeWidth="1.4"/></pattern><linearGradient id="sw" x1="0" x2="1"><stop offset="0" stopColor={C.hero} stopOpacity="0"/><stop offset="1" stopColor={C.hero} stopOpacity=".75"/></linearGradient><clipPath id="pl"><path d={`M${pd}Z`}/></clipPath></defs>
    {/* streets */}
    <Beam d="M860 1152 H2500" a={8.4} b={11} w={52}/><Beam d="M1749 640 L1748 1160 L1752 2560" a={9.6} b={11} w={50}/>
    <Beam d="M860 1152 H2500" a={17.35} b={19} w={16} dur={.8}/><Beam d="M1749 640 L1748 1160 L1752 2560" a={17.5} b={19} w={16} dur={.8}/>
    {/* plot outline */}
    {[[26,.13],[14,.25],[4.5,1]].map(([w,o])=><path key={w} d={`M${pd}Z`} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1-out} fill="none" stroke={w<5?'#fff':C.hero} strokeWidth={w} strokeLinejoin="round" opacity={o*(w<5?1:glow)*(1-mv(v,20.6,.5))}/>)}
    {v>15.4&&v<19&&<g clipPath="url(#pl)" opacity={1-mv(v,18.7,.25)}><rect x={1430} y={1185} width={270*scan} height={215} fill="url(#g)" opacity={.55}/><rect x={1430+270*scan-90} y={1185} width={90} height={215} fill="url(#sw)" opacity={1-mv(v,16.4,.3)}/></g>}
    {/* dimension lines */}
    {dim>0&&<g stroke="#fff" strokeWidth={3} opacity={dim}><path d={`M${lerp(1568,1447,dim)} 1168H${lerp(1568,1694,dim)}M1447 1158V1178M1694 1158V1178`}/><path d={`M1722 ${lerp(1310,1222,dim)}V${lerp(1310,1398,dim)}M1712 1222H1732M1712 1398H1732`}/><g stroke="none" fill="#fff" fontFamily={T.font} fontWeight={800} fontSize={30} textAnchor="middle" direction="rtl"><text x={1570} y={1152}>24 م</text><text x={1766} y={1321}>25 م</text></g></g>}
    {/* labels painted on the asphalt */}
    {v>8.5&&v<11&&(()=>{const p=mv(v,8.62,.6),q=1-mv(v,10.75,.25);return <g opacity={p*q} transform={`translate(${lerp(1700,1585,p)} 1164)`}><text fontFamily={T.font} fontWeight={800} fontSize={38} textAnchor="middle" fill="#03231f" stroke={C.beam} strokeWidth={6} strokeLinejoin="round" paintOrder="stroke">شارع شمالي</text></g>})()}
    {v>9.7&&v<11&&(()=>{const p=mv(v,9.8,.6),q=1-mv(v,10.75,.25);return <g opacity={p*q} transform={`translate(1737 ${lerp(1420,1300,p)}) rotate(90)`}><text fontFamily={T.font} fontWeight={800} fontSize={36} textAnchor="middle" fill="#03231f" stroke={C.beam} strokeWidth={6} strokeLinejoin="round" paintOrder="stroke">شارع شرقي</text></g>})()}
    <Route to={POI.mosque} a={11.0} b={12.15} bend={-.18}/><Route to={POI.school} a={12.1} b={13.5} bend={.16}/><Route to={POI.hospital} a={13.4} b={15.3} bend={.2}/>
   </svg><Villa/>
  </div></div></AbsoluteFill>
  {/* atmosphere */}
  <AbsoluteFill style={{background:`linear-gradient(180deg,${C.night} 0%,rgba(2,16,15,.55) 16%,transparent 34%,transparent 62%,rgba(2,16,15,.72) 100%)`,opacity:lerp(.35,1,night)*lerp(1,.72,mv(v,19,.8))}}/>
 </AbsoluteFill>};
export const useProj=(x:number,y:number)=>{const v=useV();return project(cam(Math.max(v,1.2)),x,y)};
export const Pin:React.FC=()=>{const v=useV(),[x,y]=useProj(C0[0],C0[1]),p=useSp(2.02,T.spring.bouncy),q=mv(v,2.72,.22,T.ease.in);if(v<2||v>3)return null;return <svg width={200} height={240} viewBox="-100 -190 200 240" style={{position:'absolute',left:x-100,top:y-190+(1-p)*-420,opacity:Math.min(1,p*2)*(1-q),transform:`scale(${lerp(.5,1.15,p)*(1-q*.4)})`,transformOrigin:'50% 79%'}}><ellipse cx={0} cy={2} rx={34*p} ry={13*p} fill="#000" opacity={.35}/><path d="M0 0C-16 -42 -62 -66 -62 -112A62 62 0 0 1 62 -112C62 -66 16 -42 0 0Z" fill={C.hero}/><circle cx={0} cy={-112} r={26} fill={C.ink}/></svg>};
