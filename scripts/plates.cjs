// Makes the print plates for every picture in public/pictures; skips ones that exist. Run: node scripts/plates.cjs . 0 1 (project folder, worker number, number of workers)
/* eslint-disable @typescript-eslint/no-require-imports */
const [,,N,w,ws]=process.argv,sharp=require('sharp'),fs=require('fs');sharp.concurrency(1);
(async()=>{const files=fs.readdirSync(N+'/public/pictures').filter(f=>f.endsWith('.webp')).filter((_,i)=>i%ws==w);const S=600;
for(const f of files){const id=f.slice(0,-5);let data,soft;
 for(const style of ['fine','big','lines','lino'])for(const ink of ['a','b']){const out=`${N}/public/print/${id}-${ink}-${style}.webp`;if(fs.existsSync(out))continue;
  data??=await sharp(`${N}/public/pictures/${f}`).resize(S,S,{kernel:'cubic'}).ensureAlpha().raw().toBuffer();
  const raw=j=>ink==='a'?1-(data[j+1]*.8+data[j+2]*.2)/255:1-(data[j]*.75+data[j+1]*.25)/255;
  const at=(x,y)=>(Math.min(S-1,Math.max(0,Math.round(y)))*S+Math.min(S-1,Math.max(0,Math.round(x))))*4;
  const o=Buffer.alloc(S*S*4,255),clamp=v=>Math.max(0,Math.min(1,v));let px;
  if(style==='lino'){ // hard-edged: everything but the highlights in one ink, the darkest third in the other
   soft??=await sharp(`${N}/public/pictures/${f}`).resize(S,S,{kernel:'cubic'}).ensureAlpha().blur(3.5).raw().toBuffer();const L=j=>1-(soft[j]*.3+soft[j+1]*.5+soft[j+2]*.2)/255,v=[];for(let j=0;j<data.length;j+=16)if(data[j+3]>200)v.push(L(j));v.sort((a,b)=>a-b);
   const t=v[Math.floor(v.length*(ink==='a'?.1:.66))];px=(x,y)=>{const j=at(x,y);return clamp((L(j)-t)*60+.5)*data[j+3]/255}
  }else{const P=style==='fine'?7:style==='big'?11.5:9,t=(style==='lines'?(ink==='a'?65:20):(ink==='a'?15:45))*Math.PI/180,c=Math.cos(t),s=Math.sin(t);
   px=(x,y)=>{const u=(x*c+y*s)/P,q=(-x*s+y*c)/P,cu=style==='lines'?u:Math.floor(u)+.5,cv=Math.floor(q)+.5,j=at((cu*c-cv*s)*P,(cu*s+cv*c)*P);
    let k=raw(j);k=Math.min(1,ink==='a'?k*1.05+.1:k*.92+.05)*data[j+3]/255;if(k<=.02)return 0;
    return style==='lines'?clamp((k*.52+.04-Math.abs(q-cv))*P/1.4+.5):clamp((Math.sqrt(k)*.74-Math.hypot(u-cu,q-cv))*P/1.4+.5)}}
  for(let y=0,i=3;y<S;y++)for(let x=0;x<S;x++,i+=4)o[i]=Math.round(px(x,y)*7)/7*255;
  await sharp(o,{raw:{width:S,height:S,channels:4}}).webp({lossless:true}).toFile(out)}}})()
