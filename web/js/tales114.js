// Each chapter follows the number of distinct successful destinations, in any order.
const tales114={
 orbit:['Pesan dari orbit','Piko menangkap pesan dari stasiun. Jalur pulang hilang di antara bintang!','Satu lampu berkedip di kejauhan. Piko mengenali warnanya.','Koko membuka peta. Dua titik cahaya membentuk garis pendek.','Di balik planet biru, sebuah antena menoleh ke arah kita.','Piko menerima kabar. Teman-teman di stasiun menunggu kita!','Lima lampu memandu jalan pulang. Ayo rakit roket bersama Piko!','Bintang penunjuk','✦'],
 laut:['Teluk yang sunyi','Buih mengintip dari karang pucat. Ke mana perginya kawanan ikan kecil?','Seekor ikan mengintip. Ia mengikuti gelembung yang dibuat Buih.','Sinar matahari mulai menembus air. Warna merah muda muncul di ujung karang.','Dua kuda laut kembali menari. Masih ada kaleng yang tersangkut di dasar.','Terdengar gemerisik sirip. Kawanan ikan menunggu di luar teluk.','Karang mulai pulih. Ayo angkat sampah terakhir bersama Buih!','Karang merah muda','●'],
 rimba:['Lentera pohon tua','Pohon tua kehilangan daunnya. Tuni mencari cahaya agar kuncupnya tumbuh lagi.','Sebuah benih terbuka di sela akar.','Dua cahaya mungil menari di antara dahan. Tuni melambai kepada mereka.','Embun menetes dari daun pertama. Seekor kunang-kunang membalas sapaan kita.','Angin membawa harum daun muda. Tinggal pucuk tertinggi yang gelap.','Tuni melihat kawanan kunang-kunang. Ikuti cahaya mereka menuju pucuk!','Benih bercahaya','✿'],
 es:['Pinu mencari jalan','Selembar es hanyut saat Pinu bermain. Igloo keluarganya ada di seberang.','Pinu mengibas salju. Ada jejak kecil di bawahnya!','Dari balik kabut muncul cahaya jendela igloo.','Angin mereda. Pinu mendengar panggilan dari seberang sungai.','Koko melihat beberapa pijakan mengapung. Pinu mendekat perlahan.','Jalur es mulai terlihat. Bantu Pinu memilih pijakan sampai ke rumah!','Kristal salju','❄'],
 nusantara:['Undangan untuk semua','Rangga membawa undangan festival. Angin menerbangkan kartu bergambar rumah adat!','Kartu pertama terselip di antara daun kelapa.','Di atap sebuah rumah, Rangga menemukan pita undangan berwarna merah.','Koko melihat gambar atap yang sama di dua kartu. Rupanya mereka berpasangan!','Lampion mulai dipasang. Tamu dari berbagai daerah sudah dalam perjalanan.','Semua undangan terkumpul. Temukan pasangan gambar rumah untuk memulai pesta!','Lampion festival','✦'],
 surya:['Senja tanpa sinar','Suri bangun saat langit meredup. Cahaya di puncak istana telah terpecah.','Sinar kecil mendarat di ujung sayapnya.','Cahaya kedua memantul dari jendela bundar.','Tiga garis emas mengarah ke menara. Koko menemukan pintu tersembunyi.','Di dalam menara ada tiga cincin besar dengan permata yang bisa berputar.','Semua sinar tiba di menara. Putar cincinnya agar cahaya menyatu!','Permata matahari','☀'],
 prasejarah:['Suara dari telaga','Dino mengejar kupu-kupu sampai kehilangan jejak keluarganya.','Ada cap kaki kecil di lumpur. Dino menempelkan kakinya di sana.','Daun pakis bergoyang. Dari baliknya terdengar percikan air.','Jejak baru menuju batu besar. Dino mengenali bekas ekor kakaknya.','Di balik bukit tampak telaga berkilau. Ada yang memanggil Dino!','Jalan berlumpur menyimpan urutan jejak. Ikuti bersama Dino sampai ke telaga!','Fosil kecil','✦'],
 pertanian:['Keranjang untuk desa','Pipi ingin berbagi hasil kebun. Keranjangnya masih kosong menjelang festival.','Kecambah pertama muncul setelah hujan.','Bunga-bunga kecil mengundang lebah ke kebun Pipi.','Wortel menyembul dari tanah. Koko membawa keranjang baru.','Pipi mengajak tetangga memetik apel dan jagung.','Panen berlimpah! Bantu Pipi memilah hasilnya agar mudah dibagikan.','Bunga kebun','✿'],
 bajak:['Pesan dalam botol','Ara melihat botol terombang-ambing. Di dalamnya ada peta yang basah.','Kertas mulai kering. Sebuah panah terlihat di ujung peta.','Ara terbang tinggi dan menemukan teluk seperti gambar di peta.','Ombak surut. Ada tanda kecil di pasir dekat pohon kelapa.','Koko menemukan kompas di bawah cangkang kosong.','Arah di peta sudah jelas. Pandu Ara menuju peti rahasia!','Kompas pelaut','✧'],
 robotika:['Malam di Kota Daya','Bip berpatroli di kota yang tiba-tiba gelap. Hanya antenanya yang menyala.','Bip menemukan baterai cadangan di bengkel.','Kabel biru kembali tersambung. Lampu kecil di panel mulai berkedip.','Bip menekan satu sakelar. Lampu sebelahnya ikut berubah!','Koko melihat sembilan lampu yang saling terhubung di pusat kota.','Listrik sudah mengalir. Atur sakelar agar seluruh lampu menyala!','Lampu kota','✧'],
 kerajaan:['Cermin bulan perak','Lumi mengundang semua sahabat. Gerbang jamuan terkunci oleh cermin yang retak.','Di rerumputan ada permata berkilauan diterpa cahaya bulan.','Lumi membersihkan separuh cermin dengan ujung jubahnya.','Koko melihat pantulan permata di air yang tenang.','Lumi menemukan ruang kosong di sisi kanan cermin.','Permata sudah terkumpul. Susun bayangannya agar gerbang terbuka!','Mahkota bulan','✦'],
 transportasi:['Perjalanan sebelum senja','Tutu harus mengantar penumpang pulang. Badai semalam menggeser rel di teluk.','Tutu membunyikan peluit. Petugas stasiun membalas dengan lambaian tangan.','Ranting yang melintang sudah dibersihkan dari jalur.','Dari jendela gerbong, Koko melihat beberapa rel menghadap arah berbeda.','Jembatan sudah diperiksa. Tutu bersiap di awal jalur.','Kita tinggal meluruskan rel. Sambungkan jalur untuk kereta terakhir!','Peluit masinis','✧'],
 laboratorium:['Pelangi dalam botol','Titik ingin membawa pelangi ke ruang pamer. Botolnya hanya berisi udara.','Sebuah lampu merah menyinari meja percobaan.','Lampu hijau menyala. Titik melihat warna baru saat dua cahaya bertemu.','Koko menemukan lampu biru di rak paling atas.','Di dinding muncul lingkaran cahaya. Titik menggeser lampu agar saling bertemu.','Ketiga lampu siap. Campurkan cahayanya sesuai contoh di ruang pamer!','Prisma cahaya','✦']
};
for(const w of upgradeWorlds){
 const c=w.cerita7Bab;
 tales114[w.id]=[c.judul,...c.bab.slice(0,6),c.kenangan,c.simbolLangit];
}
const stage114=c=>c.stamp?6:c.count;
function page114(id,num){
 return num===6?finales[id][2]:tales114[id][num+1];
}
function chapter114(num){
 return num===6?'Penutup':num===0?'Pembuka':'Bab '+num;
}
function sky114(id,num){
 const count=num===6?12:num+1;
 return `<div aria-hidden="true" class="dust114 d114-${id}" style="--sun:${(6-num)*.046}">${Array.from({length:count},(_,i)=>`<i style="left:${4+i*83%91}%;top:${8+i*27%64}%;--lag:-${i*.63}s">${ico(journey(id).icon,17)}</i>`).join('')}</div>`;
}
function storyLinks114(look,n){
 const id=look.id,num=stage114(chapterState(id,n));
 return `<div class="storyLinks114"><a class="tLink114" href="#/cerita/${id}">${ico('book-open',23)}<span><small>${chapter114(num)} · Cerita ${finales[id][0]}</small><b>${tales114[id][0]}</b></span>${ico('chevron-right',18)}</a><a href="#/rumah" class="toHome114">${ico('house',22)} Rumah Koko</a></div>`;
}
function mapTale114(look,n){
 const id=look.id,step=stage114(chapterState(id,n));
 const map=$('.mapWrap');
 $('.mapGrade',map)?.insertAdjacentHTML('afterend',`<a href="#/rumah" class="hut114" aria-label="Rumah Koko">${ico('house',18)}<span>Rumah</span></a><a href="#/cerita/${id}" class="shortcut114" aria-label="Cerita ${finales[id][0]}">${ico("book-open",18)}</a>`);
 $('.homeBody')?.insertAdjacentHTML('afterbegin',storyLinks114(look,n));
 const zone=$('.galaxyStage');
 zone.insertAdjacentHTML('afterbegin',sky114(id,step));
 const copy=$('.mapTitle p',zone);
 copy.innerHTML=`<a href="#/cerita/${id}" class="mapBook114">${ico('book-open',17)} ${tales114[id][0]} · ${chapter114(step)} ${ico('chevron-right',17)}</a>`;
 if(id==='laut'){
   zone.insertAdjacentHTML('afterbegin',reef114(step));
 }
}
function reef114(num){
 return `<div class="reef114" aria-hidden="true" style="--reef:${.12+num*.2}">${Array.from({length:num},(_,i)=>`<span style="--quietX:${4+i*16}%;top:${30+(i*19)%61}%;--delay:-${i*4.7}s;--swim:${18+i}s">${img('teman-laut')}</span>`).join('')}</div>`;
}
function story114(id){
 const look=wallet().active;
 if(!Object.hasOwn(wallet().bought,id))return closet(looks.some(l=>l.id===id)?id:look.id);
 const n=selectedGrade(),w=journey(id),c=chapterState(id,n),max=stage114(c);
 const [name]=finales[id],unplayed=c.flags.indexOf(false);
 let t=max;
 const draw=()=>{
  const next=t<max?'Lanjut cerita':t===6?'Pajang kenangan':t===5?'Misi akhir':'Mulai tujuan '+(c.count+1);
  const dest=t===6?'rumah/koleksi/'+id:t===5?finalLink(id,n):c.track[unplayed]?.href;
  const line=page114(id,t);
  app.innerHTML=`<section class="galaxyStage tale114" data-look="${id}">
  <div class="taleIn114"><div class="tRow114">${back('','Peta')}<a href="#/rumah">${ico('house',18)} Rumah</a></div>
  <div class="storyLabel114">Cerita ${name} · ${chapter114(t)}</div><h1>${tales114[id][0]}</h1>
  <div class="scene114 phase-${t}" style="--dim:${(6-t)*.055}">
   ${sky114(id,t)}${id==='laut'?reef114(t):''}
   <div class="props114">${w.stops.map((s,i)=>`<span style="--i:${i}" class="${i<t?'lit':''}">${img(s.art)}</span>`).join('')}</div>
   <button type="button" class="tKo114" aria-label="Sapa Koko">${liveKoko(id,t===6?'proud':t===0?'curious':'wave',200)}</button>
   <button type="button" class="tPal114" aria-label="Sapa ${name}">${palRig(id,t===6?'happy':'idle')}</button>
   ${t===6?'<div class="tSeal114">'+toy114(id)+'</div>':''}
  </div>
  <article class="read114"><div class="tRow114"><strong id="speaker114">${name} · ${palVoices[id][2]}</strong><button type="button" id="say114" aria-label="Dengarkan cerita">${ico('volume-2',20)}</button></div>
  <p id="line114" aria-live="polite">${esc(line)}</p>
  <div class="segments114">${Array.from({length:7},(_,i)=>`<button type="button" data-part="${i}" aria-label="${chapter114(i)}" ${i>max?'disabled':''} ${i===t?'aria-current="step"':''}><i></i></button>`).join('')}</div>
  <div class="turn114"><button type="button" class="btn soft" id="prev114" aria-label="Sebelumnya" ${!t?'disabled':''}>${ico('chevron-left',22)}</button>
  ${t<max?`<button type="button" class="btn primary" id="next114">${next} ${ico('chevron-right',20)}</button>`:link(dest,next,t===6?'house':'flag','sun')}</div>
  <a class="return114" href="#/cerita/${id}" id="restart114">Baca dari awal</a></article></div></section>`;
  function go(i){stopVoice();t=i;draw();if(innerHeight<670)window.scrollTo({top:0,behavior:'instant'})}
  $('#prev114').onclick=()=>go(t-1);
  $('#restart114').onclick=e=>{e.preventDefault();go(0)};
  if($('#next114'))$('#next114').onclick=()=>go(t+1);
  $$('[data-part]').forEach(x=>x.onclick=()=>go(+x.dataset.part));
  $('#say114').onclick=()=>narrate200(line,'cerita-'+id+'-'+t+'.m4a');
  $('#say114').title='Dengarkan cerita';
  $('#speaker114').textContent=t===6?name+' · '+palVoices[id][2]:'Koko · '+chapter114(t);
  $('.tKo114').onclick=()=>{setKoMood($('.scene114'),'happy');burst($('.tKo114'));window.kokoSpeakClip?.('salam',true)};
  $('.tPal114').onclick=()=>{react114($('.scene114'),id);palRead(id,voices200.companions17.find(v=>v.id===id).lines[t%2].teks)};
  if(t===6)burst($('.tPal114'));
 };
 draw();
}



function adventureCard200(look,n){
 const id=look.id;
 return `<article class="adventure200" data-look="${id}" style="--recovery:${.38+.1*n}">
  <div>${journey(id).stops.map((s,i)=>`<span class="${i<n?'lit':''}">${img(s.art)}</span>`).join('')}</div>
  <a href="#/cerita/${id}"><small>${chapter114(n)} · ${n+1} / 7</small><strong>${tales114[id][0]} ${ico('chevron-right',18)}</strong></a>
  <p>${esc(page114(id,n))}</p>
  <button type="button" data-story200="${id}" data-page200="${n}">${ico('volume-2',18)} Dengarkan cerita</button>
 </article>`;
}
document.addEventListener('click',e=>{
 const btn=e.target.closest?.('[data-story200]');if(!btn)return;
 const id=btn.dataset.story200,n=+btn.dataset.page200;
 narrate200(page114(id,n),'cerita-'+id+'-'+n+'.m4a');
 setKoMood(btn.closest('.finalCard,.result'),'proud');
});
