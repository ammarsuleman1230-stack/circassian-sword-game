// Fanu rig + props. Everything is a pure function of time, so frames can render in any order.
const C={body:'#3DBFB8',bodyD:'#2FA8A2',belly:'#FFF3DC',coral:'#FF7F6B',peach:'#FFC2A8',boot:'#F5B83D',bootD:'#DE9F27',navy:'#2B2D42',cheek:'#FF9E9E'};
var c; const D=Math.PI/180;
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)), lerp=(a,b,k)=>a+(b-a)*k, ss=k=>{k=cl(k);return k*k*(3-2*k)};
const back=k=>{k=cl(k);const s=1.9;return 1+(s+1)*Math.pow(k-1,3)+s*Math.pow(k-1,2)};
const rnd=n=>{const x=Math.sin(n*127.1+11.7)*43758.5453;return x-Math.floor(x)};
function kf(t,a){if(t<=a[0][0])return a[0][1];for(let i=1;i<a.length;i++)if(t<a[i][0])return lerp(a[i-1][1],a[i][1],ss((t-a[i-1][0])/(a[i][0]-a[i-1][0])));return a[a.length-1][1]}
function G(name,fn){if(c.group)c.group(name);c.save();fn();c.restore();if(c.endGroup)c.endGroup()}
function ell(x,y,rx,ry,col,rot=0){c.beginPath();c.ellipse(x,y,Math.max(rx,.01),Math.max(ry,.01),rot,0,7);c.fillStyle=col;c.fill()}
function line(pts,w,col){c.beginPath();c.moveTo(pts[0],pts[1]);if(pts.length==6)c.quadraticCurveTo(pts[2],pts[3],pts[4],pts[5]);else c.lineTo(pts[2],pts[3]);c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.strokeStyle=col;c.stroke()}
const BASE={open:.55,droop:0,one:0,wave:0,flut:.15,happy:0,eye:1,brow:0,browY:0,smile:.45,mo:0,aL:18,aR:18,shiver:0,puff:0,lean:0,sq:0,lx:0,ly:0,fan:1,fanRot:0,pk:-1,pv:0};
const EMO={
 calm:{},
 joy:{open:1.1,flut:1,happy:1,smile:1,mo:.8,aL:140,aR:140,browY:8},
 smile:{open:.9,flut:.3,happy:1,smile:1,browY:4},
 sad:{open:.7,droop:1,brow:-1,smile:-.8,aL:4,aR:4,ly:5,sq:.05,flut:0},
 fear:{open:0,flut:0,shiver:1,eye:1.22,brow:-.7,browY:9,smile:-.3,mo:.35,aL:105,aR:105,sq:.1},
 angry:{open:.5,flut:0,brow:1,smile:-.6,puff:1,aL:38,aR:38,shiver:.25},
 curious:{open:.1,one:1,flut:.1,eye:1.1,browY:7,smile:.15,lean:7},
 think:{open:.6,wave:1,flut:0,ly:-7,lx:5,smile:0,aL:12,aR:148,browY:4},
 idea:{open:1.15,flut:.5,eye:1.2,browY:11,smile:.9,mo:.6,aL:60,aR:165,sq:-.07},
 sleep:{open:.1,droop:.6,flut:0,eye:.06,smile:.3,aL:10,aR:10,ly:4,sq:.05},
 hold:{open:.8,flut:.2,smile:.7,aL:78,aR:78,ly:4},
 focus:{open:.45,brow:.35,smile:.1,aL:70,aR:70,ly:5},
 push:{open:.3,brow:.6,smile:-.1,aL:95,aR:95,lean:14,puff:.5},
 shield:{open:1.25,flut:.25,brow:.3,smile:.5,aL:125,aR:125,sq:.03}
};
function emo(t,list){let p={...BASE,...EMO[list[0][1]]};for(let i=1;i<list.length;i++){const k=back((t-list[i][0])/.45);if(t<=list[i][0])break;const q={...BASE,...EMO[list[i][1]]};for(const n in q)p[n]=lerp(p[n],q[n],k)}return p}

