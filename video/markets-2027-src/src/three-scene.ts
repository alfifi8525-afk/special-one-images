// @ts-nocheck
import * as THREE from 'three';
const softbox=(r)=>{ // white studio with bright softboxes and dark cards, so metal reads on a white page
 const s=new THREE.Scene();const M=(c,i=1)=>new THREE.MeshBasicMaterial({color:new THREE.Color(c).multiplyScalar(i),side:THREE.DoubleSide});
 s.add(new THREE.Mesh(new THREE.SphereGeometry(20,32,16),M('#c9ced6',.75)));
 const P=(w,h,x,y,z,m)=>{const p=new THREE.Mesh(new THREE.PlaneGeometry(w,h),m);p.position.set(x,y,z);p.lookAt(0,0,0);s.add(p)};
 P(9,14,-11,4,6,M('#fff',5));P(5,14,12,3,5,M('#fff',3.2));P(14,8,0,13,0,M('#fff',4));P(4,16,3,0,14,M('#fff',1.1));
 P(4,18,-5,0,13,M('#11151c'));P(5,18,9,0,11,M('#11151c'));P(20,6,0,-12,3,M('#8d95a3',.8));
 const g=new THREE.PMREMGenerator(r);const t=g.fromScene(s,.015).texture;return t};
// tilt flat-face normals outwards so planes pick up a gradient instead of one flat reflection
const bend=(g,k)=>{const p=g.attributes.position,n=g.attributes.normal,v=new THREE.Vector3(),q=new THREE.Vector3();for(let i=0;i<p.count;i++){q.fromBufferAttribute(p,i);v.fromBufferAttribute(n,i).addScaledVector(q,k).normalize();n.setXYZ(i,v.x,v.y,v.z)}};
const barrel=()=>{const g=new THREE.Group();const pts=[];const R=1,H=2.7;pts.push([0,-H/2],[R-.06,-H/2],[R,-H/2-.05],[R+.05,-H/2],[R,-H/2+.06]);
 const N=90;for(let i=0;i<=N;i++){const y=-H/2+.08+(H-.16)*i/N,u=i/N;let r=R;for(const c of[1/3,2/3])r+=.075*Math.exp(-Math.pow((u-c)/.018,2));for(const c of[.08,.13,.18,.82,.87,.92])r+=.022*Math.exp(-Math.pow((u-c)/.012,2));pts.push([r,y])}
 pts.push([R,H/2-.06],[R+.05,H/2],[R,H/2+.05],[R-.06,H/2],[R-.09,H/2-.07],[0,H/2-.07]);
 const body=new THREE.Mesh(new THREE.LatheGeometry(pts.map(p=>new THREE.Vector2(...p)),96),new THREE.MeshPhysicalMaterial({color:'#0c0f15',metalness:.35,roughness:.26,clearcoat:1,clearcoatRoughness:.12,side:THREE.DoubleSide}));g.add(body);
 const band=new THREE.Mesh(new THREE.CylinderGeometry(R+.012,R+.012,.72,96,1,true),new THREE.MeshPhysicalMaterial({color:'#e5262b',roughness:.3,clearcoat:1,clearcoatRoughness:.1}));g.add(band);
 const c=document.createElement('canvas');c.width=2048;c.height=256;const x=c.getContext('2d');x.fillStyle='#fff';x.font='800 150px "Thmanyah Sans"';x.textAlign='center';x.textBaseline='middle';for(let i=0;i<3;i++)x.fillText('BRENT',(i+.5)*2048/3,136);
 const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;const l=new THREE.Mesh(new THREE.CylinderGeometry(R+.016,R+.016,.72,96,1,true),new THREE.MeshPhysicalMaterial({map:t,transparent:true,roughness:.35}));g.add(l);
 const m=new THREE.MeshStandardMaterial({color:'#c9ced6',metalness:1,roughness:.25});for(const[a,b,r]of[[.5,.25,.15],[-.55,-.2,.09]]){const k=new THREE.Mesh(new THREE.CylinderGeometry(r,r,.07,32),m);k.position.set(a,H/2-.02,b);g.add(k)}return g};
const bar=()=>{const L=2.5,w=.62,W=.8,h=.52,s=new THREE.Shape();s.moveTo(-W,-h/2);s.lineTo(W,-h/2);s.lineTo(w,h/2);s.lineTo(-w,h/2);s.closePath();
 const e=new THREE.ExtrudeGeometry(s,{depth:L,bevelEnabled:true,bevelSize:.05,bevelThickness:.08,bevelSegments:5});e.translate(0,0,-L/2);bend(e,.42);const gold=new THREE.MeshPhysicalMaterial({color:'#ffb01f',metalness:1,roughness:.17,clearcoat:.5});const g=new THREE.Group();g.add(new THREE.Mesh(e,gold));
 const c=document.createElement('canvas');c.width=1024;c.height=460;const x=c.getContext('2d');x.strokeStyle=x.fillStyle='rgba(110,66,0,.8)';x.lineWidth=9;x.beginPath();x.roundRect(40,40,944,380,40);x.stroke();x.textAlign='center';x.font='800 130px "Thmanyah Sans"';x.fillText('GOLD',512,215);x.font='700 84px "Thmanyah Sans"';x.fillText('999.9',512,340);
 const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;const p=new THREE.Mesh(new THREE.PlaneGeometry(2.1,.95),new THREE.MeshStandardMaterial({map:t,transparent:true,metalness:.6,roughness:.4}));p.rotation.set(-Math.PI/2,0,Math.PI/2,'YXZ');p.rotation.order='YXZ';p.rotation.y=-Math.PI/2;p.rotation.x=-Math.PI/2;p.rotation.z=0;p.position.y=h/2+.056;g.add(p);return g};
