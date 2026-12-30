// Slice the original transparent artwork using the same canvas codec as koko-icons.cjs.
const fs=require('node:fs'),{chromium}=require('playwright-core');
const worlds=require('../materi-v117/dunia-baru-v117.json').worlds;
(async()=>{
 const b=await chromium.launch({channel:process.env.BROWSER_CHANNEL||'msedge'});
 try{
 const pg=await b.newPage();
 const crop=async(file,cells)=>{
  const src=fs.readFileSync('tools/artwork/'+file+'200.png').toString('base64');
  const out=await pg.evaluate(async({src,cells})=>{
   const im=new Image();im.src='data:image/png;base64,'+src;await im.decode();
   return cells.map(([name,x1,y1,x2,y2,dim,opaque])=>{
     const c=document.createElement('canvas');c.width=c.height=dim;
     const d=c.getContext('2d');d.imageSmoothingQuality='high';
     const w=(x2-x1)*im.width,h=(y2-y1)*im.height;
     const s=(dim-(opaque?0:6))/Math.max(w,h);
     d.drawImage(im,x1*im.width,y1*im.height,w,h,(dim-w*s)/2,(dim-h*s)/2,w*s,h*s);
     if(!opaque){
       const a=d.getImageData(0,0,dim,dim),p=a.data;
       for(let i=3;i<p.length;i+=4)p[i]=Math.max(0,(p[i]-38)*255/217);
       d.putImageData(a,0,0);
     }
     return c.toDataURL(name.endsWith('.png')?'image/png':'image/webp',.94).split(',')[1]
   })
  },{src,cells});
  cells.forEach(([f],i)=>fs.writeFileSync(f.endsWith('.png')?'tools/artwork/'+f:'web/assets/'+f+'.webp',Buffer.from(out[i],'base64')));
 };
 const rows=[0,194,367,496,650],cols=[0,165,327,488,650];
 await crop('people',['koko-',null,'head-','medali-'].flatMap((p,j)=>!p?[]:worlds.map(({id},i)=>[p+id+(j===2?'.png':''),cols[i]/650,rows[j]/650,cols[i+1]/650,rows[j+1]/650,j===0?400:320])));
 // One illustration and five distinct landmarks per world. Coordinates in source pixels.
 const cuts={
   dokter:[[0,501,1008,1536],[0,507,987,1536],509],
   arsitek:[[0,496,1056,1536],[0,512,1020,1536],506],
   koki:[[0,492,1012,1536],[0,497,1004,1536],516],
   detektif:[[0,504,1001,1536],[0,511,987,1536],491]
 };
 for(const {id,stops} of worlds){
   if(!fs.existsSync('tools/artwork/'+id+'200.png'))throw Error('Atlas hilang: '+id);
   const rows=cuts[id];
   const names=['teman-'+id,...stops.map(s=>s.aset.slice(0,-5))];
   await crop(id,names.map((name,i)=>{
     const j=i%3,row=rows[Math.floor(i/3)];
     return [name,row[j]/1536,i<3?0:rows[2]/1024,row[j+1]/1536,i<3?rows[2]/1024:1,i?320:360];
   }));
 }
 await crop('maps',worlds.map(({id},i)=>['langit-'+id,i%2/2+.002,Math.floor(i/2)/2+.002,i%2/2+.498,Math.floor(i/2)/2+.498,640,true]));
 }finally{await b.close()}
})();