// turn: 0 front, 90 facing right, -90 left, 180 back
function fanu(x,y,s,p,o={}){
 p={...BASE,...p};const T=o.t||0,tr=(o.turn||0)*D,ct=Math.cos(tr),st=Math.sin(tr),ph=o.walk;
 const bl=o.noblink?1:(()=>{const b=(T+.7)%3.7;return b<.16?Math.abs(b-.08)/.08:1})();
 const br=Math.sin(T*2.4)*.012,sq=(p.sq||0)+br+(o.sq||0);
 c.save();c.translate(x+(p.shiver?Math.sin(T*55)*2.6*p.shiver:0),y);c.scale(s,s);
 if(!o.noshadow){c.globalAlpha*=.16;ell(0,2+(o.lift||0)/s,105*(1-cl((o.lift||0)/400)),15,'#1d2b4a');c.globalAlpha/=.16}
 c.rotate((o.rot||0)*D);
 const bob=ph!=null?Math.abs(Math.sin(ph))*9:0;
 for(const sd of [-1,1]){const k=ph!=null?Math.sin(ph+(sd>0?Math.PI:0)):0,up=ph!=null?Math.max(0,Math.cos(ph+(sd>0?Math.PI:0)))*20:0;
  const lx=sd*46*ct+k*32*st,ly=-up;
  G(sd<0?'leg_left':'leg_right',()=>{line([sd*42*ct,-52-bob,lx,-20+ly],34,C.bodyD);
   c.translate(lx,ly);const w=36+8*Math.abs(st);c.beginPath();c.moveTo(-26,-34);c.lineTo(26,-34);c.bezierCurveTo(28,-22,w+st*14,-24,w+st*10,-6);c.quadraticCurveTo(w+st*10,0,w-8,0);c.lineTo(-w+8,0);c.quadraticCurveTo(-w+st*10,0,-w+st*10,-6);c.bezierCurveTo(-w+st*14,-24,-28,-22,-26,-34);c.closePath();c.fillStyle=C.boot;c.fill();line([-24,-34,24,-34],11,C.bootD)})}
 c.translate(0,-bob);c.translate(0,-35);c.rotate((p.lean||0)*D*(o.turn?Math.sign(st)||1:1));c.scale(1+sq*.8,1-sq);c.translate(0,35);
 const fan=()=>{c.save();c.translate(0,-292);c.rotate((p.fanRot||0)*D);const mid=[0,4,1,3,2];
  for(const i of mid){const n=i-2,step=lerp(5,33,p.open);let a=n*step+n*p.droop*37+Math.sin(T*13+i*1.3)*5*p.flut+Math.sin(T*1.7+i)*1.5;
   let L=126*(1-p.droop*.25)*(p.fan||1)*(1-Math.abs(n)*.045);if(i==2)L*=1+.32*p.one;else L*=1-.28*p.one;if(i==Math.round(p.pk))L*=1+.45*p.pv;L*=1+.17*p.wave*Math.max(0,Math.sin(T*5-i*1.1));
   G('fan_'+(i+1),()=>{const w=30*(p.fan||1);const sx=Math.sign(ct||1)*Math.max(Math.abs(ct),.3);c.scale(sx,1);c.rotate(a*D);
    c.beginPath();c.moveTo(-9,8);c.bezierCurveTo(-w*.8,-L*.35,-w*1.25,-L,0,-L);c.bezierCurveTo(w*1.25,-L,w*.8,-L*.35,9,8);c.closePath();c.fillStyle=i%2?C.peach:C.coral;c.fill();
    line([0,-L*.22,0,-L*.7],4,i%2?'#FFAE8E':'#EE6957')})}
  c.restore()};
 const arm=sd=>{const a=(sd<0?p.aL:p.aR),z=sd*90*D+tr,ax=Math.sin(z)*98,front=Math.cos(z);let dir=o.fwd?Math.sign(st):Math.abs(ct)>.35?sd*Math.sign(ct):Math.sign(st);
  const sw=ph!=null?Math.sin(ph+(sd>0?0:Math.PI))*32:0;const an=(a+ (Math.abs(ct)<=.35?sw:sw*.4))*D;
  const hx=ax+dir*Math.sin(an)*78,hy=-172+Math.cos(an)*78;
  G(sd<0?'arm_left':'arm_right',()=>{line([ax*.9,-172,ax+dir*Math.sin(an*.7)*44,-172+Math.cos(an*.7)*46,hx,hy],33,C.bodyD);ell(hx,hy,22,22,C.bodyD)});
  return front};
 const af=sd=>Math.cos(sd*90*D+tr);
 if(ct>=0)fan();
 for(const sd of[-1,1])if(af(sd)<-.05)arm(sd);
 G('body',()=>{c.beginPath();c.moveTo(0,-312);c.bezierCurveTo(74,-312,94,-252,110,-172);c.bezierCurveTo(130,-84,88,-34,0,-34);c.bezierCurveTo(-88,-34,-130,-84,-110,-172);c.bezierCurveTo(-94,-252,-74,-312,0,-312);c.closePath();c.fillStyle=C.body;c.fill()});
 G('belly',()=>{if(ct>-.45){const w=78*Math.sqrt(cl((ct+.45)/1.45));const bx=st*(112-w*.98);c.beginPath();ell(bx,-112,w,64,C.belly)}});
 const wr=((o.turn||0)%360+540)%360-180,aw=Math.abs(wr),fa=Math.sign(wr)*(aw<60?aw*.6:aw<90?36+(aw-60)*1.8:aw)*D;
 const at=(deg,R)=>{const a=deg*D+fa;return[Math.sin(a)*R,Math.cos(a)]};
 G('cheeks',()=>{for(const sd of[-1,1]){const[xx,z]=at(sd*42,99);if(z>.12)ell(xx,-196,(17+p.puff*8)*Math.min(1,z*1.35),13+p.puff*7,C.cheek)}});
 for(const sd of[-1,1]){const[xx,z]=at(sd*25,90);if(z<=.1)continue;const zz=Math.min(1,z*1.12);
  G(sd<0?'eye_left':'eye_right',()=>{c.translate(xx+p.lx*z,-230+p.ly);c.scale(zz,1);const h=cl(p.happy);
   if(h>.5){c.beginPath();c.moveTo(-18,7);c.quadraticCurveTo(0,-24,18,7);c.lineWidth=8.5;c.lineCap='round';c.strokeStyle=C.navy;c.stroke()}
   else{const e=p.eye*bl*(1-h);if(e<.18){c.beginPath();c.moveTo(-17,0);c.quadraticCurveTo(0,11,17,0);c.lineWidth=7;c.lineCap='round';c.strokeStyle=C.navy;c.stroke()}else{ell(0,0,18*Math.min(1.15,.6+p.eye*.4),27*e,C.navy);ell(5+p.lx*.6,-9*e+p.ly*.5,6.5,8.5*e,'#fff')}}});
  G(sd<0?'brow_left':'brow_right',()=>{c.translate(xx,-271-p.browY+p.brow*5);c.scale(zz,1);c.rotate(sd*(8-26*p.brow)*D);line([-13,0,13,0],7,C.navy)})}
 {const[xx,z]=at(0,95);if(z>-.02)G('mouth',()=>{c.translate(xx-(z<.3?st*5:0),-187);c.scale(Math.max(z,.5),1);
  const m=p.mo;if(m>.12){const w=15+12*Math.abs(p.smile),h=30*m;c.beginPath();if(p.smile>0){c.moveTo(-w,-4);c.quadraticCurveTo(0,2,w,-4);c.bezierCurveTo(w,h,-w,h,-w,-4)}else c.ellipse(0,4,12,13*m*2,0,0,7);c.closePath();c.fillStyle='#8A2F45';c.fill();if(p.smile>.5&&m>.4)ell(0,h*.55,w*.45,h*.17,'#FF8E8E')}
  else{const q=p.smile;c.beginPath();c.moveTo(-17,-q*5);c.quadraticCurveTo(0,q*13,17,-q*5);c.lineWidth=6;c.lineCap='round';c.strokeStyle=C.navy;c.stroke()}})}
 for(const sd of[-1,1])if(af(sd)>=-.05)arm(sd);
 if(ct<0)fan();
 c.restore();
}
// ---------- props ----------
function seed(x,y,s,rot=0,tuft=1){c.save();c.translate(x,y);c.scale(s,s);c.rotate(rot);if(tuft>0){c.globalAlpha*=tuft;for(let i=-3;i<=3;i++){const a=i*17*D;line([0,-16,Math.sin(a)*52,-16-Math.cos(a)*52],3,'#fff');ell(Math.sin(a)*52,-16-Math.cos(a)*52,6,6,'#fff')}c.globalAlpha/=tuft}
 c.beginPath();c.moveTo(0,-20);c.bezierCurveTo(20,-8,18,20,0,22);c.bezierCurveTo(-18,20,-20,-8,0,-20);c.fillStyle='#8B5A3C';c.fill();ell(-5,2,3.5,8,'#B98058',.2);c.restore()}
