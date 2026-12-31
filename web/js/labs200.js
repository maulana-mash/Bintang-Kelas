// The full-size and in-mission views share the same experiments. No writes to quiz state.
const allLabs200=Object.values(labPlan.labs).flat();
const labLevel200=n=>+n===0?'paud':+n<7?'sd':'smp';
const legacyLab200={'sd-jam':'jam','sd-magnet':'magnet','sd-listrik':'listrik','sd-pecahan-dapur':'pecahan','sd-bangun-ruang':'blok','sd-alam-ekosistem':'gerhana'};
const labArt200=['laboratorium-sains','arsitek-explorer','dunia-angka','detektif-sains','uji-klip','uji-paku','detektif-sains','robotika-sains','koki-angka','arsitek-kata','dunia-sains','dokter-angka','laboratorium-angka','arsitek-sains','dokter-kata','arsitek-harmoni','detektif-explorer'];
function labGallery200(){
 if(globalThis.KokoLabLogic210?.mountLabGallery210?.())return;
 page('Lab interaktif','Pilih jenjang dan coba sendiri.',
  `<section class="labIndex"><div class="levels200" aria-label="Jenjang"></div><nav class="labChooser" aria-label="Meja percobaan"></nav></section>${gallery19()}<div class="coachPair">${gameInvite()}${coachingCard()}</div>`,back('','Beranda'),'labPage');
 const levels={paud:'PAUD & TK',sd:'SD Kelas 1–6',smp:'SMP Kelas 7–9'};
 const show=key=>{
   const labs=labPlan.labs[key];
   $('.levels200').innerHTML=Object.keys(levels).map(k=>`<button type="button" data-level="${k}" aria-pressed="${k===key}"><span>${levels[k]}</span><small class="lvlCount201">· ${labPlan.labs[k].length} lab</small></button>`).join('');
   $$('.levels200 button').forEach(b=>b.onclick=()=>show(b.dataset.level));
   $('.labChooser').innerHTML=labs.map(l=>`<a href="#/lab/${legacyLab200[l.id]||l.id}" data-lab="${l.id}">${img(labArt200[allLabs200.indexOf(l)],'labSymbol')}<span><b>${esc(l.judul)}</b><small>${esc(l.ringkas||l.mapel)}</small></span>${ico('chevron-right',18)}</a>`).join('');
 };
 show(labLevel200(selectedGrade()));
}
function labPage200(id){
 if(globalThis.KokoLabLogic210?.mountLabPage210?.(id))return;
 const lab=allLabs200.find(l=>l.id===id||legacyLab200[l.id]===id);
 if(!lab)return labGallery200();
 page(lab.judul,lab.targetUsia+' · '+lab.mapel,`<article class="sheet lab" id="lab-${legacyLab200[lab.id]||lab.id}"></article><div class="actions">${link('lab','Pilih percobaan lain','flask-conical','soft')}</div>`,back('lab','Semua lab'),'labSingle');
 mountLab200($('.labSingle .lab'),lab.id);
}
function labMatch200(s,grade,clue,qid=''){
 if(globalThis.KokoLabLogic210?.resolveQuestionLab210)return globalThis.KokoLabLogic210.resolveQuestionLab210(s,grade,clue,qid);
 const text=(' '+[s.tanya,s.hint,...(s.langkah||[])].join(' ').toLowerCase()+' ').replaceAll("'",'’');
 const rules=labPlan.eksperimenKontekstualMisi.pemetaanOtomatis;
 const rule=clue?.labTerkait?rules.find(r=>r.labId===clue.labTerkait):rules.find(r=>r.kataKunci.some(k=>new RegExp('(?:^|[^a-z])'+k.trim()+'(?=[^a-z]|$)','i').test(text)));
 let id=clue?.labTerkait||rule?.labId;
 if(!clue?.labTerkait&&grade>0&&grade<7&&/nilai tempat|\b(?:ratusan|ribuan|puluhan)\b.*\bsatuan\b|\b(?:angka|bilangan)\b.*\b(?:puluhan|ratusan|ribuan)\b/.test(s.tanya.toLowerCase()))id='sd-bangun-ruang';
 if(!id){
   if(/merah|warna|biru/.test(text)&&!grade)id='paud-warna';
   else if(/timbang|lebih berat|lebih ringan/.test(text)&&!grade)id='paud-timbang';
   else if(/tuas|gaya kuasa|hambatan/.test(text)&&grade>=7)id='smp-fisika-kuantitatif';
 }
 if(!id)return;
 if(grade>=7&&rule?.smpUpgrade)id=rule.smpUpgrade;
 if(grade===0&&!id.startsWith('paud-')){
   id=rule?.paudFallback||({'sd-bangun-ruang':'paud-bentuk','sd-listrik':'paud-warna','sd-pecahan-dapur':'paud-timbang'})[id];
 }
 if(grade>0&&grade<7&&id.startsWith('smp-')&&!clue?.labTerkait)return;
 return allLabs200.find(l=>l.id===id);
}
function openMini200(lab,question,opts={}){
 if(globalThis.KokoLabLogic210?.openMiniLab210?.(lab,question,opts))return;
 stopVoice();
 const d=document.createElement('dialog');
 d.id='mini200';d.setAttribute('aria-labelledby','miniTitle200');
 d.innerHTML=`<header><button class="btn primary" type="button" autofocus>${ico('chevron-left',17)} Kembali ke Misi</button></header><div class="miniIn200"><h2 id="miniTitle200">${esc(lab.judul)}</h2><p>${esc(question)}</p><article class="lab"></article></div>`;
 document.body.append(d);d.showModal();
 $('button',d).onclick=()=>d.close();
 d.onclose=()=>{stopVoice();d.remove()};
 mountLab200($('.lab',d),lab.id,question);
}
function mountLab200(box,id,question=''){
 const lab=allLabs200.find(l=>l.id===id);
 const q=question.toLowerCase(),time=q.match(/(\d{1,2})[:.](\d{2})/),frac=q.match(/(\d+)\/([2-9])\b/);
 let won=false;
 const finish=message=>{
   note(message,true);
   if(won)return;
   won=true;recordDailyActivity('lab-'+id);beep(true);burst($('.hint200',box)||box);
 };
 const note=(s,good=false)=>{
   const el=$('.hint200',box);if(!el)return;
   el.textContent=s;el.classList.toggle('solved',good);
 };
 const row=(labels,attr='choice')=>`<div class="labTools">${labels.map((t,i)=>labButton(`data-${attr}="${i}"`,t)).join('')}</div>`;
 const click=(attr,fn)=>$$('[data-'+attr+']',box).forEach(el=>el.onclick=()=>fn(+el.getAttribute('data-'+attr),el));
 const view=()=>$('.demo200',box);
 const setup=(caption,html='')=>{
   main.innerHTML=`<div class="experiment lab200"><h3>${caption}</h3><div class="demo200"></div>${html}<p class="hint200 labResult" role="status"></p></div>`;
 };
 const slides=(spec,draw)=>{
   const dest=$('.hint200',box);
   dest.insertAdjacentHTML('beforebegin',spec.map(([label,min,max,value,step],i)=>labSlider('r200x'+i,label,min,max,value,step)).join(''));
   const els=$$('input[type=range]',main);
   const update=()=>{els.forEach(e=>rangeOutput(e));draw(...els.map(e=>+e.value))};
   els.forEach(e=>e.oninput=update);update();return update;
 };
 const tabs=(names,render,first=0)=>{
   box.innerHTML=(names.length>1?row(names,'mode200'):'')+'<div class="bench200"></div>';main=$('.bench200',box);
   function run(i){
     $$('[data-mode200]',box).forEach((e,j)=>e.setAttribute('aria-pressed',i===j));
     main.replaceChildren();won=false;render(i);
   }
   click('mode200',run);run(first);
 };
 const num=x=>(+x.toFixed(2)).toLocaleString('id-ID');
 const seed=(regexp,def,min=1,max=100)=>Math.min(max,Math.max(min,Number(q.match(regexp)?.[1]?.replace(',','.'))||def));
 let main=box;
 if(id==='sd-jam'){
   mountJamLab(box);
   if(time){for(const [name,n] of [['jamHR',+time[1]%12||12],['jamMR',Math.floor(+time[2]/5)*5]]){
     const r=$('.'+name,box);r.value=n;r.dispatchEvent(new Event('input'));
   }}return;
 }
 if(id==='sd-listrik'){mountListrikLab(box);if(q.includes('paralel'))$('[data-cmode=paralel]',box).click();return}
 if(id==='sd-magnet'){
   mountMagnetLab(box);
   const found=MAG_ITEMS.find(([key])=>q.includes(key));
   if(found)$('[data-magitem="'+found[0]+'"]',box)?.click();
   if(q.includes('kutub'))$('[data-mag-mode=poles]',box).click();
   return;
 }
 if(id==='paud-warna'){
   let mix=0,goal=0;
   const names=['Gelap','Merah','Hijau','Kuning','Biru','Magenta','Sian','Putih'];
   setup(lab.tantangan[0].instruksi,row(['Merah','Hijau','Biru'].map((n,i)=>`<span style="color:${['#d12947','#078956','#256ada'][i]}">${ico('sun',29)} ${n}</span>`)));
   const update=()=>{
     view().innerHTML=`<div class="lights200">${[1,2,4].map((bit,i)=>`<i style="background:${['red','lime','blue'][i]};opacity:${mix&bit?1:.08}"></i>`).join('')}</div>`;
     $$('[data-choice]',box).forEach((b,i)=>b.setAttribute('aria-pressed',!!(mix&(1<<i))));
     note(names[mix]);
   };
   click('choice',i=>{mix^=1<<i;update();speak(names[mix]);
     if(mix===3&&!goal){goal=1;$('h3',box).textContent=lab.tantangan[1].instruksi;note('Kuning! Sekarang tambahkan satu sinar.',true)}
     if(mix===7&&goal)finish('Putih! Tiga lampu menyala bersama.');
   });update();return;
 }
 if(id==='paud-bentuk'){
   const types=['Lingkaran','Segitiga','Persegi'],shape=i=>`<i class="chip200 shape${i%3}" style="--size:${i<3?32:22}px"></i>`;
   let picked=-1,count=0;
   setup('Pilih keping lalu ketuk keranjang yang cocok.',row(types.map((t,i)=>shape(i)+t),'bin'));
   view().innerHTML=row([0,4,2,3,1,5].map((i)=>shape(i)),'piece');
   const indices=[0,4,2,3,1,5];
   click('piece',(i,b)=>{picked=i;$$('[data-piece]',box).forEach(e=>e.setAttribute('aria-pressed',e===b));note('Cari keranjang '+types[indices[i]%3].toLowerCase()+'.')});
   $$('[data-piece]',box).forEach((b,i)=>{b.setAttribute('aria-label',types[indices[i]%3]+(indices[i]<3?' besar':' kecil'));
    labDrag(b,(e,start)=>{if(start)b.click();const target=document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-bin]');if(e.type==='pointerup'&&target)target.click()});
   });
   click('bin',(j,b)=>{
     if(picked===-1||indices[picked]%3!==j)return note('Lihat bentuknya sekali lagi.');
     $('[data-piece="'+picked+'"]',box).disabled=true;picked=-1;beep();
     if(++count===6){
       let stage=0;setup('Warna apa selanjutnya?',row(['Merah','Biru']));
       const show=()=>view().innerHTML=(stage?[0,0,1,1,0]:[0,1,0]).map(i=>shape(i)).join('')+'<b>?</b>';
       click('choice',k=>{if(k!==1-stage)return note('Lihat pola yang berulang.');if(!stage){stage++;show();note('Coba pola berpasangan.')}else {finish('Dua pola selesai!');$$('[data-choice]',box).forEach(e=>e.disabled=true)}});
       show();
     }else note(count+' dari 6 keping cocok.',true);
   });return;
 }
 if(id==='paud-timbang'){
   const objects=['Semangka','Apel','Bulu','Buku','Bantal','2 apel'],weight=[12,2,.1,4,6,4];
   setup('Mana yang lebih berat?',row(objects,'left')+row(objects,'right'));
   let a=0,b=1,stage=0;
   const draw=()=>{
     const diff=weight[b]-weight[a];view().innerHTML=beam200(objects[a],objects[b],diff*2);
     for(const key of ['left','right'])$$('[data-'+key+']',box).forEach((e,i)=>e.setAttribute('aria-pressed',i===(key==='left'?a:b)));
     if(!stage&&a===0&&b===1){stage=1;note('Semangka turun. Sekarang seimbangkan dua apel di kiri.')}
     else if(a===5&&diff===0)finish('Seimbang! Kedua sisi sama berat.');
     else note(diff?'Sisi '+(diff>0?'kanan':'kiri')+' turun. Baris pertama mengatur sisi kiri.':'Seimbang. Coba dua apel di kiri!');
   };
   click('left',i=>{a=i;draw()});click('right',i=>{b=i;draw()});draw();return;
 }
 if(id==='paud-jam'){
   let goal=0;setup(lab.tantangan[0].instruksi,row(['Pagi','Siang','Sore','Malam']));
   slides([['Jam',0,23,time?+time[1]:6]],h=>{
     const night=h<6||h>=18;
     view().style.background=night?'#2b305e':h<10?'#ffe3a4':h<16?'#a4e8ff':'#ffbd90';
     view().innerHTML=`<div class="dial200" style="--hour:${h*30}deg">12<i></i><b></b></div><strong style="color:${night?'white':'#302553'}">${String(h).padStart(2,'0')}:00</strong>`;
     if(h===7){goal=1;$('h3',main).textContent=lab.tantangan[1].instruksi;note('Pukul tujuh. Selamat sarapan!',true)}
     else if(goal&&h===12)finish('Pukul dua belas. Waktunya makan siang!');
     else note(night?'Malam':h<10?'Pagi':h<16?'Siang':'Sore');
   });
   click('choice',i=>{const e=$('input',box);e.value=[6,12,16,20][i];e.oninput()});return;
 }
 if(id==='paud-magnet'){
   const allowed=['paku','klip','kayu','karet'],seen=new Set();
   mountMagnetLab(box,MAG_ITEMS.filter(([key])=>allowed.includes(key)));
   $('[data-mag-mode=poles]',box).parentElement.remove();
   $('h3',box).textContent=lab.tantangan[0].instruksi;
   $('h3',box).classList.add('task200');
   $('.counterMagnet',box).insertAdjacentHTML('beforebegin','<p class="hint200 labResult"></p>');
   const watch=new MutationObserver(()=>{
     const item=$('[data-magitem][aria-pressed=true]',box)?.dataset.magitem;
     if(item&&$('.magBench',box).hasAttribute('data-pull'))seen.add(item);
     if(seen.size===4)finish('Empat benda diuji. Paku dan klip menempel!');
   });
   watch.observe($('.magBench',box),{attributes:true});return;
 }
 if(id==='sd-pecahan-dapur'){
   return tabs(['Batang','Gelas ukur','Potong kue'],i=>{
     if(i===0){mountPecahanLab(main);if(frac)for(const [k,v] of [['denR',frac[2]],['numR',frac[1]]]){const el=$('.'+k,main);el.value=v;el.dispatchEvent(new Event('input'))}return}
     const cuts=[[1,2],[1,3],[1,4],[3,4],[2,4],[2,3]];
     setup(i===1?'Isi separuh gelas Cici.':'Potong kue menjadi empat, ambil tiga.',row(cuts.map(a=>a.join('/'))));
     const paint=(a,d,l)=>{
       const f=a/d;
       view().innerHTML=i===1?`<div class="cup200"><i style="height:${f*100}%"></i><b>${num(f*l)} mL</b></div>`:`<div class="cake200" style="--deg:${360/d}deg;--amt:${360*f}deg"></div>`;
       const msg=`${a}/${d} = ${a*2}/${d*2} · ${num(100*f)}%`+(i===1?` · ${num(f*l/1000)} L = ${num(f*l)} mL`:'');
       if(f===(i===1?.5:.75))finish('Pas! '+msg);else note(msg);
     };
     const update=slides([['Isi',0,8,+(frac?.[1]||1)],['Bagian',2,8,+(frac?.[2]||4)],...(i===1?[['Kapasitas (mL)',100,2000,seed(/(\d+)\s*ml/,1000,100,2000),50]]:[])],(a,d,l)=>{const r=$('input',main);r.max=d;rangeOutput(r);paint(Math.min(a,d),d,l)});
     click('choice',j=>{const [a,d]=cuts[j],r=$$('input',main);r[1].value=d;r[0].max=d;r[0].value=a;update()});
   },/liter|resep|ml|takaran/.test(q)?1:/kue/.test(q)?2:0);
 }
 if(id==='sd-bangun-ruang'){
   return tabs(['Nilai tempat','Jaring-jaring'],i=>{
     if(!i){
       // Titik pemisah ribuan adalah bagian bilangan. Angka satu digit juga
       // dapat muncul di awal soal sebagai digit yang ditanyakan.
       const number=q.match(/\b(?:\d{1,3}\.\d{3}|\d{2,6})\b/);
       return mountBlokLab(main,number?Number(number[0].replace('.','')):235);
     }
     let block=q.includes('balok');
     setup('Lipat semua sisi hingga bertemu.',row(['Kubus','Balok']));
     const update=slides([['Lipat (%)',0,100,15]],n=>{
       view().innerHTML=net200(n,block);
       if(n===100)finish('Tertutup! Ada 6 sisi, 12 rusuk dan 8 titik sudut.');else note((block?'Balok':'Kubus')+' · 6 sisi · 12 rusuk · 8 titik sudut');
     });
     click('choice',j=>{block=!!j;update()});
   },!/nilai tempat/.test(q)&&/jaring|kubus|balok/.test(q)?1:0);
 }
 if(id==='sd-alam-ekosistem'){
   return tabs(['Gerhana','Jatuh bebas','Rantai makanan'],i=>{
     if(!i)return mountGerhanaLab(main);
     if(i===1){
       setup('Di mana bola jatuh paling lambat?',row(['Bumi','Bulan','Mars']));
       const seen=new Set();let height=3;
       slides([['Tinggi (m)',1,12,seed(/(\d+)\s*m\b/,3,1,12)]],h=>{height=h;seen.clear();view().innerHTML='<div class="drop200"><i></i></div>';note('Pilih tempat. Model tanpa hambatan udara.')});
       click('choice',(j,b)=>{const t=Math.sqrt(2*height/[9.81,1.62,3.71][j]);seen.add(j);
         const ball=$('.drop200 i',main);ball.getAnimations().forEach(a=>a.cancel());ball.animate([{transform:'translateY(0)'},{transform:'translateY(111px)'}],{duration:calm()?0:t*1000,easing:'cubic-bezier(.33,0,.67,.33)',fill:'forwards'});
         b.textContent=['Bumi','Bulan','Mars'][j]+' · '+num(t)+' dtk';
         if(seen.size===3)finish('Bulan paling lambat karena gravitasinya lebih kecil.');else note('Coba juga tempat lain.');
       });return;
     }
     setup('Amati empat musim dalam model ini.');
     slides([['Rumput',0,200,110],['Kelinci',0,80,30],['Ular',0,40,12],['Elang',0,20,4]],(...a)=>{
       const safe=(x,m)=>Math.round(Math.min(m,Math.max(0,x)));
       view().innerHTML=`<div class="seasons200">${[1.25,1.1,.9,.78].map((r,i)=>{
         const [g,k,u,e]=a;
         a=[safe(g*r-.5*k,200),safe(k*(.72+g/230)-.35*u,80),safe(u*(.76+k/100)-.25*e,40),safe(e*(.78+u/45),20)];
         return `<div>Musim ${i+1}<div>${a.map((v,j)=>`<b style="--v:${v/[2,.8,.4,.2][j]}%;--c:${['#19866e','#b3543a','#6462c6','#205391'][j]}">${v}</b>`).join('')}</div></div>`;
       }).join('')}</div>`;
       note(a.every(Boolean)?'Semua bertahan. Ubah populasi pemangsa untuk membandingkan.':'Satu populasi hilang. Tambah makanannya atau kurangi pemangsa.');
     });
   },/rantai|konsumen|produsen|ekosistem/.test(q)?2:/gravitasi|jatuh/.test(q)?1:0);
 }
 if(id==='sd-gizi-indera'){
   return tabs(['Isi Piringku','Panca indera'],i=>{
     if(!i){
       const meals=['Nasi','Tempe','Bayam','Pepaya','Air putih'],sel=new Set();
       setup('Lengkapi piring dan minummu.',row(meals));
       const show=()=>{view().innerHTML=img('dokter-angka')+'<strong>'+sel.size*20+'%</strong>';
       if(sel.size===5)finish('Lengkap! Makanan pokok, lauk, sayur, buah, dan air.');else note('Masih kurang '+(5-sel.size)+' kelompok.')};
       click('choice',(k,e)=>{if(sel.has(k))sel.delete(k);else sel.add(k);e.setAttribute('aria-pressed',sel.has(k));show()});show();return;
     }
     const order=shuffleCards([0,1,2,3,4]);let index=0;
     setup('Indera mana yang membantumu?',row(['Mata','Telinga','Hidung','Lidah','Kulit']));
     const show=()=>view().innerHTML=img('dokter-explorer')+'<b>'+['Warna pelangi','Suara hujan','Aroma bunga','Manis mangga','Halus kapas'][order[index]]+'</b>';
     click('choice',j=>{if(j!==order[index])return note('Coba bayangkan kembali.');if(++index===5){finish('Lima indera sudah cocok!');$$('[data-choice]',main).forEach(e=>e.disabled=true)}else{note('Betul!',true);show()}});show();
   },/indera|indra|mata|telinga/.test(q)?1:0);
 }
 advancedLab200({id,q,box,row,click,view,setup,slides,tabs,finish,note,num,seed,time});
}
function beam200(a,b,d){
 return `<div class="balance200"><div style="transform:rotate(${Math.min(16,Math.max(-16,d))}deg)"><b>${a}</b><b>${b}</b></div></div>`;
}
function net200(n,block){
 return `<div class="net200" style="--turn:${n*.9}deg;--w:${block?70:44}px;--depth:44px"><b><i></i><i></i><i></i><i><i></i></i></b></div>`;
}

function advancedLab200({id,q,box,row,click,view,setup,slides,tabs,finish,note,num,seed,time}){
 const chemistry=()=>{
   const liquids=['Air jeruk','Cuka','Kopi','Air murni','Baking soda','Air sabun','Obat maag'],ph=[3,3,5,7,9,10,9];
   const records=new Map(),mystery=Math.floor(Math.random()*7);
   let pick=liquids.findIndex(v=>q.includes(v.toLowerCase().replace('air ','')));if(pick<0)pick=0;
   setup('Celupkan indikator di meja virtual.',row([...liquids,'Misteri'],'liquid')+row(['Lakmus merah','Lakmus biru','Universal'],'paper')+row(['Asam','Netral','Basa'],'guess')+'<div class="records200"></div>');
   const show=(test=-1)=>{
     const p=ph[pick===7?mystery:pick],kind=Math.sign(p-7)+1;
     const color=test<0?'white':test===2?`hsl(${(p-1)*22} 73% 51%)`:kind===0||kind===1&&test===0?'#dc3057':'#2d6adb';
     $$('[data-liquid]',box).forEach((el,i)=>el.setAttribute('aria-pressed',i===pick));
     view().innerHTML=`<div class="cup200"><i style="height:62%;background:#75d5ec"></i><em style="background:${color}"></em></div><div><b>${test===2?'pH '+p:'Uji cairan'}</b><div class="ph200"><i style="left:${test===2?p/14*100:50}%;opacity:${+(test===2)}"></i></div>0 · 7 · 14</div>`;
     if(test<0)return note('Pilih salah satu dari tiga indikator.');
     const value=test===2?'pH '+p:color==='#dc3057'?'Merah':'Biru';
     note(value+' · '+(pick===7?'Tentukan kelompok larutan misteri.':'Bandingkan ketiga indikator.'));
     const a=records.get(pick)||['—','—','—'];a[test]=value;records.set(pick,a);
     $('.records200',box).innerHTML='<table><caption>Catatan pengamatan</caption><tr><th>Larutan</th><th>Merah</th><th>Biru</th><th>Universal</th></tr>'+[...records].map(([key,v])=>`<tr><td>${liquids[key]||'Misteri'}</td>${v.map(t=>'<td>'+t+'</td>').join('')}</tr>`).join('')+'</table>';
   };
   click('liquid',i=>{pick=i;show()});click('paper',i=>show(i));
   click('guess',i=>{if(pick!==7||!records.has(7))return note('Pilih Misteri dan uji dulu.');if(Math.sign(ph[mystery]-7)+1===i)finish('Benar! Cairannya '+liquids[mystery].toLowerCase()+', pH '+ph[mystery]+'.');else note('Ulangi dengan indikator universal.')});show();
 };
 if(id==='smp-asam-basa')return chemistry();
 if(id==='smp-geometri-skala'){
   return tabs(['Tabung','Kerucut','Prisma segitiga','Skala denah'],i=>{
     if(i===3){
       let scale=seed(/1\s*:\s*(100|250|500)/,100,100,500);
       setup('Bandingkan ukuran gambar dengan ukuran asli.',row(['1 : 100','1 : 250','1 : 500']));
       const update=slides([['Panjang denah (cm)',1,20,seed(/(\d+)\s*cm/,6,1,20)],['Lebar denah (cm)',1,20,4]],(p,l)=>{
         view().innerHTML=`<div class="plan200" style="width:${p*9+16}px;height:${l*7+15}px"></div><b>1 : ${scale}</b>`;
         note('Ukuran asli '+num(p*scale/100)+' m × '+num(l*scale/100)+' m · Luas '+num(p*l*scale**2/10000)+' m²');
       });click('choice',j=>{scale=[100,250,500][j];update()});return;
     }
     setup('Ubah dimensi dan buka jaring bangun.');
     slides([[i===2?'Alas segitiga (cm)':'Jari-jari (cm)',1,15,seed(/(?:jari-jari|r)\D{0,5}(\d+)/,4,1,15)],['Tinggi (cm)',1,20,seed(/(?:tinggi|t)\s*=?\s*(\d+)/,8,1,20)],['Lipat (%)',0,100,100],...(i===2?[['Tinggi segitiga (cm)',1,15,6]]:[])],(r,t,f,l)=>{
       const area=i===2?r*l/2:Math.PI*r*r;
       const surface=[2*area+2*Math.PI*r*t,area+Math.PI*r*Math.hypot(r,t),2*area+(r+l+Math.hypot(r,l))*t][i];
       const volume=area*t/(i===1?3:1);
       view().innerHTML=solid200(i,r,t,l||r,f);
       note((i===2?'Alas siku-siku · ':'')+'Luas permukaan '+num(surface)+' cm² · Volume '+num(volume)+' cm³');
     });
   },/denah|skala/.test(q)?3:/prisma/.test(q)?2:/kerucut/.test(q)?1:0);
 }
 if(id==='smp-jantung-kalori'){
   return tabs(['Grafik nadi','Neraca energi'],i=>{
     if(!i){
       const names=['Tidur','Duduk belajar','Jalan cepat','Lari'];
       setup('Bandingkan detak tokoh simulasi.',row(names));
       const draw=j=>{
         const bpm=[60,78,108,150][j];
         const path=Array.from({length:321},(_,x)=>{
           const f=x*bpm/4800%1;
           return (x?'L':'M')+x+' '+(48-32*Math.exp(-((f-.45)**2)/.0007)+12*Math.exp(-((f-.52)**2)/.001)-7*Math.exp(-((f-.7)**2)/.005))
         }).join(' ');
         view().innerHTML=`<svg viewBox="0 0 320 88" class="pulse200" aria-hidden="true"><path d="${path}" stroke="#ef5672" stroke-width="2.6" fill="none"/></svg><b>${bpm} BPM · ${names[j]}</b>`;
         note('Kebutuhan oksigen relatif '+['rendah','ringan','meningkat','tinggi'][j]+'. Angka ilustrasi, bukan hasil pemeriksaan.');
       };
       click('choice',draw);draw(Math.max(0,names.findIndex(v=>q.includes(v.toLowerCase()))));return;
     }
     setup('Bandingkan energi pada tokoh rekaan.');
     slides([['Energi menu simulasi (kkal)',0,3000,seed(/(\d+)\s*(?:kkal|kalori)/,1700,0,3000),10],['Energi terpakai sehari (kkal)',0,3000,1600,10]],(a,b)=>{
       view().innerHTML=beam200(a+' kkal',b+' kkal',(b-a)/30);
       note('Selisih '+(a-b)+' kkal. Model hitung, bukan sasaran makan atau olahraga.');
     });
   },/kalori|energi/.test(q)?1:0);
 }
 if(id==='smp-fisika-kuantitatif'){
   return tabs(['Tuas','Seri','Paralel'],i=>{
     if(!i){
       setup('Seimbangkan momen gaya pada tuas.');
       slides([['Lengan kuasa (m)',1,10,4],['Lengan beban (m)',1,10,2],['Beban W (N)',1,100,seed(/(\d+)\s*n\b/,40)],['Gaya F (N)',1,200,10]],(k,b,w,f)=>{
         view().innerHTML=beam200(f+' N',w+' N',(w*b-f*k)/3);
         const msg='KM = '+k+' / '+b+' = '+num(k/b)+' · F × Lk = '+f*k+' N·m · W × Lb = '+w*b+' N·m';
         if(f*k===w*b)finish('Seimbang! '+msg);else note(msg+' · Butuh '+num(w*b/k)+' N.');
       });return;
     }
     setup('Hukum Ohm · V = I × R');
     slides([['Tegangan (V)',1,48,seed(/(\d+)\s*v/,12,1,48)],['R1 (Ω)',1,50,seed(/(\d+)\s*(?:ohm|ω)/,4,1,50)],['R2 (Ω)',1,50,8]],(v,a,b)=>{
       const r=i===1?a+b:a*b/(a+b),current=v/r;
       view().innerHTML=`<div class="meters200"><b>${v} V</b>${ico('lightbulb',Math.min(54,25+current*4))}<b>${num(current)} A</b></div>`;
       note('R total '+num(r)+' Ω · '+v+' V = '+num(current)+' A × '+num(r)+' Ω · I₁ '+num(i===1?current:v/a)+' A · I₂ '+num(i===1?current:v/b)+' A');
     });
   },q.includes('paralel')?2:/seri|volt|ohm|arus|lampu|listrik/.test(q)?1:0);
 }
 if(id==='smp-forensik-detektif'){
   const seen=new Set();
   return tabs(['Massa jenis','pH noda','Alibi','Eliminasi'],i=>{
     if(i===0){
       setup('Ukur kunci logam dari lokasi kasus.');
       slides([['Massa (g)',1,200,seed(/(\d+)\s*g\b/,27,1,200)],['Volume (cm³)',1,40,seed(/(\d+)\s*cm/,10,1,40)]],(m,v)=>{
         const r=m/v;view().innerHTML=img('detektif-harmoni')+'<b>'+m+' / '+v+' = '+num(r)+' g/cm³</b>';
         const metal=[[2.7,'aluminium'],[7.87,'besi'],[8.96,'tembaga']].find(([d])=>Math.abs(d-r)<.12);
         note(metal?'Mendekati '+metal[1]+'.':'Bandingkan dengan kunci 27 g dan 10 cm³.');
         if(m===27&&v===10)seen.add(0);
       });return;
     }
     if(i===1){
       setup('Periksa noda cair di brankas.',row(['Celup indikator']));
       view().innerHTML='<div class="cup200"><i style="height:50%"></i></div>';
       click('choice',()=>{$('.cup200 i',box).style.background='#f77745';note('pH 3 · Noda bersifat asam.');seen.add(1)});return;
     }
     if(i===2){
       setup('Jam berapa bayangan mengarah ke barat?');
       slides([['Waktu',7,17,time?+time[1]:15]],h=>{
         view().innerHTML=`<div class="sun200"><span style="left:${(h-6)/12*90}%">${ico('sun',30)}</span><i style="transform:scaleX(${(12-h)/5})"></i>Timur · Tiang · Barat</div>`;
         note('Pukul '+h+'.00 · '+(h===12?'Bayangan terpendek dalam model.':'Bayangan ke '+(h<12?'barat':'timur')+'.')+' Bukti foto menunjukkan pukul 09.00.');
         if(h===9)seen.add(2);
       });return;
     }
     setup('Kunci 27 g / 10 cm³, noda pH 3 dan foto pukul 09.00',row(['A · Besi, asam, pagi','B · Aluminium, asam, pagi','C · Aluminium, basa, sore']));
     note('Cocokkan ketiga bukti. '+seen.size+' dari 3 pengamatan ditemukan.');
     click('choice',(j,b)=>{if(seen.size<3)return note('Ukur kunci, celup indikator dan geser jam ke waktu foto dahulu.');if(j===1)finish('Berkas B sesuai dengan semua bukti.');else{b.disabled=true;note('Berkas itu bisa dieliminasi.')}})
   },/alibi|bayangan/.test(q)?2:/ph |noda/.test(q)?1:0)
 }
}
// Project a cylinder, cone or right triangular prism and its unfolded net.
function solid200(i,r,t,l,fold){
 const h=36+t*3,a=20+r*1.9,b=13+l*1.7,f=fold/100;
 const body=[
  `<path d="M-${a} 0v${h}a${a} 11 0 0 0 ${2*a} 0V0Z"/><ellipse rx="${a}" ry="11" fill="#9ef2ea"/>`,
  `<ellipse rx="${a}" ry="11" cy="${h}"/><path d="M-${a} ${h} 0 0 ${a} ${h}Q0 ${h+22} -${a} ${h}"/>`,
  `<path d="M-${a} 0L0 -${b} ${a} 0v${h}h-${2*a}Z"/><path d="M-${a} 0H${a}L0 -${b}Z" fill="#9ef2ea"/>`
 ][i];
 const net=[
  '<rect x="-67" y="12" width="134" height="52"/><circle cy="-9" r="21"/><circle cy="85" r="21"/>',
  '<path d="M0 -20L-60 40Q0 92 60 40Z"/><circle cy="87" r="21"/>',
  '<rect x="-57" y="15" width="38" height="53"/><rect x="-19" y="15" width="48" height="53"/><rect x="29" y="15" width="61" height="53"/><path d="M-19 15v-34l48 34ZM-19 68v34l48-34Z"/>'
 ][i];
 return `<svg viewBox="-125 -44 250 166" class="solid200" fill="#37bcb9" stroke="#214579" stroke-width="2"><g opacity="${1-f}" transform="scale(${1-.45*f} 1)">${net}</g><g opacity="${f}" transform="scale(${.45+.55*f} 1)">${body}</g></svg>`;
}
