// node shot.js <expr-file|sheet|emosheet|t1,t2,...> outprefix [scale]
const {chromium}=require('playwright'),fs=require('fs');(async()=>{const b=await chromium.launch(),p=await b.newPage();p.on('pageerror',e=>console.log('ERR',e.message));await p.setContent('<canvas id=k></canvas>');
for(const f of['rig.js','sheet.js','episode.js'])if(fs.existsSync(f))await p.addScriptTag({content:fs.readFileSync(f,'utf8')});
const a=process.argv[2],out=process.argv[3],S=+(process.argv[4]||1);const save=(d,n)=>fs.writeFileSync(n,Buffer.from(d.split(',')[1],'base64'));
if(/sheet/.test(a))save(await p.evaluate(([a,S])=>{const k=document.getElementById('k');k.width=1920*S;k.height=1080*S;(a=='sheet'?sheet:emosheet)(k.getContext('2d'),k.width,k.height);return k.toDataURL()},[a,S]),out);
else if(a=='grid'){const ts=process.argv[5].split(',').map(Number);save(await p.evaluate(([ts,S])=>{const cols=4,W=1920*S,H=1080*S,k=document.getElementById('k');k.width=W*cols;k.height=H*Math.ceil(ts.length/cols);const g=k.getContext('2d'),q=document.createElement('canvas');q.width=W;q.height=H;ts.forEach((t,i)=>{render(q.getContext('2d'),t,S);g.drawImage(q,(i%cols)*W,Math.floor(i/cols)*H)});return k.toDataURL('image/jpeg',.88)},[ts,S]),out)}
await b.close()})()
