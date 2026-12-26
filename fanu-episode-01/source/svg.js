// Exports Fanu as layered SVG (one named group per body part). node svg.js outDir
const fs=require('fs'),vm=require('vm'),O=process.argv[2];const src=fs.readFileSync(__dirname+'/rig.js','utf8');
class Ctx{constructor(){this.m=[1,0,0,1,0,0];this.st=[];this.globalAlpha=1;this.d='';this.out=[]}
 save(){this.st.push([this.m.slice(),this.globalAlpha])}restore(){[this.m,this.globalAlpha]=this.st.pop()}
 mul(n){const[a,b,c,d,e,f]=this.m,[g,h,i,j,k,l]=n;this.m=[a*g+c*h,b*g+d*h,a*i+c*j,b*i+d*j,a*k+c*l+e,b*k+d*l+f]}
 translate(x,y){this.mul([1,0,0,1,x,y])}scale(x,y){this.mul([x,0,0,y,0,0])}rotate(a){this.mul([Math.cos(a),Math.sin(a),-Math.sin(a),Math.cos(a),0,0])}
 beginPath(){this.d=''}p(k,...a){this.d+=k+a.map(v=>+v.toFixed(2)).join(' ')}moveTo(...a){this.p('M',...a)}lineTo(...a){this.p('L',...a)}bezierCurveTo(...a){this.p('C',...a)}quadraticCurveTo(...a){this.p('Q',...a)}closePath(){this.d+='Z'}
 ellipse(x,y,rx,ry){this.d+=`M${(x-rx).toFixed(2)} ${y.toFixed(2)}a${rx.toFixed(2)} ${ry.toFixed(2)} 0 1 0 ${(2*rx).toFixed(2)} 0a${rx.toFixed(2)} ${ry.toFixed(2)} 0 1 0 ${(-2*rx).toFixed(2)} 0Z`}
 el(s){this.out.push(`<path transform="matrix(${this.m.map(v=>v.toFixed(4)).join(' ')})" d="${this.d}" ${s}/>`)}
 fill(){this.el(`fill="${this.fillStyle}"`)}stroke(){this.el(`fill="none" stroke="${this.strokeStyle}" stroke-width="${this.lineWidth}" stroke-linecap="round" stroke-linejoin="round"`)}
 group(n){this.out.push(`<g id="${n}">`)}endGroup(){this.out.push('</g>')}}
const run=(turn,pose)=>{const x=new Ctx(),e={Math,X:x};vm.runInNewContext(src+`;c=X;fanu(500,900,2,{...BASE,...(EMO['${pose}']||{}),open:EMO['${pose}'].open??.95,flut:0,shiver:0},{t:0,turn:${turn},noblink:1,noshadow:1})`,e);return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000" width="2000" height="2000">\n${x.out.join('\n')}\n</svg>`};
for(const[n,t,p]of[['front',0,'calm'],['side',90,'calm'],['back',180,'calm'],...['joy','sad','fear','angry','curious','think','idea','sleep'].map(e=>['emotion_'+e,0,e])])fs.writeFileSync(`${O}/fanu_${n}.svg`,run(t,p));
