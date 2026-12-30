import {Easing} from 'remotion';
export const theme={
 colors:{cream:'#fbf1de',cream2:'#f0dcb6',ink:'#1d120c',red:'#b3121d',redDeep:'#5e0710',green:'#0c7a4b',greenDeep:'#03301f',gold:'#ffc845',goldDeep:'#b57d12',white:'#ffffff',whatsapp:'#1fae5a',text:'#ffffff',hero:'#ffc845',mute:'#8b7560'},
 font:'Thmanyah Sans',title:'Thmanyah Serif Display',
 ease:{out:Easing.bezier(.16,1,.3,1),inOut:Easing.bezier(.76,0,.24,1),fly:Easing.bezier(.6,0,.15,1),in:Easing.bezier(.7,0,.84,0),soft:Easing.bezier(.37,0,.63,1)},
 spring:{snappy:{damping:14,stiffness:170,mass:.6},smooth:{damping:20,stiffness:90,mass:1},bouncy:{damping:9,stiffness:170,mass:.7}},
} as const;
