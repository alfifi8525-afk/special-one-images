// @ts-nocheck
let g;
const OFF=.35,W=1080,H=1920,PI=Math.PI;
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),lerp=(a,b,p)=>a+(b-a)*p;
const pr=(t,a,d)=>cl((t-a)/d),io=p=>p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2,out=p=>1-Math.pow(1-p,4);
const back=p=>p<=0?0:p>=1?1:1+2.4*Math.pow(p-1,3)+1.4*Math.pow(p-1,2);
const hex=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16)),mix=(a,b,p)=>{a=hex(a);b=hex(b);return'#'+a.map((v,i)=>Math.round(lerp(v,b[i],p)).toString(16).padStart(2,'0')).join('')};
const rnd=i=>{let x=Math.sin(i*127.1+3.7)*43758.5;return x-Math.floor(x)};
const at=(x,y,s,f,r=0)=>{g.save();g.translate(x,y);g.rotate(r);if(Array.isArray(s))g.scale(...s);else g.scale(s,s);f();g.restore()};
const al=(a,f)=>{if(a<=0)return;g.save();g.globalAlpha*=cl(a);f();g.restore()};
const rr=(x,y,w,h,r,col)=>{g.beginPath();g.roundRect(x,y,w,h,r);g.fillStyle=col;g.fill()};
const ci=(x,y,r,col)=>{g.beginPath();g.arc(x,y,Math.max(0,r),0,7);g.fillStyle=col;g.fill()};
const ln=(pts,w,col)=>{g.beginPath();pts.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.lineWidth=w;g.lineCap=g.lineJoin='round';g.strokeStyle=col;g.stroke()};
const tx=(s,x,y,size,col,f='Tj',w=700)=>{g.font=`${w} ${size}px ${f}`;g.textAlign='center';g.textBaseline='alphabetic';g.fillStyle=col;g.fillText(s,x,y)};
const glow=(x,y,r,col,a)=>{const G=g.createRadialGradient(x,y,0,x,y,r),h=hex(col).join();G.addColorStop(0,`rgba(${h},${a})`);G.addColorStop(1,`rgba(${h},0)`);g.fillStyle=G;g.fillRect(x-r,y-r,2*r,2*r)};
// time, sky top, sky bottom, hill, stars, sunY(1=below)
const K=[[0,'#3b2a6b','#ff9a62','#2a1c4d',0,.62],[4.4,'#3b2a6b','#ff9a62','#2a1c4d',0,.62],[6.9,'#070d24','#1b2a57','#050919',1,1.2],[7.6,'#0a2f3c','#11606a','#07222c',.5,1.3],[14.6,'#0b3a45','#1a7f7c','#08262f',.45,1.3],[15.1,'#040b12','#0a1c26','#02060a',.3,1.3],[17.7,'#040b12','#0a1c26','#02060a',.3,1.3],[18.3,'#1c2358','#8a4f86','#131840',.8,1.3],[22.6,'#28408a','#f08a6c','#1c2a5e',.35,1.15],[24.3,'#28508f','#ffb070','#1d3566',.1,1],[25.9,'#1f8fc4','#ffe0a0','#1a6a72',0,.3],[31,'#1a86bd','#ffe6b0','#1a6a72',0,.2]];
function sky(t){let i=0;while(i<K.length-2&&t>=K[i+1][0])i++;const a=K[i],b=K[i+1],p=io(pr(t,a[0],b[0]-a[0]));
 const o={top:mix(a[1],b[1],p),bot:mix(a[2],b[2],p),hill:mix(a[3],b[3],p),st:lerp(a[4],b[4],p),sun:lerp(a[5],b[5],p)};
 const G=g.createLinearGradient(0,0,0,1500);G.addColorStop(0,o.top);G.addColorStop(1,o.bot);g.fillStyle=G;g.fillRect(0,0,W,H);
 for(let k=0;k<110;k++)al(o.st*(.35+.65*Math.abs(Math.sin(t*1.3+k))),()=>ci(rnd(k)*W,rnd(k+500)*1250,1.2+rnd(k+900)*2.6,'#fff'));
 const sy=lerp(800,1600,o.sun);if(o.sun<1.25){glow(540,sy,620,'#ffd27a',.55);ci(540,sy,150,'#ffe3a0')}
 return o}
