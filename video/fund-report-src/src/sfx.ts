// [second, sound, gain, speed] : effects only, no voice
import {T,IN,EX,TIPS,OFF,DUR} from './time';
type X=[number,string,number,number?];
const L:X[]=[[-.25,'fly',.5,1.3],[T.hello,'boom',.7],[T.hello+.1,'boot',.5],[T.kashf,'pop',.5],[T.kashf+.08,'ping',.35],
 [T.prev-.1,'fly',.45],[T.prev+.25,'count',.45],[T.prev+1.03,'thud',.8],[T.prev+1.05,'ok',.6],[T.prev+1.1,'coin',.4],
 [T.qatta-.3,'fly',.55],[T.qatta+.1,'latch',.6],...[0,1,2,3,4].map(i=>[T.qatta+.37+i*.12,'key',.4,.9+i*.08] as X),
 ...IN.flatMap((p,i)=>[[p.t,'ping',.35,.9+i*.06],[p.d-.05,'fly',.35,1.5],[p.d+.3,'count',.32,1.5],[p.d+.42,'thud',.85],[p.d+.45,'coin',.3+p.k*.035],...(p.k>5?[[p.d+.8,'thud',.6,1.15]]:[]),[p.d+.78,'ok',.6,1+i*.06]] as X[]),
 [T.late,'ping',.35,.8],...[0,1,2,3].map(i=>[T.late+.45+i*.55,'wait',.5] as X),
 [T.exp-.35,'fly',.75,.9],[T.exp,'low',.5],...EX.flatMap(e=>[[e.t,'flut',.65],[e.t+.1,'count',.3,1.4],[e.t+.3,'sent',.5],[e.t+.75,'stamp',.95],...[0,1,2,3,4,5,6,7].map(k=>[e.t+.88+k*.07,'key',.3,.95+(k*7%5)*.05]),[e.t+1.35,'ping',.35]] as X[]),
 [T.rem-.3,'fly',.65],[T.rem+.1,'latch',.6,.9],[T.hit-1.75,'riser',.5,1.05],[T.hit-.04,'boom',1],[T.hit-.02,'count',.35,.8],[T.hit+.02,'win',.75],[T.hit+.12,'coin',.85],[T.hit+.55,'coin',.65,.93],[T.hit+1,'coin',.4,1.08],
 [T.hit+1.2,'ping',.35,.9],[T.hit+1.35,'ping',.35,1],[T.hit+1.5,'ping',.35,1.12],
 [T.tips-.2,'fly',.6],[T.tips+.02,'boot',.35,1.2],...TIPS.flatMap((t,i)=>[[t.t-.05,'fly',.4,1.4],...[0,1,2,3,4,5,6,7].map(k=>[t.ta-.1+k*.06,'key',.32,.95+(k*7%5)*.05]),[t.tb-.1,'ok',.4,.9+i*.06],[t.tb+.15,'coin',.4,1+i*.05],[t.tb+.75,'coin',.3,1.1],[t.tb+1.35,'ping',.2,1.2]] as X[]),
 [T.out-.2,'fly',.55],[T.out,'win',.4,1.12],[T.go,'boom',.55,1.2]];
console.log(JSON.stringify({L,OFF,DUR,hit:T.hit}));
