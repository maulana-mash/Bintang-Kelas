// Jalankan dari akar proyek. Kedua atlas transparan adalah sumber asli.
// Web menggunakan kepala utuh. Launcher modern menentukan sendiri bentuk ikon.
const fs = require('node:fs');
const { chromium } = require('playwright-core');
const faces = 'orbit laut rimba es nusantara batik surya prasejarah pertanian bajak robotika kerajaan transportasi laboratorium dokter arsitek koki detektif'.split(' ');
const objects = 'paku klip kayu plastik mur tembaga sekrup karet kaca'.split(' ');
const res = 'android/app/src/main/res/';
const write = (file, data) => fs.writeFileSync(file, Buffer.from(data,'base64'));
(async()=>{
  const browser = await chromium.launch({channel:process.env.BROWSER_CHANNEL || 'msedge'});
  try {
    const page = await browser.newPage();
    for (const dir of ['drawable-nodpi','mipmap-nodpi','mipmap-anydpi-v26']) fs.mkdirSync(res+dir,{recursive:true});
    for (const [file,cols,ids] of [['koko-heads',4,faces.slice(0,14)],...faces.slice(14).map(id=>['head-'+id,1,[id]]),['magnet-objects',3,objects]]) {
      if(process.argv.includes('--new') && cols!==1)continue;
      const png=fs.readFileSync('tools/artwork/'+file+'.png').toString('base64');
      const output=await page.evaluate(async({png,cols,count})=>{
        const im=new Image();
        im.src='data:image/png;base64,'+png;
        await im.decode();
        const w=im.naturalWidth/cols,h=im.naturalHeight/cols;
        const result=[];
        for(let i=0;i<count;i++){
          const x=Math.round(i%cols*w),y=Math.round(Math.floor(i/cols)*h);
          const canvas=document.createElement('canvas');
          const size=cols!==3?256:220;
          canvas.width=canvas.height=size;
          const ctx=canvas.getContext('2d');
          ctx.imageSmoothingQuality='high';
          const padding=cols!==3?6:2;
          ctx.drawImage(im,x,y,Math.round((i%cols+1)*w)-x,Math.round((Math.floor(i/cols)+1)*h)-y,
            padding,padding,size-padding*2,size-padding*2);
          const legacy=document.createElement('canvas');
          legacy.width=legacy.height=192;
          const lc=legacy.getContext('2d');
          lc.fillStyle='#191646';
          lc.beginPath();
          lc.roundRect(0,0,192,192,44);
          lc.fill();
          lc.imageSmoothingQuality='high';
          lc.drawImage(canvas,12,12,168,168);
          result.push([canvas.toDataURL(cols!==3?'image/png':'image/webp',0.94).split(',')[1],
            legacy.toDataURL().split(',')[1]]);
        }
        return result;
      },{png,cols,count:ids.length});
      ids.forEach((id,i)=>{
        if(cols===3) return write('web/assets/uji-'+id+'.webp',output[i][0]);
        write('web/assets/face-'+id+'.png', output[i][0]);
        write(res+'drawable-nodpi/koko_'+id+'.png', output[i][0]);
        write(res+'mipmap-nodpi/koko_'+id+'.png', output[i][1]);
        fs.writeFileSync(res+'mipmap-anydpi-v26/koko_'+id+'.xml',
`<?xml version="1.0" encoding="utf-8"?>
<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android">
    <background android:drawable="@color/ic_launcher_background"/>
    <foreground>
        <inset android:drawable="@drawable/koko_${id}" android:inset="20%"/>
    </foreground>
</adaptive-icon>
`);
      });
    }
  } finally { await browser.close(); }
})();