function plant(x,y,g,bloom=0,bend=0,T=0,s=1){if(g<=0)return;c.save();c.translate(x,y);c.scale(s,s);const H=230*g,b=(bend+Math.sin(T*1.6)*.04)*H,tx=b,ty=-H+Math.abs(b)*.35;
 line([0,0,b*.15,-H*.6,tx,ty],7+7*g,'#5BAF4E');
 const leaf=(k,sd,L)=>{if(L<=1)return;const lx=b*k*k,ly=-H*k;c.save();c.translate(lx,ly);c.rotate(sd*(58-g*8)*D+bend*.8+Math.sin(T*2+sd)*.05);c.beginPath();c.moveTo(0,0);c.bezierCurveTo(-L*.42,-L*.35,-L*.3,-L*.85,0,-L);c.bezierCurveTo(L*.3,-L*.85,L*.42,-L*.35,0,0);c.fillStyle=sd<0?'#6CC35A':'#7FD069';c.fill();line([0,-L*.15,0,-L*.7],3,'#58A94A');c.restore()};
 const top=1-cl((g-.35)*2);if(top>0){leaf(.97,-1,(30+70*g)*top);leaf(.97,1,(30+70*g)*top)}
 if(g>.35){const k=cl((g-.35)*2);leaf(.35,-1,75*k);leaf(.5,1,75*k)}
 if(g>.6){const k=cl((g-.6)*3);c.translate(tx,ty);c.rotate(bend*.9);c.scale(k,k);flower(bloom,T)}c.restore()}
