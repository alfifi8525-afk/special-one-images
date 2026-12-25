import {Easing} from 'remotion';
export const theme={colors:{bg:'#ffffff',ink:'#0d1117',dim:'#69707d',faint:'#a3a9b4',line:'#e6e8ec',oil:'#e5262b',gold:'#b97a00',btc:'#ea7a00'},
 font:'Thmanyah Sans',ease:{out:Easing.bezier(.16,1,.3,1),inOut:Easing.bezier(.76,0,.18,1),in:Easing.bezier(.7,0,.84,0)},spring:{snappy:{damping:15,stiffness:170,mass:.6},smooth:{damping:20,stiffness:90,mass:1}}} as const;
