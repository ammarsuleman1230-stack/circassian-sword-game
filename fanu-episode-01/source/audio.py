# Original score + sound effects, fully synthesized (no samples). usage: audio.py timeline.json out.wav
import sys,json,wave,numpy as np
SR=44100;tl=json.load(open(sys.argv[1]));DUR=300;N=SR*(DUR+4);rng=np.random.default_rng(7)
mus=np.zeros((N,2));fx=np.zeros((N,2))
def put(buf,t,x,g=1,pan=0):
    i=int(t*SR);x=x[:max(0,N-i)];a=(pan+1)*np.pi/4;buf[i:i+len(x),0]+=x*g*np.cos(a)*1.3;buf[i:i+len(x),1]+=x*g*np.sin(a)*1.3
T=lambda d:np.arange(int(d*SR))/SR
def env(n,a=.005,r=.02):
    e=np.ones(n);k=min(int(a*SR),n//2);m=min(int(r*SR),n//2);e[:k]=np.linspace(0,1,k);e[-m:]*=np.linspace(1,0,m);return e
f0=lambda m:440*2**((m-69)/12)
def marimba(m,d=.9):
    t=T(d);f=f0(m);return (np.sin(2*np.pi*f*t)*np.exp(-t*5.5)+.35*np.sin(2*np.pi*f*3.93*t)*np.exp(-t*20))*env(len(t),.003)
def glock(m,d=1.6):
    t=T(d);f=f0(m);return (np.sin(2*np.pi*f*t)*np.exp(-t*3.2)+.3*np.sin(2*np.pi*f*2.76*t)*np.exp(-t*9))*env(len(t),.002)
def pizz(m,d=.6):
    t=T(d);f=f0(m);return sum(np.sin(2*np.pi*f*k*t)/k**1.6*np.exp(-t*(6+2*k)) for k in range(1,6))*env(len(t),.003)
def pad(m,d):
    t=T(d);f=f0(m);v=1+.003*np.sin(2*np.pi*4.5*t)*0;x=sum(np.sin(2*np.pi*f*k*(1+q)*t+k)/k**2.2 for k in(1,2,3) for q in(-.0015,.0015));return x*env(len(t),.5,.7)
def flute(m,d):
    t=T(d);f=f0(m);ph=2*np.pi*f*t+.12*np.sin(2*np.pi*5*t)*np.clip(t*3,0,1);return (np.sin(ph)+.22*np.sin(2*ph)+.07*np.sin(3*ph))*env(len(t),.06,.12)
def noise(d,lo,hi):
    n=int(d*SR);X=np.fft.rfft(rng.standard_normal(n));f=np.fft.rfftfreq(n,1/SR);X*=1/(1+(lo/np.maximum(f,1))**4)/(1+(f/hi)**4);x=np.fft.irfft(X,n);return x/np.abs(x).max()
def gl(f1,f2,d,curve=1,vib=0):
    t=T(d);k=(t/d)**curve;f=f1*(f2/f1)**k*(1+vib*np.sin(2*np.pi*6*t));return np.sin(2*np.pi*np.cumsum(f)/SR)
# ---- music: 120 bpm -> 2 s bars, exactly 150 bars ----
B=.5;MAJ=[(48,[60,64,67]),(45,[57,60,64]),(41,[57,60,65]),(43,[59,62,67])];MIN=[(45,[57,60,64]),(41,[57,60,65]),(38,[57,62,65]),(40,[56,59,64])]
MEL=[[(0,76,1),(1,79,.5),(1.5,81,.5),(2,79,1),(3,76,1)],[(0,72,1),(1,76,1),(2,74,.5),(2.5,72,.5),(3,69,1)],[(0,69,.5),(.5,72,.5),(1,77,1),(2,76,.5),(2.5,72,.5),(3,72,1)],[(0,74,1),(1,79,.5),(1.5,76,.5),(2,74,2)],
     [(0,76,1),(1,79,.5),(1.5,81,.5),(2,84,1),(3,79,1)],[(0,81,1),(1,79,.5),(1.5,76,.5),(2,72,1),(3,76,1)],[(0,77,.5),(.5,76,.5),(1,72,1),(2,74,.5),(2.5,76,.5),(3,77,1)],[(0,74,.5),(.5,76,.5),(1,79,1),(2,72,2)]]
SAD=[[(0,76,1.5),(1.5,74,.5),(2,72,2)],[(0,72,1.5),(1.5,71,.5),(2,69,2)],[(0,74,1.5),(1.5,72,.5),(2,69,2)],[(0,71,2),(2,68,2)]]
# mood: minor?, melody inst, melody gain, plucks per bar, bass, pad gain, perc, transpose
M=dict(party=(0,'marimba',.27,8,1,.045,2),dawn=(0,'flute',.10,4,0,.05,0),happy=(0,'marimba',.24,8,1,.025,1),curious=(0,'pizz',.21,8,1,.025,1),wait=(0,'pizz',.16,8,1,.012,1),busy=(0,'marimba',.24,8,1,.02,1),sad=(1,'flute',.10,2,0,.05,0),gentle=(0,'flute',.11,8,1,.04,1),lullaby=(0,'glock',.12,4,0,.05,0),wonder=(0,'glock',.14,8,1,.055,1),storm=(1,None,0,8,1,.07,0),brave=(0,'flute',.12,8,1,.065,0),triumph=(0,'marimba',.26,8,1,.06,2),finale=(0,'marimba',.27,8,1,.055,2))
def mood(t):
    for s in tl:
        if t<s['t0']+s['d']-.01:return s['mood']
    return tl[-1]['mood']
INS=dict(marimba=lambda m,d:marimba(m),glock=lambda m,d:glock(m),pizz=lambda m,d:pizz(m),flute=lambda m,d:flute(m,d*B*.96))
for b in range(148):
    t0=b*2.;q=b%4
    pm=M[mood(t0)];bs,ch=(MIN if pm[0] else MAJ)[q]
    if pm[5]:
        for m in ch:put(mus,t0,pad(m,2.9),pm[5])
    for (o,m,d) in (SAD[q] if pm[0] else MEL[b%8]):
        w=M[mood(t0+o*B)]
        if w[1]:
            put(mus,t0+o*B,INS[w[1]](m,d),w[2],.12)
            if w[6]==2:put(mus,t0+o*B,glock(m+12),.05,-.3)
    for k in range(8):
        t=t0+k*B/2;w=M[mood(t)]
        if k%(8//w[3])==0:put(mus,t,marimba([ch[0],ch[1],ch[2],ch[1]][(k//(8//w[3]))%4]-(12 if w[0] else 0),.6),.085,-.3)
        if w[4] and k in(0,4):put(mus,t,pizz(bs if k==0 else bs+7,.8),.26)
        if w[6] and k%2:put(mus,t,noise(.05,5000,12000)*np.exp(-T(.05)*70),.045,.35)
        if w[6]==2:
            if k in(0,4):put(mus,t,gl(130,48,.16)*np.exp(-T(.16)*14),.34)
            if k in(2,6):put(mus,t,noise(.12,900,4500)*np.exp(-T(.12)*32),.13,.1)
            if k%2 or k==4:
                for j,m in enumerate(ch):put(mus,t+j*.012,pizz(m+12,.3),.06,.4)
for i,m in enumerate([60,64,67,72,76,84]):put(mus,296+i*.12,glock(m,3),.13)
# ---- effects ----
def ex(d,k):return np.exp(-T(d)*k)
def seq(*p):
    n=max(int((t+.02)*SR)+len(x) for t,x in p);o=np.zeros(n)
    for t,x in p:o[int(t*SR):int(t*SR)+len(x)]+=x
    return o
nd=lambda n:noise(n,300,3000)
def bump(d,p=1):return np.sin(np.pi*T(d)/d)**p
# Fanu's wordless voice: harmonic source shaped by two vowel formants
def voice(ps,d,F1=750,F2=1700,br=.02,am=None):
    t=T(d);f=np.interp(t/d,np.linspace(0,1,len(ps)),ps)*(1+.012*np.sin(2*np.pi*6.5*t));ph=2*np.pi*np.cumsum(f)/SR;x=np.zeros(len(t))
    for k in range(1,14):
        h=f*k;x+=np.sin(k*ph)*(np.exp(-((h-F1)/330)**2)+.45*np.exp(-((h-F2)/420)**2)+.10/k)
    x+=br*noise(d,1500,6000);x/=np.abs(x).max();e=env(len(t),.025,min(.09,d*.4));return x*e
def laugh(base,n,gap=.155):return seq(*[(i*gap,voice([base*(1.12-.035*i),base*(1.3-.035*i),base*(.98-.035*i)],.115,800,2000,.05)*(1-.05*i)) for i in range(n)])
def G5(i):
    m=[72,76,79,81,84][i];x=marimba(m,.7);y=glock(m+12,.7);return .3*x+.13*y
FX=dict(
 **{f'n{i}':(lambda i=i:G5(i)) for i in range(5)},
 giggle=lambda:.24*laugh(470,6),giggle2=lambda:.2*laugh(720,5,.13),
 ooh=lambda:.22*voice([400,560,500],.45,430,1000),aww=lambda:.21*voice([470,430,300],.7,720,1250),
 hmm=lambda:.2*voice([330,350,420],.5,320,800,.0),gasp=lambda:.24*voice([480,760],.22,800,1900,.25),
 ah=lambda:.2*voice([420,520],.4,850,1500,.12),ah2=lambda:.24*voice([500,680],.45,850,1500,.12),
 achoo=lambda:.38*seq((0,noise(.22,1800,8000)*bump(.22,.5)),(.12,voice([720,520,380],.35,480,1100,.15))),
 grr=lambda:.2*voice([260,300,250],.5,450,1100,.05)*(1+.5*np.sin(T(.5)*2*np.pi*26))/1.5,
 yawn=lambda:.17*voice([360,520,470,280],1.1,700,1200,.06),boo=lambda:.26*voice([420,640,560],.4,430,950),
 smooch=lambda:.25*seq((0,gl(900,1900,.07)*bump(.07)),(.07,noise(.03,1500,6000)*.5)),
 tada=lambda:.13*seq(*[(i*.09,marimba(m,1.2)+.6*glock(m+12,1.2)) for i,m in enumerate([67,72,76])],(.27,sum(marimba(m,1.4)+.5*glock(m+12,1.4) for m in(72,76,79,84))*.7)),
 splat=lambda:.36*seq((0,gl(260,70,.18)*ex(.18,12)),(0,noise(.3,300,2800)*ex(.3,12))),
 swish=lambda:.26*noise(.6,600,5000)*bump(.6,2),
 sparkle=lambda:.1*seq(*[(i*.05,glock(m,.8)) for i,m in enumerate([96,93,91,88,84,81])]),
 bird=lambda:.10*seq(*[(i*.17,gl(2600+300*(i%2),3700,.11)*bump(.11)) for i in range(4)]),
 door=lambda:.2*seq((0,gl(300,430,.25)*bump(.25)*.5),(.28,gl(180,90,.1)*ex(.1,25))),
 pop=lambda:.3*gl(320,980,.09)*env(int(.09*SR),.004,.03),
 step=lambda:.16*gl(210,120,.08)*ex(.08,35),
 whoosh=lambda:.28*noise(.7,400,2600)*bump(.7,2),
 chime=lambda:.17*seq(*[(i*.08,glock(m)) for i,m in enumerate([84,88,91,96])]),
 boing=lambda:.2*gl(190,460,.32,.6,.05)*ex(.32,6)*env(int(.32*SR)),
 wind=lambda:.22*noise(5,150,700)*bump(5)*(1+.4*np.sin(T(5)*4)),
 curious=lambda:.14*seq((0,flute(76,.16)),(.2,gl(f0(79),f0(83),.3)*env(int(.3*SR),.04,.1))),
 ding=lambda:.22*seq((0,glock(88)),(.1,glock(93))),
 thud=lambda:.4*gl(150,60,.2)*ex(.2,16),
 plop=lambda:.32*gl(700,240,.12)*ex(.12,14)+0,
 pat=lambda:.22*noise(.09,150,1300)*ex(.09,40),
 tick=lambda:.13*marimba(88,.12),
 pour=lambda:.13*noise(2.3,700,4200)*bump(2.3,.4)*(1+.4*np.sin(T(2.3)*37)*np.sin(T(2.3)*23)),
 splash=lambda:.26*noise(.6,500,5000)*ex(.6,7)*env(int(.6*SR)),
 slip=lambda:.17*gl(1250,330,.5,1,.02)*env(int(.5*SR),.02,.05),
 sad=lambda:.13*seq((0,gl(f0(72),f0(71),.4,1,.01)*env(int(.4*SR),.05,.08)),(.45,gl(f0(69),f0(64),.8,1,.012)*env(int(.8*SR),.05,.3))),
 slide=lambda:.07*seq(*[(i*.45,noise(.35,300,1500)*bump(.35)) for i in range(5)]),
 drag=lambda:.17*noise(2.2,120,800)*bump(2.2,.5)*(1+.5*np.sin(T(2.2)*28)),
 drop=lambda:.26*gl(850,1500,.07)*ex(.07,22),
 cricket=lambda:.035*seq(*[(i*.055+(i//4)*.2,np.sin(2*np.pi*4300*T(.035))*bump(.035)) for i in range(12)]),
 crack=lambda:.3*seq(*[(x,noise(.03,900,5000)*ex(.03,90)) for x in(0,.07,.2,.26)]),
 grow=lambda:.12*gl(260,780,1.6,1,.012)*bump(1.6,.7),
 thunder=lambda:.3*noise(3,35,170)*ex(3,1.3)*env(3*SR,.25,.6),
 patter=lambda:.10*seq(*[(i*.21+rng.random()*.1,gl(500,340,.06)*ex(.06,40)) for i in range(12)]),
 tremble=lambda:.1*seq(*[(i*.09,marimba(67+(i%2),.12)*(.3+i/45)) for i in range(38)]),
 bloom=lambda:.17*seq(*[(i*.07,glock(m)) for i,m in enumerate([72,76,79,84,88,91,96,100])]))
for s in tl:
    for t,n in s['sfx']:
        if n=='rain':
            d=s['d']-t+.2 if s['name']=='storm' else s['d'];x=noise(d,900,7000);e=np.interp(T(d),[0,1.2,d-(.4 if s['name']=='storm' else 5),d],[0 if s['name']=='storm' else .8,1,1 if s['name']=='storm' else .8,0 if s['name']!='storm' else 0]);put(fx,s['t0']+t,x*e*.085)
        else:put(fx,max(0,s['t0']+t-(.5 if n=='swish' else 0)),FX[n](),1.25 if n not in('step','cricket') else 1,rng.uniform(-.25,.25))
# light room reverb
def rev(x,mix):
    n=int(1.3*SR);o=x.copy();L=1<<int(np.ceil(np.log2(len(x)+n)))
    for ch in(0,1):
        ir=rng.standard_normal(n)*np.exp(-T(1.3)*5.5);ir/=np.sqrt((ir**2).sum());o[:,ch]+=mix*np.fft.irfft(np.fft.rfft(x[:,ch],L)*np.fft.rfft(ir,L),L)[:len(x)]
    return o
def save(x,p):
    x=x[:DUR*SR];x[-int(.6*SR):]*=np.linspace(1,0,int(.6*SR))[:,None]
    w=wave.open(p,'wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((np.clip(x,-1,1)*32767).astype('<i2').tobytes());w.close()
m=rev(mus,.24)*.8;f=rev(fx,.14)
lv=np.abs(f).max(1);w=int(.06*SR);cs=np.cumsum(np.r_[0,lv]);sm=np.zeros(len(lv));sm[w:]=(cs[w+1:]-cs[1:-w])/w  # music ducks a little under effects
m=m*(1-.4*np.clip(sm*7,0,1))[:,None];k=1.25/np.abs(m+f).max();m*=k;f*=k;k=1;o=sys.argv[2];save(m*.6,o+'/music.wav');save(f*.6,o+'/sfx.wav');save(np.tanh((m+f)*.95),o+'/mix.wav');print('peak gain',k,'music rms',np.sqrt(((m*k)**2).mean()),'sfx rms',np.sqrt(((f*k)**2).mean()))