function mosque(x,y,s,col){at(x,y,s,()=>{g.fillStyle=col;g.fillRect(-190,-130,380,400);g.beginPath();g.moveTo(-125,-130);g.bezierCurveTo(-175,-250,-55,-290,0,-350);g.bezierCurveTo(55,-290,175,-250,125,-130);g.fill();ln([[0,-350],[0,-392]],7,col);
 g.beginPath();g.arc(0,-412,20,.4*PI-.9,1.6*PI+.3);g.arc(9,-418,15,1.6*PI,.35*PI,true);g.fill();
 g.fillRect(235,-520,64,800);g.fillRect(220,-400,94,20);g.fillRect(220,-530,94,20);g.beginPath();g.moveTo(240,-530);g.lineTo(267,-640);g.lineTo(294,-530);g.fill()})}
function hills(o,t,m=1){const far=mix(o.hill,o.bot,.35);g.fillStyle=far;g.beginPath();g.moveTo(0,H);for(let x=0;x<=W;x+=20)g.lineTo(x,1440+40*Math.sin(x/170+1+t*.03)+18*Math.sin(x/70));g.lineTo(W,H);g.fill();
 if(m)mosque(230,1500,.8,mix(o.hill,o.bot,.18));
 g.fillStyle=o.hill;g.beginPath();g.moveTo(0,H);for(let x=0;x<=W;x+=20)g.lineTo(x,1570+34*Math.sin(x/240+t*.05));g.lineTo(W,H);g.fill()}
function phone(x,y,s,r,body){at(x,y,s,()=>{g.shadowColor='rgba(0,0,0,.4)';g.shadowBlur=60;g.shadowOffsetY=30;rr(-190,-370,380,740,58,'#10131f');g.shadowColor='transparent';g.beginPath();g.roundRect(-172,-352,344,704,44);g.clip();const G=g.createLinearGradient(0,-350,0,350);G.addColorStop(0,'#5b6cf0');G.addColorStop(1,'#c86fd6');g.fillStyle=G;g.fillRect(-172,-352,344,704);rr(-50,-338,100,26,13,'#10131f');body&&body()},r)}
function man(x,y,s,t){at(x,y,s,()=>{const b=Math.sin(t*1.8)*3; // from behind
 g.fillStyle='#caa27c';g.beginPath();g.ellipse(-34,-6,24,13,0,0,7);g.ellipse(34,-6,24,13,0,0,7);g.fill();
 g.fillStyle='#f4f1ea';g.beginPath();g.moveTo(-78,-14);g.lineTo(-72,-260);g.quadraticCurveTo(-128,-300,-120,-370+b);g.quadraticCurveTo(-112,-460+b,-52,-478+b);g.lineTo(52,-478+b);g.quadraticCurveTo(112,-460+b,120,-370+b);g.quadraticCurveTo(128,-300,72,-260);g.lineTo(78,-14);g.quadraticCurveTo(0,4,-78,-14);g.fill();
 ln([[0,-250],[0,-20]],4,'#d8d3c8');ln([[-70,-300],[-84,-370+b]],4,'#d8d3c8');ln([[70,-300],[84,-370+b]],4,'#d8d3c8');
 g.fillStyle='#fff';g.beginPath();g.moveTo(-58,-560+b);g.bezierCurveTo(-62,-640+b,62,-640+b,58,-560+b);g.bezierCurveTo(62,-500+b,96,-440+b,84,-400+b);g.quadraticCurveTo(0,-300+b,-84,-400+b);g.bezierCurveTo(-96,-440+b,-62,-500+b,-58,-560+b);g.fill();
 g.save();g.clip();for(let i=-9;i<10;i++){ln([[i*22,-660],[i*22+120,-300]],3,'rgba(200,40,50,.55)');ln([[i*22,-660],[i*22-120,-300]],3,'rgba(200,40,50,.55)')}g.restore();
 ln([[-57,-580+b],[0,-572+b],[57,-580+b]],11,'#15161c');ln([[-57,-563+b],[0,-555+b],[57,-563+b]],9,'#15161c')})}
