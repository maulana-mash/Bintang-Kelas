function toy114(id){
 if(upgradeWorlds.some(w=>w.id===id))return img('medali-'+id,'toy114 token200');
 const i=['orbit','laut','rimba','es','nusantara','surya','prasejarah','pertanian','bajak','robotika','kerajaan','transportasi','laboratorium','can','bowl','pot'].indexOf(id);
 return '<span class="toy114" aria-hidden="true" style="background-position:'+(i%4)*100/3+'% '+Math.floor(i/4)*100/3+'%"></span>';
}
const houseKey114='bk_house_v1';
const paints114=[['Cahaya madu','#ffed9c',0],['Pagi di laut','#38ddfa',1],['Lembayung','#ce8eff',3],['Langit senja','#ff884b',5],['Aurora','#75efa0',10],['Malam bintang','#5974de',20]];
const spaces114={buku:['book-open','Buku'],lemari:['shirt','Lemari'],koleksi:['award','Rak'],ikan:['sparkles','Akuarium'],kebun:['leaf','Kebun'],hias:['sun','Dekorasi']};
function rooms114(data){
 const result={};
 for(let i=0;i<=9;i++){
  const x=data?.[i];
  if(!x||typeof x!=='object')continue;
  result[i]={display:looks.some(l=>l.id===x.display)?x.display:'',color:Number.isInteger(x.color)&&paints114[x.color]?x.color:0,
  water:Number.isInteger(x.water)&&x.water>=0&&x.water<=5?x.water:0,side:x.side===1?1:0};
 }
 return result;
}
function houseMerge114(own,incoming){
 const now=rooms114(own),other=rooms114(incoming);
 for(const [i,value] of Object.entries(other)){
   if(!now[i])now[i]=value;
   else now[i].water=Math.max(now[i].water,value.water);
 }
 return now;
}
function house114(tab='lemari',gift=''){
 if(!Object.hasOwn(spaces114,tab))tab='lemari';
 const n=selectedGrade(),base=read(houseKey114,{}),data=rooms114(base),room=data[n]??={display:'',color:0,water:0,side:0};
 const table=looks.map(l=>({l,...chapterState(l.id,n)}));
 const owned=table.filter(x=>x.stamp),count=table.reduce((s,x)=>s+x.count,0);
 const isMine=id=>owned.some(x=>x.l.id===id);
 if(!isMine(room.display))room.display='';
 if(paints114[room.color][2]>count)room.color=0;
 room.water=Math.min(count,room.water);
 const fishTotal=1+[2,6,12].filter(x=>x<=count).length;
 const showRoom=()=>window.scrollTo({top:0,behavior:calm()?'instant':'smooth'});
 const save=()=>{if(!write(houseKey114,data))toast('Ruang simpan penuh. Perubahan ini hanya sementara.')};
 const grid=(body,kind='')=>`<div class="shelf114 ${kind}">${body}</div>`;
 const plant=()=>room.water===5?toy114('pertanian'):!room.water?toy114('pot'):`<span class="plant114" data-water="${room.water}"><i style="height:${12+room.water*11}%"></i>${Array.from({length:room.water},(_,j)=>`<b style="bottom:${23+j*10}%;--dir:${j%2?1:-1}"></b>`).join('')}<u></u></span>`;
 let mood='wave';
 function draw(note=''){
  const bag=wallet(),look=bag.active,id=look.id,friend=finales[id][0],color=paints114[room.color][1];
  const display=room.display,highlight=isMine(gift)?gift:(display||owned[0]?.l.id);
  const pick=(t,action='')=>`<button type="button" class="btn soft" id="${t}114">${action}</button>`;
  const panels={
    buku:()=>`<div class="hTitle114"><h2>Buku Ekspedisi</h2><a href="#/rumah/koleksi">Papan Kenangan</a></div><div class="books200">${table.map(row=>{
      const key=row.l.id,open=Object.hasOwn(bag.bought,key),step=stage114(row);
      return `<a href="#/${open?'cerita':'kostum'}/${key}">${img(open?buddy(row.l):'medali-'+key)}<span><b>${tales114[key][0]}</b><small>${open?(step+1)+' / 7 · '+(row.stamp?'Putar ulang penutup':chapter114(step)):'Buka kostum '+esc(row.l.name)}</small>${row.stamp?esc(tales114[key][7]):''}</span>${ico(open?'chevron-right':'lock',18)}</a>`
    }).join('')}</div>`,
    lemari:()=>`<div class="hTitle114"><h2>Lemari Koko</h2><a href="#/kostum">Semua kostum ${ico('chevron-right',16)}</a></div>
    <p>Pilih kostum yang sudah kamu miliki. Teman Koko juga ikut berganti.</p>
    ${grid(looks.filter(l=>Object.hasOwn(bag.bought,l.id)).map(l=>`<button data-wear="${l.id}" aria-pressed="${l.id===id}">${img(worn(l))}<span>${esc(l.name)}</span></button>`).join('')+'<a href="#/kostum" class="more114">'+ico('shirt',32)+'<span>Buka kostum</span></a>')}`,
    koleksi:()=>`<div class="hTitle114"><h2>Rak kenangan</h2><a href="#/medali">${owned.length}/${looks.length} medali ${ico('chevron-right',16)}</a></div>
    <p>${owned.length?'Pilih satu kenangan untuk dipajang di kamar.':'Selesaikan misi akhir dunia pertamamu untuk membawa pulang kenangan.'}</p>
    ${highlight?`<div class="gift114">${toy114(highlight)}<b>${tales114[highlight][7]}</b>${pick('place',highlight===display?'Pindahkan':'Pajang')}</div>`:''}
    ${grid(table.map(({l,stamp})=>stamp?`<button data-gift="${l.id}" aria-pressed="${highlight===l.id}">${toy114(l.id)}<span>${tales114[l.id][7]}</span></button>`:`<a href="#/${Object.hasOwn(bag.bought,l.id)?finalLink(l.id,n):'kostum/'+l.id}" class="dim114">${toy114(l.id)}<span>${ico('lock',13)} ${finales[l.id][0]}</span></a>`).join(''))}`,
    ikan:()=>`<div class="hTitle114"><h2>Akuarium mini</h2><b>${fishTotal}/4 ikan</b></div>
    <p>${fishTotal===4?'Seluruh keluarga Buih sudah berkumpul.':'Ikan berikutnya datang setelah '+[2,6,12][fishTotal-1]+' tujuan selesai.'} Ketuk air untuk memberi makan.</p>
    <button type="button" class="tank114" id="feed114" aria-label="Beri makan ikan">${Array.from({length:fishTotal},(_,i)=>`<span style="--y:${12+i*18}%;--delay:-${i*3}s;--hue:${i*77}deg;--x:${i*21+6}%">${palRig('laut')}</span>`).join('')}</button>
    <button type="button" class="btn primary" id="fish114">Beri makan</button>`,
    kebun:()=>`<div class="hTitle114"><h2>Kebun Tuni</h2><b>${room.water}/5 tahap</b></div><p>Setiap tujuan yang berhasil kamu selesaikan memberi satu tetes air. Bantu Tuni merawat bunga di kamar.</p><div class="garden114">${plant()}<div><b>${room.water===5?'Bungamu mekar!':(Math.min(5,count)-room.water)+' tetes tersedia'}</b>${room.water===5?pick('bloom','Sapa bunga'):room.water<count?pick('water',toy114('can')+'Siram tanaman'):link('','Kembali belajar','book-open')}</div></div>`,
    hias:()=>`<div class="hTitle114"><h2>Lampu kamar</h2><b>${count}/${totalStops200()} tujuan</b></div><p>Warna baru terbuka saat kamu menyelesaikan lebih banyak tujuan di kelas ini.</p>
    ${grid(paints114.map(([nm,hex,limit],i)=>`<button data-paint="${i}" aria-pressed="${room.color===i}" ${limit>count?'disabled':''}><i style="background:${hex}"></i><span>${nm}${limit>count?' · '+limit+' tujuan':''}</span></button>`).join(''))}`
  };
  app.innerHTML=`<section class="house114" style="--light:${color}"><div class="roomWrap114">
   <div class="tRow114">${back('','Peta')}<a href="#/cerita/${id}">${ico('book-open',18)} Cerita ${friend}</a></div>
   <div class="roomLayout114">
   <div class="roomScene114" data-color="${room.color}">
    <div class="litRoom114"></div>
    <div class="rName114"><h1>Rumah Koko</h1><span>${esc(profile().nama||'Penjelajah')} · ${label(n)}</span></div>
    <a href="#/rumah/lemari" class="door114" aria-label="Buka lemari">${ico('shirt',21)}</a>
    <a href="#/rumah/koleksi" class="shelfPin114" aria-label="Lihat rak">${ico('award',21)}</a>
    <a href="#/rumah/kebun" class="pot114" aria-label="Rawat tanaman">${plant()}</a>
    <a href="#/rumah/ikan" class="bowl114" aria-label="Lihat akuarium">${toy114("bowl")}${palRig('laut')}</a>
    ${display?`<a href="#/rumah/koleksi/${display}" aria-label="${tales114[display][7]}" class="prize114 pos${room.side}">${toy114(display)}</a>`:''}
    <button type="button" class="roomK114" aria-label="Ajak Koko bermain">${liveKoko(id,mood,215)}</button>
    <button type="button" class="roomP114" aria-label="Sapa ${friend}">${palRig(id)}</button>
    <button type="button" class="roomNote114" aria-live="polite">${esc(note||'Main bersama '+friend+'!')}</button>
   </div>
   <div class="roomSheet114"><nav aria-label="Bagian Rumah Koko">${Object.entries(spaces114).map(([tag,[icon,title]])=>`<a href="#/rumah/${tag}" ${tag===tab?'aria-current="page"':''}>${ico(icon,21)}${title}</a>`).join('')}</nav><div class="inRoom114">${panels[tab]()}</div></div>
   </div></div></section>`;
  const scene=$('.roomScene114'),line=$('.roomNote114');
  line.onclick=()=>trio114(scene,id);
  let index=0;
  $('.roomK114').onclick=()=>{
   document.querySelector('.play114')?.remove(); const [pose,text]=[['happy','Coba ketuk temanku, '+friend+'!'],['curious','Jelajahi lemari dan rak di kamarku.'],['proud','Kita sudah menuntaskan '+count+' tujuan!'],['wave','Tos, Sahabat!']][index++%4];
   setKoMood(scene,pose);line.textContent=text;burst($('.roomK114'));beep();
  };
  $('.roomP114').onclick=()=>{
   document.querySelector('.play114')?.remove(); const text=voices200.companions17.find(v=>v.id===id).lines[index++%2].teks;
   react114(scene,id);giftTrick114(scene,id);setKoMood(scene,'curious');line.textContent=friend+' · '+text;palRead(id,text);
  };
  $$('[data-wear]').forEach(b=>b.onclick=()=>{
   const newId=b.dataset.wear;
   if(!Object.hasOwn(wallet().bought,newId)||!selectLook(newId))return;
   bgmSetLook(newId);mood='happy';draw('Halo, '+finales[newId][0]+'!');showRoom();
  });
  $$('[data-gift]').forEach(b=>b.onclick=()=>{gift=b.dataset.gift;draw('Kenangan dari '+finales[gift][0]);$('.gift114').scrollIntoView({block:'center'})});
  if($('#place114'))$('#place114').onclick=()=>{
   if(display===highlight)room.side=1-room.side;
   room.display=highlight;save();draw('Kenanganmu sudah dipajang!');burst($('.prize114'));showRoom();
  };
  $$('[data-paint]').forEach(b=>b.onclick=()=>{
    room.color=+b.dataset.paint;save();draw('Lampu baru · '+paints114[room.color][0]);beep();showRoom();
  });
  if($('#water114'))$('#water114').onclick=()=>{
    if(room.water>=Math.min(5,count))return;
    room.water++;save();draw(room.water===5?'Lihat, bungamu mekar!':'Tanamanmu tumbuh!');burst($('.pot114'));beep();
  };
  if($('#bloom114'))$('#bloom114').onclick=()=>{burst($('.pot114'));setKoMood(scene,'happy');palRead('rimba','Terima kasih sudah merawat bungaku.')};
  const tank=$('#feed114');
  if(tank){
    let timer;
    tank.onclick=e=>{
     const rect=tank.getBoundingClientRect(),x=e.clientX?Math.min(83,Math.max(1,(e.clientX-rect.left)/rect.width*100-7)):45;
     tank.style.setProperty('--bite',x+'%');tank.classList.add('feeding');clearTimeout(timer);
     $('#fish114').textContent='Nyam, terima kasih!';beep();
     timer=setTimeout(()=>{if(!tank.isConnected)return;tank.classList.remove('feeding');$('#fish114').textContent='Beri makan'},1800);
    };
    $('#fish114').onclick=()=>tank.click();
  }
 }
 draw();
 if(location.hash.includes('/rumah/')&&innerWidth<805&&innerHeight>innerWidth){
   const thisPage=$('.roomSheet114');
   requestAnimationFrame(()=>{if(thisPage.isConnected)window.scrollBy({top:Math.max(0,thisPage.getBoundingClientRect().top-innerHeight*.42),behavior:'instant'})});
 }
}