function flower(b,T=0,a=C.coral,d=C.peach){if(b<.99){c.save();c.globalAlpha*=1-ss(b*2.5);c.beginPath();c.moveTo(0,8);c.bezierCurveTo(-38,-4,-26,-52,0,-66);c.bezierCurveTo(26,-52,38,-4,0,8);c.fillStyle=a;c.fill();c.beginPath();c.moveTo(0,10);c.bezierCurveTo(-34,4,-30,-26,-14,-32);c.lineTo(0,-14);c.lineTo(14,-32);c.bezierCurveTo(30,-26,34,4,0,10);c.fillStyle='#5BAF4E';c.fill();c.restore()}
 if(b>0){const k=back(b);for(let r=0;r<2;r++)for(let i=0;i<5;i++){c.save();c.rotate((i*72+r*36)*D+Math.sin(T*1.3)*.04);c.scale(k,k);const L=r?72:92;c.beginPath();c.moveTo(0,0);c.bezierCurveTo(-34,-L*.4,-36,-L,0,-L);c.bezierCurveTo(36,-L,34,-L*.4,0,0);c.fillStyle=r?a:d;c.fill();c.restore()}ell(0,0,25*k,25*k,'#FFE08A');ell(0,0,14*k,14*k,'#F5B83D')}}
function pot(x,y,s=1,soil=1,wet=0){c.save();c.translate(x,y);c.scale(s,s);c.globalAlpha*=.15;ell(0,2,95,13,'#1d2b4a');c.globalAlpha/=.15;c.beginPath();c.moveTo(-76,-118);c.lineTo(76,-118);c.lineTo(56,-8);c.quadraticCurveTo(54,0,44,0);c.lineTo(-44,0);c.quadraticCurveTo(-54,0,-56,-8);c.closePath();c.fillStyle='#A66BD0';c.fill();
 c.beginPath();c.moveTo(-68,-72);c.quadraticCurveTo(0,-50,68,-72);c.lineWidth=9;c.strokeStyle='#C99BE8';c.stroke();ell(0,-122,88,20,'#8D55B8');ell(0,-125,76,14,'#6B3F90');if(soil>0)ell(0,-124+(1-soil)*8,74*Math.sqrt(soil),13*soil,wet?'#5A3A2C':'#7A4E38');c.restore()}