function sujood(x,y,s){at(x,y,s,()=>{const w='#f4f1ea',d='#dcd6ca';ln([[20,-40],[185,-26]],52,d);ln([[70,-165],[20,-60]],118,w);ln([[70,-165],[-30,-135],[-115,-88]],116,w);ln([[-105,-80],[-88,-30],[-185,-14]],34,d);ci(-205,-12,17,'#caa27c');
 ci(-172,-52,46,'#caa27c');g.fillStyle='#fff';g.beginPath();g.moveTo(-206,-88);g.bezierCurveTo(-170,-128,-110,-150,-70,-128);g.bezierCurveTo(-62,-80,-96,-40,-132,-12);g.bezierCurveTo(-150,-40,-170,-70,-206,-88);g.fill();ln([[-198,-92],[-160,-104],[-126,-26]],8,'#15161c');ci(200,-18,20,'#caa27c')})}
function rug(x,y,s,p){if(p<=0)return;at(x,y,s,()=>{const h=330*p,q=k=>lerp(150,215,k*p);g.save();g.beginPath();g.moveTo(-150,0);g.lineTo(150,0);g.lineTo(q(1),h);g.lineTo(-q(1),h);g.clip();g.fillStyle='#a3263b';g.fillRect(-260,0,520,340);
 g.strokeStyle='#ffc65a';g.lineWidth=9;g.beginPath();g.moveTo(-125,18);g.lineTo(125,18);g.lineTo(183,312);g.lineTo(-183,312);g.closePath();g.stroke();
 g.fillStyle='#0f6b54';g.beginPath();g.moveTo(-135,290);g.lineTo(-105,120);g.quadraticCurveTo(-70,70,0,38);g.quadraticCurveTo(70,70,105,120);g.lineTo(135,290);g.fill();g.stroke();ci(0,120,14,'#ffc65a');ln([[0,44],[0,106]],4,'#ffc65a');g.restore();
 if(p<1){rr(-q(1)-12,h-24,q(1)*2+24,48,24,'#7c1a2c');ln([[-q(1),h-8],[q(1),h-8]],5,'#ffc65a')}else for(let i=0;i<22;i++)ln([[-208+i*19.8,332],[-210+i*20,350]],4,'#ffe3a0')})}
// captions: [start,end,size,y,[[ [word,t,hl] ]]]
const Y='#ffd05e',CO='#ff7d6b',WH='#fff';
const CAP=[
[0,1.86,150,[[['كم',.05],['مرة',.32],['سمعت',.54]],[['الأذان',1,Y]]]],
[1.9,4.12,160,[[['وقلت:',1.92]],[['بعد',2.78,Y],['شوي؟',3.02,Y]]]],
[4.15,5.96,150,[[['وبعد',4.18],['شوي',4.46]],[['صارت',4.94],['ساعة',5.34,Y]]]],
[5.98,7.18,190,[[['وراح',6]],[['الوقت',6.3,CO]]]],
[7.24,9.74,130,[[['ترى',7.28],['الصلاة',7.46],['ما',7.82],['تاخذ',7.94]],[['منك',8.34],['إلا',8.58],['دقايق',8.78,Y]]]],
[9.77,11.18,165,[[['خمس',9.8,Y],['مرات',9.98,Y]],[['في',10.34],['اليوم',10.46]]]],
[11.2,12.6,150,[[['توقف',11.22]],[['بين',11.5,Y],['يدي',11.7,Y],['ربك',11.98,Y]]]],
[12.62,14.48,150,[[['وترتاح',12.64],['من',13.14],['كل',13.38]],[['اللي',13.54,Y],['شايله',13.74,Y]]]],
[14.5,17.66,140,[[['وهي',14.53],['أول',14.82,Y],['ما',15.22,Y]],[['يُحاسَب',15.34],['عليه',15.9],['العبد',16.14]],[['يوم',16.54],['القيامة',16.7]]]],
[17.7,19.36,160,[[['ابدأ',17.74],['اليوم',17.98]],[['بخطوة',18.3,Y],['وحدة',18.7,Y]]]],
[19.38,20.6,160,[[['إذا',19.4],['سمعت',19.58]],[['الأذان',19.9,Y]]]],
[20.62,21.8,160,[[['اترك',20.64],['اللي',20.9]],[['بيدك',21.18,CO]]]],
[21.82,22.5,320,[[['وقُم',21.84,Y]]]],
[22.51,23.37,280,[[['توضّأ',22.52,WH]]]],
[23.38,24.05,280,[[['وصَلّ',23.4,Y]]]],
[24.06,25.92,155,[[['وشوف',24.08],['كيف',24.42]],[['يتغيّر',24.62],['يومك',25.15,'#7a1f3d']]]],
];
function cap(v){for(const [a,b,sz,L] of CAP){if(v<a||v>b)continue;const ex=pr(v,b-.12,.12),lh=sz*1.22;g.save();g.globalAlpha=1-ex;g.translate(0,-40*ex);
 let y0=470-(L.length-1)*lh/2+sz*.3;L.forEach((l,i)=>{let S=sz;const ws=()=>{g.font=`800 ${S}px Ch`;return l.map(w=>g.measureText(w[0]).width)};let w=ws(),gap=S*.24,tot=w.reduce((m,n)=>m+n)+gap*(l.length-1);if(tot>900){S*=900/tot;w=ws();gap=S*.24;tot=w.reduce((m,n)=>m+n)+gap*(l.length-1)}
 let x=540+tot/2;l.forEach((q,k)=>{const p=pr(v,q[1]-.04,.26);if(p>0)at(x-w[k]/2,y0+i*lh+(1-out(p))*60,lerp(.6,1,back(p)),()=>al(p*3,()=>{g.shadowColor='rgba(0,10,30,.45)';g.shadowBlur=26;g.shadowOffsetY=8;tx(q[0],0,0,S,q[2]||WH,'Ch',800)}),(1-out(p))*.08);x-=w[k]+gap})});g.restore()}}