const bars=()=>{const g=new THREE.Group();[[-.9,-.55],[.9,-.55],[0,.1]].forEach(([x,y],i)=>{const b=bar();b.position.set(x,y,0);b.name='b'+i;g.add(b)});return g};
const coin=()=>{const g=new THREE.Group(),o=new THREE.MeshPhysicalMaterial({color:'#f7931a',metalness:.92,roughness:.24,clearcoat:.6,clearcoatRoughness:.15}),d=new THREE.MeshPhysicalMaterial({color:'#e87d06',metalness:.85,roughness:.38}),li=new THREE.MeshPhysicalMaterial({color:'#fff4e2',metalness:.55,roughness:.2,clearcoat:1});
 const R=1.4,T=.26,s=new THREE.Shape();const n=170;for(let i=0;i<=n*2;i++){const a=i/(n*2)*Math.PI*2,r=R+(i%2?.014:0);i?s.lineTo(r*Math.cos(a),r*Math.sin(a)):s.moveTo(r,0)}const h=new THREE.Path();h.absarc(0,0,1.18,0,Math.PI*2);s.holes.push(h);
 const e=new THREE.ExtrudeGeometry(s,{depth:T,bevelEnabled:true,bevelSize:.03,bevelThickness:.04,bevelSegments:4,curveSegments:96});e.translate(0,0,-T/2);g.add(new THREE.Mesh(e,o));const disc=new THREE.Mesh(new THREE.CylinderGeometry(1.2,1.2,T-.06,96),d);disc.rotation.x=Math.PI/2;g.add(disc);
 const B=new THREE.Shape();B.moveTo(-.46,-.62);B.lineTo(.12,-.62);B.bezierCurveTo(.66,-.62,.68,-.02,.3,.04);B.bezierCurveTo(.58,.14,.52,.62,.08,.62);B.lineTo(-.46,.62);B.lineTo(-.46,.42);B.lineTo(-.3,.42);B.lineTo(-.3,-.42);B.lineTo(-.46,-.42);B.closePath();
 const h1=new THREE.Path();h1.moveTo(-.08,.14);h1.lineTo(.06,.14);h1.bezierCurveTo(.25,.14,.25,.42,.06,.42);h1.lineTo(-.08,.42);h1.closePath();const h2=new THREE.Path();h2.moveTo(-.08,-.42);h2.lineTo(.1,-.42);h2.bezierCurveTo(.33,-.42,.33,-.07,.1,-.07);h2.lineTo(-.08,-.07);h2.closePath();B.holes.push(h1,h2);
 const X={depth:.09,bevelEnabled:true,bevelSize:.02,bevelThickness:.025,bevelSegments:3,curveSegments:24};const bx=(x,y)=>{const q=new THREE.Shape();q.moveTo(x-.075,y-.12);q.lineTo(x+.075,y-.12);q.lineTo(x+.075,y+.12);q.lineTo(x-.075,y+.12);q.closePath();return q};
 for(const f of[0,Math.PI]){const k=new THREE.Group();const m=new THREE.Mesh(new THREE.ExtrudeGeometry([B,bx(-.13,.74),bx(.12,.74),bx(-.13,-.74),bx(.12,-.74)],X),li);m.position.z=T/2-.04;m.rotation.z=-.24;k.add(m);k.rotation.y=f;g.add(k)}return g};
export const make=(canvas,W,H)=>{const r=new THREE.WebGLRenderer({canvas,alpha:true,antialias:true,preserveDrawingBuffer:true});r.setSize(W,H,false);r.toneMapping=THREE.ACESFilmicToneMapping;r.toneMappingExposure=1.05;
 const s=new THREE.Scene();s.environment=softbox(r);const cam=new THREE.PerspectiveCamera(20,W/H,.1,200);const D=40;cam.position.z=D;const U=2*D*Math.tan(Math.PI/18)/H; // world units per px at z=0
 const k=new THREE.DirectionalLight('#fff',1.6);k.position.set(-4,8,9);s.add(k);
 const O={oil:barrel(),gold:bars(),btc:coin()};Object.values(O).forEach(o=>s.add(o));
 // each pose: x,y px centre; s px per unit; rx,ry,rz
 return p=>{for(const n in O){const q=p[n],o=O[n];o.visible=!!q&&q.s>1;if(!o.visible)continue;o.position.set((q.x-W/2)*U,(H/2-q.y)*U,q.z||0);o.scale.setScalar(q.s*U);o.rotation.set(q.rx||0,q.ry||0,q.rz||0);if(n=='gold')o.children.forEach((b,i)=>{const y=q.drop?q.drop[i]:0;b.position.y=[-.55,-.55,.1][i]+y;b.visible=y<8})}r.render(s,cam)}};
