// Companion, chapter, ending, companion's response and costume colour.
const finales={
 orbit:['Piko','Roket siap terbang','Roket melesat! Piko mengantar kita pulang melewati cincin planet.','Mesinku sudah hangat. Ayo terbang!','#3378ef'],
 laut:['Buih','Terumbu kembali cerah','Sampah terangkat. Ikan kecil bisa bermain lagi di antara karang.','Lihat! Ada gelembung di sela karang.','#00a8b6'],
 rimba:['Tuni','Pohon kehidupan','Cahaya kunang-kunang membuat pohon tua kembali berdaun.','Ikuti kelip cahaya di antara daun!','#3aaa52'],
 es:['Pinu','Jembatan es Pinu','Keluarga Pinu sudah kembali ke igloo dengan selamat.','Kakiku kecil. Bantu aku menyeberang, ya!','#55bcf3'],
 nusantara:['Rangga','Pesta lima rumah','Kelima panggung menyala. Festival budaya siap dimulai!','Aku bisa terbang membawa undangan!','#ad432c'],
 surya:['Suri','Cahaya istana','Semua sinar kembali ke pusat. Istana Senja bersinar lagi.','Sayapku akan memantulkan cahaya!','#ff8b13'],
 prasejarah:['Dino','Jejak menuju telaga','Dino berlari memeluk keluarganya di tepi telaga.','Aku kenal jejak ini. Ayo ikut aku!','#bc7e32'],
 pertanian:['Pipi','Festival panen','Semua keranjang siap dibagikan. Pipi mengajak warga makan bersama.','Aku bawa keranjangnya!','#f6ad17'],
 bajak:['Ara','Rahasia peti ombak','Peti terbuka! Di dalamnya ada peta perjalanan kita.','Dari atas layar aku bisa melihat jalurnya!','#e94846'],
 robotika:['Bip','Nyalakan Kota Daya','Bip berhasil memulihkan listrik. Seluruh kota menyala!','Bip, bip! Satu tombol bisa menyalakan tetangganya.','#18b5cd'],
 kerajaan:['Lumi','Jamuan bulan perak','Permata berkilau. Lumi membuka gerbang jamuan untuk semua tamu.','Kulihat pantulan permata di danau!','#a34be8'],
 transportasi:['Tutu','Kereta terakhir Tutu','Semua penumpang tiba di seberang teluk sebelum senja.','Tiket siap. Tinggal menyambung rel!','#2b7bc9'],
 laboratorium:['Titik','Penemuan pelangi','Cahaya pelangi memenuhi ruang pamer. Titik memperlihatkan hasil percobaanmu.','Ayo buat cahaya dengan tiga lampu!','#48a9c7']
};
for(const w of upgradeWorlds)finales[w.id]=[w.buddy,w.finale.judul,w.cerita7Bab.bab[6],w.finale.penutup,w.accent];
const finalKey='bk_finals_v1';
const medalKey=(id,n)=>id+'-'+n;
function chapterState(id,n){
  const best=wallet().best,w=journey(id);
  const track=w.stops.map((_,i)=>trail19(w,i,n));
  const flags=track.map(t=>!!best[t.key]);
  const stamp=read(finalKey,{})[medalKey(id,n)];
  return {flags,stamp,ready:flags.every(Boolean),count:flags.filter(Boolean).length,track};
}
function finalLink(id,n){return 'final/'+id+'/'+n}
function medalsCount(n){
  const stamps=read(finalKey,{});
  return looks.filter(l=>stamps[medalKey(l.id,n)]).length;
}
function finalCard(look,n){
  const {ready,count,stamp}=chapterState(look.id,n);
  const [name,title]=finales[look.id];
  return `<div class="finalCard" style="--theme:${look.color}">
   ${adventureCard200(look,stage114({count,stamp}))}
   ${livePair(look,'Ketuk aku atau '+name+' untuk bermain!', 'wave')}
   <a href="#/${finalLink(look.id,n)}" class="finalStrip">${img('medali-'+look.id)}<span><small>${stamp?'Medali diraih':ready?'Misi akhir terbuka!':'Misi akhir · '+count+'/5 tujuan'}</small><b>${title}</b></span>${ico(ready?'chevron-right':'lock',22)}</a>
   <a href="#/medali" class="albumLink">${ico('award',18)} Album medali · ${medalsCount(n)}/${looks.length}</a>
   </div>`;
}
function bindMapFinal(w,n,look){
  const main=$('.launchBtn'),chapter=chapterState(w.id,n);
  if(chapter.ready){
    main.href='#/'+finalLink(w.id,n);
    main.innerHTML=ico('award',19)+(chapter.stamp?'Main lagi':'Misi akhir');
    $('.missionCopy>b').textContent=finales[w.id][1];
    $('.missionCopy>small').textContent=chapter.stamp?'Medali sudah kamu raih!':'Bantu '+finales[w.id][0]+' menyelesaikan petualangan.';
  }
  if(!$('.homeBody'))return;
  $('.homeBody').insertAdjacentHTML('afterbegin',finalCard(look,n));
  bindPair($('.finalCard'),look,()=>chapter.ready?'Ayo mainkan misi akhir!':'Kumpulkan satu bintang di tiap tujuan.');
  mapTale114(look,n);
  travelWithKoko(look);
}
let greetingQueue200=[],lastGreeting200='';
function bindGreeting200(skin){
 const hi=$('#hiKoko'),speech=$('.launch .speech');
 let timer;
 const friend=voices200.companions17.find(p=>p.id===skin.id);
 const station=$('.expMap:not(.trial) .mapWrap .station');
 if(friend&&station){
   const companion=document.createElement('button');
   companion.className='mapPal200';companion.type='button';
   companion.setAttribute('aria-label','Dengarkan '+friend.nama);
   companion.innerHTML=palRig(skin.id)+'<b>'+ico('volume-2',16)+esc(friend.nama)+'</b>';
   station.before(companion);
   let i=0;
   companion.onclick=()=>{
     const v=friend.lines[i++%friend.lines.length];
     clearTimeout(timer);hi.classList.remove('greet');setKoMood(hi,'curious');
     speech.textContent=friend.nama+' · '+v.teks;speech.dataset.file=v.file;
     speech.classList.add('fromPal200');palMood(companion,'happy');
     palRead(skin.id,v.teks);
     timer=setTimeout(()=>{
       if(!companion.isConnected||speech.dataset.file!==v.file)return;
       speech.textContent='';speech.classList.remove('fromPal200');
       palMood(companion,'idle');setKoMood(hi,'idle');
     },Math.max(5400,v.teks.length*108));
   };
 }
 hi.onclick=()=>{
   speech.classList.remove('fromPal200');
   if(station)palMood(station.parentElement,'idle');
   if(!greetingQueue200.length){
     greetingQueue200=shuffleCards([...voices200.kokoMapVariations]);
     if(greetingQueue200[0].file===lastGreeting200)greetingQueue200.push(greetingQueue200.shift());
   }
   const v=greetingQueue200.shift();lastGreeting200=v.file;
   clearTimeout(timer);
   hi.innerHTML=liveKoko(skin.id,v.mood);
   hi.classList.add('greet');
   speech.textContent=v.teks;
   speech.dataset.file=v.file;
   const pal=$('.station img');
   if(pal)pal.src=assetPath(buddy(skin)+'.webp');
   if(!calm())burst(hi);
   const clear=()=>{
     if(!hi.isConnected||speech.dataset.file!==v.file)return;
     hi.classList.remove('greet');speech.textContent='';setKoMood(hi,'idle');
     if(pal&&skin.id==='orbit')pal.src=assetPath('dunia-stasiun.webp');
   };
   timer=setTimeout(clear,Math.max(5600,v.teks.length*116));
   narrate200(v.teks,v.file);
 };
}
function medalAlbum(){
  const n=selectedGrade(),num=medalsCount(n),bag=wallet();
  page('Album medali',label(n)+' · '+num+' dari '+looks.length+' medali',
    `<div class="medalTotal">${img(num===looks.length?"medali-cup":num>=5?"medali-love":"medali-star")}<span>${num===looks.length?"Semua dunia selesai!":num>=5?"Teruskan perjalanan bersama teman-teman Koko.":"Selesaikan lima tujuan, lalu mainkan misi akhir di setiap dunia."}</span></div><div class="medalWall">${looks.map(l=>{
      const {stamp,count,ready}=chapterState(l.id,n),has=Object.hasOwn(bag.bought,l.id);
      return `<a class="medalItem ${stamp?'got':''}" href="#/${has?finalLink(l.id,n):'kostum/'+l.id}">
       ${img('medali-'+l.id)}<b>${finales[l.id][1]}</b>
       <small>${stamp?'Diraih · Main lagi':!has?'Buka kostum':ready?'Siap dimainkan':count+'/5 tujuan'}</small></a>`;
    }).join('')}</div>`,back('','Peta'));
}
function finaleView(id,rawGrade){
  const look=looks.find(x=>x.id===id),n=selectedGrade(),bag=wallet();
  if(!look||String(n)!==rawGrade)return medalAlbum();
  if(!Object.hasOwn(bag.bought,id))return closet(id);
  const w=journey(id),chapter=chapterState(id,n);
  const [name,title,ending]=finales[id];
  const isCurrent=bag.active.id===id;
  if(!chapter.ready || !isCurrent){
    const desc=!isCurrent?'Pakai '+look.name+' dulu untuk bermain bersama '+name+'.':'Raih minimal satu bintang di setiap tujuan '+label(n)+' untuk membuka misi akhir.';
    page(title,desc,`<div class="finalCard">${livePair(look,chapter.count+' dari 5 tujuan selesai.','think')}
      ${!isCurrent?link('kostum/'+id,'Pilih kostum','shirt'):w.stops.map((p,i)=>`<a class="stopLink" href="#/${chapter.track[i].href}">${img(p.art)}<b>${esc(p.title)}</b>${ico(chapter.flags[i]?'badge-check':'chevron-right',22)}</a>`).join('')}
      <a class="albumLink" href="#/medali">Album medali</a></div>`,back('','Peta'),'narrow');
    bindPair($('.finalCard'),look,()=>desc);
    return;
  }
  app.innerHTML=`<section class="galaxyStage finale" data-look="${id}"><div class="finWrap">
    <div class="row">${back('','Peta')}<a href="#/medali">${ico('award',19)} Medali ${medalsCount(n)}/${looks.length}</a></div>
    <div class="finTitle"><span>Misi akhir · ${label(n)}</span><h1>${title}</h1></div>
    <article class="finBox">
    ${livePair(look,'Ayo, '+name+'!', 'wave')}
    <div class="finPlay"><div class="finGoal"></div>
    <div class="finStage"></div><div class="finActions"></div>
    <div class="finNote" role="status"></div>
    <div class="finTools"><button type="button" id="resetFin">${ico('rotate-ccw',18)} Ulangi</button><button type="button" id="helpFin">${ico('lightbulb',18)} Bantuan</button></div></div>
    </article>${kit110(w,chapter,bag)}</div></section>`;
  const root=$('.finBox'),board=$('.finStage'),actions=$('.finActions'),note=$('.finNote');
  let hint,finished=false;
  const game={
    board,actions,n,id,name,look,
    start(goal,words,help){
      $('.finGoal').textContent=goal;hint=help;
      duoTalk(root,look,words,'wave',true);
    },
    say(msg,ok=true){
      if(finished)return;
      $('.koGift',root)?.remove();
      palMood(root,ok?'happy':'wonder');
      note.textContent=msg;setKoMood(root,ok?'happy':'support');beep(ok);
    },
    finish(){
      if(finished||!root.isConnected||selectedGrade()!==n||wallet().active.id!==id||!chapterState(id,n).ready)return;
      const stamps=read(finalKey,{}),key=medalKey(id,n),first=!stamps[key];
      if(first){
        stamps[key]=Date.now();
        if(!write(finalKey,stamps)){note.textContent='Penyimpanan terbatas. Medali hanya tersedia sementara.';}
        recordDailyActivity('final-'+key);
      }
      finished=true;
      $('.koGift',root)?.remove();
      const total=medalsCount(n);
      $('.finWrap>.row a:last-child').innerHTML=ico('award',19)+' Medali '+total+'/'+looks.length+'';
      duoTalk(root,look,ending,'proud',true);palMood(root,'happy');
      $('.finPlay').innerHTML=`<div class="finWin">
      <div class="medalSun">${img('medali-'+id)}</div>
      <h2 tabindex="-1">${first?'Medali baru!':'Misi tuntas lagi!'}</h2>
      <p>${total===looks.length?'Lengkap! Semua medali kelas ini sudah kamu raih.':total+' dari '+looks.length+' medali · '+label(n)}</p>
      <div class="actions">${link('cerita/'+id,'Penutup cerita','book-open','sun')}${link('rumah/koleksi/'+id,'Rumah Koko','house','soft')}${link('medali','Album medali','award')}${link('','Peta','orbit','soft')}<button type="button" class="textBtn" id="againFin">Main lagi</button></div></div>`;
      $('#againFin').onclick=()=>finaleView(id,rawGrade);
      hint=()=>ending;
      if(total===looks.length) $('.finWin h2').insertAdjacentHTML('beforebegin',img('medali-cup','finCup'));
      focusEl($('.finWin h2'));burst($('.medalSun'));pulseKoko(true);bgmStinger('fanfare');
    }
  };
  $('#resetFin').onclick=()=>finaleView(id,rawGrade);
  $('#helpFin').onclick=()=>{duoTalk(root,look,hint(),'think');note.textContent=hint()};
  bindPair(root,look,()=>hint());
  playFinal(game);
}