const vis=(v,a,b,f,i=.35,o=.22)=>{const p=pr(v,a,i),q=pr(v,b-o,o);if(p>0&&q<1&&v>=a)f(p,q)};
export const draw=(canvas,t)=>{g=canvas.getContext('2d');g.direction='rtl';const v=t-OFF;g.save();const o=sky(v);
 // slow push
 const Z=1.035+.02*Math.sin(t*.5);g.translate(540,1100);g.scale(Z,Z);g.translate(-540,-1100);
 const night=v>14.4&&v<17.8;hills(o,t,v<7.3||v>17.8);
 // adhan waves
 const waves=(a,b)=>{if(v>a&&v<b)for(let k=0;k<4;k++){const p=((v-a)*.8+k/4)%1;al((1-p)*.75*pr(v,a,.3),()=>{g.beginPath();g.arc(444,1080,40+p*430,-.95,.95);g.lineWidth=10;g.strokeStyle='#ffe3a0';g.stroke();g.beginPath();g.arc(444,1080,40+p*430,PI-.95,PI+.95);g.stroke()})}};
 waves(-.3,2.6);waves(19.4,21.2);
 // 1 phone
 vis(v,.35,4.3,(p,q)=>{const buzz=v>1&&v<1.9?Math.sin(v*90)*7:0;const dis=io(pr(v,3.25,.4));phone(620+buzz,1160+(1-back(p))*900+q*q*1100,1.12,.05*Math.sin(v)+buzz*.002,()=>{tx('٦:٠٤',0,-215,92,'#fff');
  const n=back(pr(v,.95,.4));at(-dis*420,-90,n,()=>{rr(-154,-70,308,196,30,'rgba(255,255,255,.96)');ci(116,-22,22,'#0f6b54');g.fillStyle='#fff';g.beginPath();g.arc(116,-22,12,.7,5.6);g.arc(121,-25,9,5.3,1,true);g.fill();tx('حان وقت الصلاة',-34,-12,29,'#1b2036');
   const press=v>2.9&&v<3.15?.92:1;at(0,72,press,()=>{rr(-134,-34,268,66,33,press<1?'#ff7d6b':'#e6e9f5');tx('بعد شوي',0,13,34,press<1?'#fff':'#4a5170')})});
  if(v>2.9&&v<3.4){const k=pr(v,2.9,.5);al(1-k,()=>{g.beginPath();g.arc(0,-18,30+k*130,0,7);g.lineWidth=8;g.strokeStyle='#fff';g.stroke()})}})},.5,.35);
 // 2 clock
 vis(v,4.1,7.3,(p,q)=>at(540,1080,back(p)*(1-io(q)),()=>{g.shadowColor='rgba(0,0,0,.35)';g.shadowBlur=60;ci(0,0,290,'#fff');g.shadowColor='transparent';ci(0,0,258,'#f3f1fb');for(let i=0;i<12;i++)at(0,0,1,()=>rr(-6,-240,12,i%3?24:46,6,'#3b2a6b'),i*PI/6);
  const e=io(pr(v,4.3,2.3)),m=e*2*PI*3,h=PI*1.0+m/12;g.save();g.beginPath();g.moveTo(0,0);g.arc(0,0,235,-PI/2,-PI/2+Math.min(2*PI,e*2*PI));g.fillStyle='rgba(255,125,107,.35)';g.fill();g.restore();
  at(0,0,1,()=>rr(-10,-140,20,160,10,'#3b2a6b'),h);at(0,0,1,()=>rr(-7,-215,14,240,7,'#ff7d6b'),m);ci(0,0,20,'#3b2a6b')}));
 // 3a day ring
 vis(v,7.3,9.85,(p,q)=>at(540,1110,back(p)*(1-.3*q),()=>al(1-q,()=>{g.lineCap='butt';g.lineWidth=74;g.strokeStyle='rgba(255,255,255,.16)';g.beginPath();g.arc(0,0,300,0,7);g.stroke();for(let i=0;i<24;i++)at(0,0,1,()=>rr(-3,-252,6,18,3,'rgba(255,255,255,.5)'),i*PI/12);
  const s=out(pr(v,8.55,.5));glow(0,-300,230*s,'#ffd05e',.6*s);g.strokeStyle='#ffd05e';g.lineWidth=74+22*s;g.beginPath();g.arc(0,0,300,-PI/2-.05*s,-PI/2+.05*s);g.stroke();tx('يومك كله',0,-10,84,'#fff','Ch',800);tx('٢٤ ساعة',0,76,60,'rgba(255,255,255,.75)');
  if(s>0)al(s,()=>{tx('دقايق',0,-375,64,'#ffd05e','Ch',800)})})));
 // 3b five prayers
 vis(v,9.6,11.3,(p,q)=>al(1-q,()=>{const N=['الفجر','الظهر','العصر','المغرب','العشاء'],C=['#8fb7ff','#ffe06a','#ffb347','#ff7d6b','#9a8cff'];const P=i=>{const a=PI*(.06+.22*i);return[540+400*Math.cos(a),1330-420*Math.sin(a)]};
  g.beginPath();g.lineWidth=8;g.setLineDash([4,22]);g.lineCap='round';g.strokeStyle='rgba(255,255,255,.6)';g.arc(540,1330,1,0,0);g.beginPath();g.ellipse(540,1330,400,420,0,-PI*.06,-PI*(.06+.88*io(pr(v,9.6,.9))),true);g.stroke();g.setLineDash([]);
  N.forEach((n,i)=>{const [x,y]=P(i),k=back(pr(v,9.78+i*.15,.32));at(x,y,k,()=>{glow(0,0,150,C[i],.55);ci(0,0,62,C[i]);if(i==4||i==0){ci(i?22:26,-14,i?48:44,mix(C[i],'#0b3a45',.75))}else if(i==3){g.fillStyle='#0e4a55';g.fillRect(-64,10,128,60)}tx(n,0,124,50,'#fff')})});}));
 // 3c standing + burdens
 vis(v,11.15,14.62,(p,q)=>al(1-q,()=>{const e=out(p);glow(540,1050,560,'#ffd05e',.3*e);const G=g.createLinearGradient(0,600,0,1500);G.addColorStop(0,'rgba(255,224,150,.42)');G.addColorStop(1,'rgba(255,224,150,0)');g.fillStyle=G;g.beginPath();g.moveTo(470,560);g.lineTo(610,560);g.lineTo(610+240*e,1500);g.lineTo(470-240*e,1500);g.fill();
  rug(540,1330,1.05,e);man(540,1525,lerp(.8,1.02,e),t);
  [['هموم',250,1010,'#5a6f9c'],['شغل',820,1060,'#b5583f'],['تعب',300,1230,'#6e4b8f'],['ضغوط',800,1260,'#3f7a5a']].forEach(([n,x,y,C],i)=>{const a=back(pr(v,11.3+i*.09,.3)),u=io(pr(v,12.7+i*.24,1));al(1-u,()=>at(x+Math.sin(v*2+i)*8,y-u*430,a*(1-.35*u),()=>{rr(-94,-54,188,108,28,C);tx(n,0,17,52,'#fff')},(i%2?.08:-.08)+u*.5))})}));
 // 4 book of deeds
 vis(v,14.45,17.85,(p,q)=>al(1-q,()=>at(540,1150,lerp(.8,1,out(p)),()=>{const op=io(pr(v,14.6,.7));glow(0,0,640,'#ffd05e',.38*op+.05*Math.sin(t*3));for(let i=0;i<12;i++)at(0,-20,1,()=>{const G=g.createLinearGradient(0,-150,0,-640);G.addColorStop(0,`rgba(255,215,120,${.2*op})`);G.addColorStop(1,'rgba(255,215,120,0)');g.fillStyle=G;g.beginPath();g.moveTo(-10,-100);g.lineTo(10,-100);g.lineTo(46,-640);g.lineTo(-46,-640);g.fill()},(i-5.5)*.19+Math.sin(t*.4)*.05);
  for(const s of[-1,1])at(0,0,[s*lerp(.08,1,op),1],()=>{g.fillStyle='#0f6b54';g.beginPath();g.moveTo(0,-190);g.quadraticCurveTo(180,-250,385,-200);g.lineTo(385,250);g.quadraticCurveTo(180,200,0,262);g.fill();g.fillStyle='#fff6df';g.beginPath();g.moveTo(0,-180);g.quadraticCurveTo(170,-240,362,-196);g.lineTo(362,222);g.quadraticCurveTo(170,176,0,236);g.fill()});
  al(op*3-2,()=>{ln([[0,-180],[0,236]],5,'#d9c593');const k=back(pr(v,15.3,.4));at(185,-78,k,()=>{rr(-150,-58,300,116,26,'#0f6b54');tx('الصلاة',0,24,76,'#ffd05e','Ch',800)});for(let i=0;i<4;i++){al(.35,()=>rr(60,20+i*46,250*out(pr(v,15.6+i*.12,.5)),14,7,'#8a7a50'));}for(let i=0;i<7;i++)al(.35,()=>rr(-310,-130+i*46,250*out(pr(v,15.7+i*.1,.5)),14,7,'#8a7a50'))});
  al(pr(v,15.9,.4),()=>tx('معنى حديث رواه الترمذي',0,345,42,'rgba(255,255,255,.8)'))})));
 // 5 step path -> phone down -> rug
 vis(v,17.75,19.5,(p,q)=>al(1-q,()=>{for(let i=0;i<5;i++){const k=back(pr(v,17.85+i*.26,.3)),s=1.25-i*.16;at(540+(i%2?-1:1)*92*s,1470-i*140,k*s,()=>{glow(0,0,130,'#ffd05e',.45);g.fillStyle=i?'rgba(255,255,255,.85)':'#ffd05e';g.beginPath();g.ellipse(0,-26,34,50,0,0,7);g.fill();g.beginPath();g.ellipse(0,50,25,28,0,0,7);g.fill()},(i%2?-1:1)*.1)}}));
 vis(v,19.35,22.1,(p,q)=>{const d=pr(v,21.1,.55),dd=d*d;phone(600,1150+(1-back(p))*900+dd*1200,.98,.04*Math.sin(v*3)+dd*1.1,()=>{tx('٦:٠٤',0,-215,92,'#fff');const n=back(pr(v,19.7,.35));at(0,-70,n*(1+.03*Math.sin(v*14)),()=>{rr(-154,-70,308,130,30,'#fff');tx('حان وقت الصلاة',0,8,38,'#0f6b54')})})},.45,.01);
 vis(v,21.75,22.62,(p,q)=>al(1-q,()=>{glow(540,1200,600,'#ffd05e',.35);rug(540,980,1.55,out(pr(v,21.8,.45)))}),.2,.1);
 // 6 wudu
 vis(v,22.48,23.42,(p,q)=>al(1-q,()=>{for(let k=0;k<3;k++){const w=pr(v,22.72+k*.16,.75);al((1-w)*(w>0),()=>{g.beginPath();g.ellipse(540,1400,60+w*430,(60+w*430)*.3,0,0,7);g.lineWidth=12;g.strokeStyle='#bfe9ff';g.stroke()})}
  const f=pr(v,22.44,.3),y=lerp(700,1360,f*f);if(f<1)at(540,y,1.5,()=>{g.fillStyle='#8fdcff';g.beginPath();g.moveTo(0,-90);g.bezierCurveTo(20,-40,56,-10,56,28);g.arc(0,28,56,0,PI);g.bezierCurveTo(-56,-10,-20,-40,0,-90);g.fill();ci(-20,34,12,'#fff')});
  for(let i=0;i<16;i++){const s=pr(v,22.74,.6+rnd(i)*.15);if(s>0&&s<1){const a=-PI*(.12+.76*rnd(i+40)),r=420+rnd(i+80)*520;ci(540+Math.cos(a)*r*s,1380+Math.sin(a)*r*s+900*s*s*.9,(10+rnd(i+9)*18)*(1-s*.4),'#a9e5ff')}}}),.1,.1);
 vis(v,23.36,25.95,(p,q)=>{const e=out(p);al(1-q,()=>{at(540,1510,1,()=>{rr(-370*e,-6,740*e,34,17,'#a3263b');ln([[-345*e,11],[345*e,11]],6,'#ffc65a')});at(560,1506,1.35*lerp(.85,1,e),()=>al(p*2,()=>sujood(0,0,1)))})},.35,.25);
 // birds
 for(let i=0;i<5;i++){const p=pr(v,24.6+i*.12,5.4);if(p>0){const x=-80+p*1100+i*70,y=930-p*260+i*46-(i%2)*60,f=Math.sin(t*11+i)*16;ln([[x-30,y-f],[x,y],[x+30,y-f]],7,'#17556b')}}
 g.restore();
 // legibility scrim
 {const G=g.createLinearGradient(0,150,0,800);G.addColorStop(0,'rgba(5,15,35,0)');G.addColorStop(.5,'rgba(5,15,35,.22)');G.addColorStop(1,'rgba(5,15,35,0)');g.fillStyle=G;g.fillRect(0,150,W,650)}
 cap(v);
 // 7 end card
 if(v>25.93){const a=back(pr(v,25.95,.35)),b=back(pr(v,26.84,.35));const sh=(s,y,z,C,k)=>at(540,y,lerp(.6,1,k),()=>al(k*2,()=>{g.shadowColor='rgba(0,20,45,.4)';g.shadowBlur=30;g.shadowOffsetY=8;tx(s,0,0,z,C,'Ch',800)}));if(v>25.95)sh('صلاتك',500,250,'#fff',a);
  if(v>26.84)at(540,690,b,()=>{const s=1+.015*Math.sin((v-27)*4);g.scale(s,s);rr(-390,-120,780,216,60,'#0f6b54');tx('لا تأجّلها',0,34,170,'#ffd05e','Ch',800)});
  const k=out(pr(v,27.2,.5));al(k,()=>{const y=(1-k)*50;rr(70,890+y,940,360,44,'rgba(6,40,56,.86)');g.font='400 58px Am';tx('﴿إِنَّ الصَّلَاةَ كَانَتْ عَلَى الْمُؤْمِنِينَ',540,1008+y,70,'#fff','Am',400);tx('كِتَابًا مَوْقُوتًا﴾',540,1118+y,70,'#fff','Am',400);tx('سورة النساء · ١٠٣',540,1205+y,40,'#ffd05e')})}
 // scene flashes
 for(const f of[4.12,14.47,21.8,23.38]){const p=pr(v,f,.22);if(p>0&&p<1)al((1-p)*.35,()=>{g.fillStyle='#fff';g.fillRect(0,0,W,H)})}
};
