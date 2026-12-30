// Anatomical landmarks in a normalized 150-square frame. Eyes, wrist and glove size.
const rigs={
 orbit:[70,46,101,40,122,72,17],laut:[70,51,97,46,116,73,14],
 rimba:[68,51,95,46,115,73,14],es:[70,46,96,41,113,70,14],
 nusantara:[70,46,100,40,120,72,17],batik:[71,48,97,43,114,70,13],
 surya:[67,48,93,42,110,70,14],prasejarah:[70,49,96,44,114,71,13],
 pertanian:[71,49,97,44,114,71,13],bajak:[71,49,97,44,114,71,13],
 robotika:[71,49,97,44,114,71,13],kerajaan:[71,49,97,44,114,71,13],
 transportasi:[71,49,97,44,114,71,13],laboratorium:[71,49,97,44,114,71,13],
 dokter:[71,49,97,44,116,70,14],arsitek:[69,49,96,44,113,70,14],
 koki:[67,50,93,44,112,71,14],detektif:[64,49,91,44,111,70,14]
};
const fs=require('node:fs'),{chromium}=require('playwright-core');
(async()=>{
 const b=await chromium.launch({channel:process.env.BROWSER_CHANNEL||'msedge'});
 try{
 const p=await b.newPage();
 for(const [name,points] of Object.entries(rigs)){
   const src=fs.readFileSync('web/assets/koko'+(name==='orbit'?'':'-'+name)+'.webp').toString('base64');
   const atlas=await p.evaluate(async({points,src})=>{
    const im=new Image();im.src='data:image/webp;base64,'+src;await im.decode();
    const c=document.createElement('canvas');c.width=3*450;c.height=450;
    const g=c.getContext('2d');g.scale(3,3);g.imageSmoothingQuality='high';
    const s=150/Math.max(im.width,im.height),draw=()=>g.drawImage(im,(150-s*im.width)/2,(150-s*im.height)/2,s*im.width,s*im.height);
    const [x1,y1,x2,y2,x,y,r]=points;
    draw();
    function glove(delta){
      g.beginPath();g.moveTo(x-5+delta,y-6);g.lineTo(x-1+delta,y-r-6);g.lineTo(150,y-r-10);
      g.lineTo(150,y+5-delta);g.lineTo(x+4+delta,y+5-delta);g.closePath();
    }
    g.save();g.globalCompositeOperation='destination-out';glove(1.7);g.fill();g.restore();
    g.translate(150,0);g.save();glove(0);g.clip();draw();g.restore();
    g.translate(150,0);
    for(const [ex,ey] of [[x1,y1],[x2,y2]]){
      g.save();g.translate(ex,ey);g.rotate(-.17);
      const radius=(x2-x1)*.295;
      const shade=g.createRadialGradient(0,-2,1,0,0,radius*1.16);
      shade.addColorStop(0,'#e6cfc6');shade.addColorStop(.77,'#c5afac');shade.addColorStop(1,'#ceb8b700');
      g.fillStyle=shade;g.beginPath();g.ellipse(0,0,radius*1.15,radius*1.17,0,0,Math.PI*2);g.fill();
      g.beginPath();g.moveTo(-radius*.65,-1);g.quadraticCurveTo(0,5,radius*.65,-1);g.lineCap='round';g.strokeStyle='#482926';g.lineWidth=1.7;g.stroke();g.restore();
    }
    return c.toDataURL('image/webp',.94).split(',')[1];
   },{points,src});
   fs.writeFileSync('web/assets/rig-'+name+'.webp',Buffer.from(atlas,'base64'));
 }
 fs.writeFileSync('web/js/rigPoints.js','// Dibuat oleh tools/rig200.cjs\nconst wrist200='+JSON.stringify(Object.fromEntries(Object.entries(rigs).map(([id,v])=>[id,v.slice(4,6).map(n=>+(n/1.5).toFixed(2))])))+';\n');
 }finally{await b.close()}
})();
