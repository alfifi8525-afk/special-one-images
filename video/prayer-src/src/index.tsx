import React,{useLayoutEffect,useRef,useState,useEffect} from 'react';
import {AbsoluteFill,Audio,Composition,Sequence,continueRender,delayRender,registerRoot,staticFile,useCurrentFrame,useVideoConfig} from 'remotion';
import {draw} from './draw';import {theme} from './theme';
const OFF=.35;
const FONTS:[string,string,string][]=[['Ch','800','changa-arabic-800-normal'],['Tj','700','tajawal-arabic-700-normal'],['Am','400','amiri-quran-arabic-400-normal']];
// [voice-over time, sound, volume, playbackRate]
const SFX:[number,string,number,number][]=[[.35,'whoosh',.3,1],[.95,'pop',.45,1.2],[2.92,'tick',.7,.7],[3.2,'whoosh',.3,1.2],[4.1,'whoosh',.3,.9],
 ...Array.from({length:12},(_,i)=>[4.45+i*.17,'tick',.22,i%2?1:.85] as any),[6.28,'bass',.6,1],[7.25,'whoosh',.3,.9],[8.6,'pop',.4,1.3],
 ...[0,1,2,3,4].map(i=>[9.8+i*.15,'pop',.3,.9+i*.12] as any),[11.15,'whoosh',.3,.8],[12.75,'whoosh',.25,.6],[14.47,'bass',.65,.9],[15.3,'pop',.35,.8],
 [17.75,'whoosh',.25,1],...[0,1,2,3,4].map(i=>[17.87+i*.26,'pop',.28,.75+i*.08] as any),[19.7,'pop',.4,1.2],[21.1,'whoosh',.35,1],[21.82,'bass',.55,1.1],
 [22.72,'pop',.6,.5],[22.8,'pop',.35,.7],[23.36,'whoosh',.25,.8],[24.1,'whoosh',.2,.5],[25.95,'whoosh',.3,1],[26.84,'bass',.55,1],[27.2,'whoosh',.18,.8]];
const Canvas:React.FC=()=>{const f=useCurrentFrame(),{fps}=useVideoConfig(),ref=useRef<HTMLCanvasElement>(null);const [ok,set]=useState(false);const [h]=useState(()=>delayRender('fonts'));
 useEffect(()=>{Promise.all(FONTS.map(async([n,w,s])=>{const F=new FontFace(n,`url(${staticFile(`fonts/${s}.woff2`)})`,{weight:w});await F.load();document.fonts.add(F)})).then(()=>set(true))},[]);
 useLayoutEffect(()=>{if(ok&&ref.current){draw(ref.current,f/fps);continueRender(h)}},[ok,f,fps,h]);
 return <canvas ref={ref} width={1080} height={1920}/>};
const Finish:React.FC=()=>{const f=useCurrentFrame();const n=`url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='220'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='220' height='220' filter='url(%23n)' opacity='0.5'/%3E%3C/svg%3E")`;
 return <><AbsoluteFill style={{backgroundColor:theme.colors.primary,mixBlendMode:'soft-light',opacity:.1}}/><AbsoluteFill style={{backgroundImage:n,backgroundPosition:`${f*7%220}px ${f*13%220}px`,opacity:.09,mixBlendMode:'overlay'}}/><AbsoluteFill style={{background:'radial-gradient(ellipse at center,transparent 58%,rgba(0,0,0,.24) 100%)'}}/></>};
const Prayer:React.FC=()=>{const {fps}=useVideoConfig();return <AbsoluteFill style={{background:theme.colors.bg}}><Canvas/><Finish/>
 <Sequence from={Math.round(OFF*fps)}><Audio src={staticFile('vo.mp3')}/></Sequence>
 {SFX.map(([t,s,v,r],i)=><Sequence key={i} from={Math.max(0,Math.round((t+OFF)*fps)-2)} durationInFrames={45}><Audio src={staticFile(`sfx/${s}.wav`)} volume={v*.7} playbackRate={r}/></Sequence>)}</AbsoluteFill>};
registerRoot(()=><Composition id="Prayer" component={Prayer} width={1080} height={1920} fps={30} durationInFrames={900}/>);
