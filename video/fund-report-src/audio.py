import numpy as np,wave,json,subprocess
sr=48000;t=lambda d:np.arange(int(sr*d))/sr;S={}
def tone(f,d,dec,h=(1,.25,.1)):
    u=t(d);return sum(a*np.sin(2*np.pi*f*(k+1)*u) for k,a in enumerate(h))*np.exp(-u*dec)*np.minimum(1,u*400)
def seq(n,*e):
    x=np.zeros(int(sr*(max(s+d for s,_,d,_ in e)+.05)))
    for s,f,d,c in e:
        y=tone(f,d,c);i=int(s*sr);x[i:i+len(y)]+=y
    S[n]=x
seq('key',(0,1900,.05,90));seq('ping',(0,1175,.35,14),(.05,1760,.35,12))
seq('ok',(0,1319,.2,16),(.08,1976,.6,8));seq('wait',(0,740,.14,24),(.17,988,.2,22))
seq('win',*[(i*.075,f,.9,5) for i,f in enumerate((784,988,1175,1568,1976,2349))])
seq('boot',*[(i*.05,f,.18,20) for i,f in enumerate((440,660,880,1320))])
seq('low',(0,392,.2,14),(.12,294,.45,9))
seq('count',*[(i*.034,900+i*45,.035,60) for i in range(18)])
u=t(.45);S['sent']=np.sin(2*np.pi*np.cumsum(500+1500*(u/.45)**2)/sr)*np.sin(np.pi*u/.45)**.7
def load(p):
    r=subprocess.run(['ffmpeg','-v','error','-i',p,'-ac','1','-ar',str(sr),'-f','f32le','-'],capture_output=True);return np.frombuffer(r.stdout,np.float32)
P={**{n:f'public/re/{n}.wav' for n in('fly','boom','riser')},'pop':'public/sfx/pop.wav',**{n:f'public/fz/{n}.wav' for n in('coin','thud','stamp','latch','flut')}}
for n,p in P.items():S[n]=load(p)
J=json.load(open('out/sfx.json'));N=int(J['DUR']*sr);L=np.zeros(N+sr*4);R=L.copy()
for i,(s,n,g,*r) in enumerate(J['L']):
    x=S[n]/np.abs(S[n]).max()*g*.55;r=r[0] if r and r[0] else 1
    x=np.interp(np.arange(0,len(x)-1,r),np.arange(len(x)),x);k=max(0,int((s+J['OFF'])*sr));w=((i*5)%7-3)/3*.22
    if n in('boom','thud','riser','stamp'):w=0
    L[k:k+len(x)]+=x*(1-w);R[k:k+len(x)]+=x*(1+w)
o=np.stack([L,R],1)[:N]
# quiet digital pulse under everything so there is no dead air
u=np.arange(N)/sr;b=60/110;ph=u%b;bar=(u//b)%4
pulse=np.sin(2*np.pi*np.where(bar==0,110,82.4)*ph)*np.exp(-ph*9)*np.minimum(1,ph*300)*.085
q=u%(b/2);blip=np.sin(2*np.pi*np.array([1320,990,1175,880])[((u//(b/2))%4).astype(int)]*q)*np.exp(-q*45)*np.minimum(1,q*500)*.022
air=(np.sin(2*np.pi*110*u)+.6*np.sin(2*np.pi*164.8*u+np.sin(u*.7))+.4*np.sin(2*np.pi*220.6*u))*.012*(1+.4*np.sin(u*1.3))
o+=(pulse+blip+air)[:,None]
# short digital room so the effects sit together
for d,g in((.043,.16),(.071,.12),(.113,.09),(.19,.05)):
    k=int(d*sr);o[k:]+=g*o[:-k,::-1]
o[-int(.4*sr):]*=np.linspace(1,0,int(.4*sr))[:,None]
def save(n,x):
    w=wave.open(n,'w');w.setnchannels(2);w.setsampwidth(2);w.setframerate(sr);w.writeframes((np.clip(x,-1,1)*32767).astype('<i2').tobytes());w.close()
save('out/a_fx.wav',o/np.abs(o).max()*.95)
db=[int(round(20*np.log10(np.sqrt((o[i:i+sr]**2).mean())+1e-6))) for i in range(0,N-sr,sr)];print(db)
