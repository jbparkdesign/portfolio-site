/* Deterministic Biome Lighting loop. Run with puppeteer-core available in NODE_PATH.
   node render-biome.cjs <repo> <lottie-directory> <output.mp4> [--stills]
   FFMPEG may point to an ffmpeg executable. Native card animation runs at 24fps;
   the composition retains the original 526-frame, 30fps exported timeline. */
const fs = require('node:fs');
const path = require('node:path');
const {spawn} = require('node:child_process');
const puppeteer = require('puppeteer-core');
const [repo, input, output, mode] = process.argv.slice(2);
const names = ['pacific sunset','canyon glow','desert snow','glacier fog','pine valley','alpine lake','twilight trail'];
(async () => {
 const browser = await puppeteer.launch({executablePath:process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true,args:['--no-sandbox','--allow-file-access-from-files']});
 const page = await browser.newPage();
 await page.setViewport({width:2200,height:1236,deviceScaleFactor:1});
 page.on('pageerror', e=>process.stderr.write(String(e)+'\n'));
 await page.setContent('<html><body style="margin:0"><canvas id="stage" width="2200" height="1236"></canvas><div id="cards" style="position:absolute;left:-10000px"></div></body></html>');
 await page.addScriptTag({path:path.join(repo,'assets/js/lottie.min.js')});
 await page.evaluate(async ({data,font})=>{
  const face=new FontFace('Biome','url(data:font/otf;base64,'+font+')',{weight:'700'}); await face.load();document.fonts.add(face);
  window.cards=await Promise.all(data.map(animationData=>new Promise(resolve=>{
   const container=document.createElement('div');container.style='width:326px;height:489px';document.querySelector('#cards').append(container);
   const a=lottie.loadAnimation({container,renderer:'svg',loop:false,autoplay:false,animationData,rendererSettings:{dpr:1,clearCanvas:true}});
   a.setSubframe(false);a.addEventListener('DOMLoaded',()=>{a.goToAndStop(0,true);resolve(a)});
  })));
  // SVG rendering preserves the exported matte/gradient layers, including Twilight.
  window.frames=[];
  for(const a of cards){
   const sequence=[];
   for(let f=0;f<60;f++){
    a.goToAndStop(f,true);
    const svg=a.renderer.svgElement;svg.setAttribute('width','326');svg.setAttribute('height','489');
    const url=URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(svg)],{type:'image/svg+xml'}));
    const img=new Image();img.src=url;await img.decode();
    const c=document.createElement('canvas');c.width=326;c.height=489;c.getContext('2d').drawImage(img,0,0,326,489);sequence.push(c);URL.revokeObjectURL(url);
   }
   frames.push(sequence);
  }
  const colors=['#ff5c00','#ffcd83','#fffaec','#9cffe7','#7ef9a1','#7adfff','#882eee'];
  const swatches=['#ff4e00','#ffd08a','#fffbea','#97ffe1','#86ff9d','#78dff9','#871aff'];
  const labels=['Pacific sunset','Canyon glow','Desert snow','Glacier fog','Pine valley','Alpine lake','Twilight trail'];
  const ctx=document.querySelector('#stage').getContext('2d');
  const mod=(a,n)=>(a%n+n)%n;
  // CSS cubic-bezier(0, .18, .2, 1): invert the x coordinate first.
  // One shared progress drives the whole selection response.
  function ease(x){
   if(x<=0)return 0;if(x>=1)return 1;
   let lo=0,hi=1;
   for(let i=0;i<24;i++){
    const u=(lo+hi)/2, bx=.6*(1-u)*u*u+u*u*u;
    if(bx<x)lo=u;else hi=u;
   }
   const u=(lo+hi)/2;
   return .54*(1-u)*(1-u)*u+3*(1-u)*u*u+u*u*u;
  }
  function color(a,b,p){let aa=a.match(/\w\w/g).map(v=>parseInt(v,16)),bb=b.match(/\w\w/g).map(v=>parseInt(v,16));return 'rgb('+aa.map((v,i)=>Math.round(v+(bb[i]-v)*p)).join(',')+')'}
  function round(x,y,w,h,r,fill){ctx.beginPath();ctx.roundRect(x,y,w,h,r);if(fill){ctx.fillStyle=fill;ctx.fill()}}
  window.render=t=>{
   // Seven 2.5-second selections; first transition begins at 1 2/3 seconds.
   const cycle=17.5, phase=(t+1/3)/2.5, step=Math.floor(phase), local=(phase-step)*2.5;
   const outgoing=mod(step,7), incoming=mod(step+1,7);
   const p=ease(Math.max(0,Math.min(1,(local-2)/.5)));
   const colorOut=outgoing, colorIn=incoming, colorP=p;
   const bg=color(colors[colorOut].slice(1),colors[colorIn].slice(1),colorP);
   ctx.fillStyle=bg;ctx.fillRect(0,0,2200,1236);
   ctx.save();ctx.shadowColor='#0006';ctx.shadowBlur=58;ctx.shadowOffsetY=22;round(820,175,560,887,48,'#1a1a1a');ctx.restore();
   // The selection panel stays solid dark; biome colors belong to the stage.
   const poses=[];
   for(let i=0;i<7;i++){
    const start=i*2.5-5/6;const elapsed=mod(t-start,cycle);
    const nativeFrame=Math.min(59,Math.floor(elapsed*24));
    poses.push(frames[i][nativeFrame]);
   }
   // Periodic copies keep both outer edges continuous through the wrap.
   for(let offset=-4;offset<=4;offset++){
    const idx=mod(step+offset,7), influence=offset===0?1-p:offset===1?p:0;
    const w=255+71*influence,h=w*1.5,x=1100+(offset-p)*374-w/2,y=297-57*influence;
    ctx.save();round(x,y,w,h,28*w/326);ctx.clip();ctx.drawImage(poses[idx],x,y,w,h);ctx.restore();
   }
   ctx.font='700 40px Biome';ctx.textAlign='center';ctx.textBaseline='alphabetic';ctx.fillStyle='#f9f9f9';
   // Shared text bounds prevent the label from shifting between biomes.
   // Equal 64px visible gaps: artwork → title → swatches.
   const metrics=labels.map(label=>ctx.measureText(label));
   const ascent=Math.max(...metrics.map(m=>m.actualBoundingBoxAscent));
   const descent=Math.max(...metrics.map(m=>m.actualBoundingBoxDescent));
   const titleY=729+64+ascent, swatchY=titleY+descent+64+24;
   ctx.globalAlpha=1-colorP;ctx.fillText(labels[colorOut],1100,titleY);ctx.globalAlpha=colorP;ctx.fillText(labels[colorIn],1100,titleY);ctx.globalAlpha=1;
   for(let i=0;i<7;i++){
    const selected=(i===colorOut?1-colorP:0)+(i===colorIn?colorP:0);const x=908+64*i;
    ctx.beginPath();ctx.arc(x,swatchY,18+6*selected,0,Math.PI*2);ctx.lineWidth=4;ctx.strokeStyle=swatches[i];ctx.stroke();
    if(selected>0){ctx.globalAlpha=selected;ctx.fillStyle=swatches[i];ctx.fill();ctx.globalAlpha=1}
   }
   return document.querySelector('#stage').toDataURL('image/png').split(',')[1];
  };
 },{data:names.map(n=>JSON.parse(fs.readFileSync(path.join(input,n+'.json'),'utf8'))),font:fs.readFileSync(path.join(repo,'fonts/NHaasGroteskTXPro-75Bd.otf')).toString('base64')});
 if(mode==='--stills'){
  for(const [i,t] of [0,2.5,5,7.5,10,12.5,15].entries())fs.writeFileSync(output+'-'+i+'.png',Buffer.from(await page.evaluate(t=>render(t),t),'base64'));
 }else{
  const ff=spawn(process.env.FFMPEG||'ffmpeg',['-y','-f','image2pipe','-framerate','30','-i','pipe:0','-an','-c:v','libx264','-preset','medium','-crf','19','-pix_fmt','yuv420p','-movflags','+faststart','-color_primaries','bt709','-color_trc','bt709','-colorspace','bt709',output],{stdio:['pipe','ignore','pipe']});
  let err='';ff.stderr.on('data',v=>{err=(err+v).slice(-3000)});
  const done=new Promise((resolve,reject)=>ff.on('close',code=>code?reject(new Error(err)):resolve()));
  for(let f=0;f<526;f++){
   const b=Buffer.from(await page.evaluate(t=>render(t),f/30),'base64');
   if(!ff.stdin.write(b))await new Promise(r=>ff.stdin.once('drain',r));
   if(f%90===0)process.stdout.write(`Rendered ${f}/526\n`);
  }
  ff.stdin.end();await done;process.stdout.write('Completed '+output+'\n');
 }
 await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});