function can(x,y,s,rot,pour,T){c.save();c.translate(x,y);c.scale(s,s);c.rotate(rot);c.beginPath();c.moveTo(-52,-60);c.lineTo(48,-60);c.lineTo(58,40);c.lineTo(-62,40);c.closePath();c.lineJoin='round';c.fillStyle='#F2789F';c.fill();c.lineWidth=12;c.strokeStyle='#F2789F';c.stroke();line([50,10,95,-20,118,-62],20,'#D95F87');ell(120,-66,13,26,'#D95F87',.9);c.beginPath();c.ellipse(-66,-10,34,38,0,1.2,5.1);c.lineWidth=13;c.strokeStyle='#D95F87';c.stroke();ell(-3,-60,50,9,'#B8446C');c.restore()}
function drop(x,y,s,a=1){c.save();c.globalAlpha*=a;c.translate(x,y);c.scale(s,s);c.beginPath();c.moveTo(0,-18);c.bezierCurveTo(8,-4,12,2,12,8);c.arc(0,8,12,0,Math.PI);c.bezierCurveTo(-12,2,-8,-4,0,-18);c.fillStyle='#6CC6F2';c.fill();ell(-4,8,3,5,'#CDEEFF');c.restore()}
function snail(x,y,s,o={}){const T=o.t||0,h=o.hide||0,str=Math.sin(T*3)*4*(o.move||0);c.save();c.translate(x,y);c.scale(s*(o.dir||1),s);c.globalAlpha*=.14;ell(0,2,80,10,'#1d2b4a');c.globalAlpha/=.14;
 c.beginPath();c.moveTo(-82-str,0);c.quadraticCurveTo(-40,-32,20,-26);c.bezierCurveTo(44,-26,44,-74+40*h,68-20*h,-76+44*h);c.bezierCurveTo(98-20*h,-76+44*h,100-20*h,-30,84+str,0);c.closePath();c.fillStyle='#FFD9A0';c.fill();
 for(const k of[0,1]){const ex=62+k*24-20*h,ey=-116+88*h+Math.sin(T*2+k)*3;line([ex-2,-68+44*h,ex,ey],7,'#FFD9A0');if(o.happy){c.beginPath();c.moveTo(ex-8,ey+3);c.quadraticCurveTo(ex,ey-11,ex+8,ey+3);c.lineWidth=5;c.strokeStyle=C.navy;c.stroke()}else{ell(ex,ey,10,12,C.navy);ell(ex+3,ey-4,3.5,4,'#fff')}}
 c.beginPath();c.moveTo(70,-42);c.quadraticCurveTo(80,-32,90,-44);c.lineWidth=4.5;c.lineCap='round';c.strokeStyle=C.navy;if(h<.4)c.stroke();ell(64-14*h,-42,7,5,C.cheek);
 ell(-14,-66,58,56,'#8FA6F0');c.beginPath();for(let i=0;i<=60;i++){const a=i*.21,r=46*(1-i/64);const X=-14+Math.cos(a+.5)*r,Y=-66+Math.sin(a+.5)*r;i?c.lineTo(X,Y):c.moveTo(X,Y)}c.lineWidth=8;c.strokeStyle='#6B80D6';c.stroke();c.restore()}
function cloud(x,y,s,col='#fff',a=1){c.save();c.globalAlpha*=a;c.translate(x,y);c.scale(s,s);for(const[q,w,r]of[[-70,8,42],[-25,-18,58],[38,-10,50],[82,12,36]])ell(q,w,r,r,col);c.beginPath();c.roundRect(-112,8,230,42,21);c.fillStyle=col;c.fill();c.restore()}
function butterfly(x,y,s,T,col){c.save();c.translate(x,y);c.scale(s,s);const f=Math.abs(Math.sin(T*9));for(const d of[-1,1]){c.save();c.scale(d*(.3+.7*f),1);ell(16,-9,16,14,col,-.4);ell(12,10,11,10,col,.4);c.restore()}line([0,-12,0,14],5,C.navy);c.restore()}