function travelWithKoko(look){
  const launch=$('.launchBtn'),source=$('#hiKoko');
  let moving=false;
  for(const node of [...$$('.universe .world'),launch]){
    node.addEventListener('click',event=>{
      if(calm()||event.defaultPrevented||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey||event.button!==0)return;
      const target=node===launch?$$('.universe .world').find(a=>a.hash===node.hash):node;
      if(!target||!source.animate)return;
      event.preventDefault();
      if(moving)return;
      const from=source.getBoundingClientRect(),to=$('.planetArt',target).getBoundingClientRect();
      if(from.top>innerHeight||to.top<0||to.top>innerHeight){location.hash=node.hash;return}
      moving=true;
      const traveller=document.createElement('div');
      traveller.className='koTravel';traveller.innerHTML=liveKoko(look.id,'wave',70);
      document.body.append(traveller);
      const x=from.x+from.width/2-35,y=from.y+from.height/2-35;
      const endX=to.x+to.width/2-35,endY=to.y+to.height/2-35;
      const frames=[{transform:`translate(${x}px,${y}px) scale(1.1)`},{transform:`translate(${(x+endX)/2+30}px,${(y+endY)/2-48}px) rotate(12deg)`},{transform:`translate(${endX}px,${endY}px) scale(.72)`}];
      const fly=traveller.animate(frames,{duration:460,easing:'ease-in-out'});
      const finish=()=>{
        traveller.remove();
        if(moving&&node.isConnected&&!$('dialog[open]'))location.hash=node.hash;
        moving=false;
      };
      fly.onfinish=finish;fly.oncancel=finish;
    });
  }
}
function kit110(w,chapter,bag){
  return `<details class="finKit"><summary>${ico('backpack',19)} Bekal dari 5 tujuan</summary>
      ${w.stops.map((p,i)=>`<a href="#/${chapter.track[i].href}" class="stopLink">${img(p.art)}<span><b>${esc(p.title)}</b><small>${esc(p.discipline||p.subject)}</small></span>${stars(bag.best[chapter.track[i].key])}</a>`).join('')}
    </details>`;
}

