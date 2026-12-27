import {Easing} from 'remotion';
export const theme={
 colors:{night:'#02100f',deep:'#06352c',emerald:'#0b6b55',hero:'#ffc24d',heroDeep:'#a87212',beam:'#46f0c8',text:'#ffffff',dim:'#cfe5de',cream:'#fbf3e2',ink:'#14110a',space:'#01060c',sky:'#7fc4ff',crescent:'#e0162b',whatsapp:'#1fae5a'},
 font:'Thmanyah Sans',
 ease:{out:Easing.bezier(.16,1,.3,1),inOut:Easing.bezier(.76,0,.24,1),fly:Easing.bezier(.6,0,.15,1),in:Easing.bezier(.7,0,.84,0),soft:Easing.bezier(.37,0,.63,1)},
 spring:{snappy:{damping:14,stiffness:170,mass:.6},smooth:{damping:20,stiffness:90,mass:1},bouncy:{damping:11,stiffness:170,mass:.7}},
} as const;
