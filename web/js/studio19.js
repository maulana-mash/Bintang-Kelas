// Simulasi dan permainan mandiri. Hanya aktivitas selesai yang masuk misi harian.
const rooms19=[
  ['cahaya','Panggung cahaya','laboratorium-sains','Campur sinar merah, hijau, dan biru.','#d9d7ff'],
  ['tuas','Jembatan seimbang','laboratorium-angka','Geser beban di kedua sisi tuas.','#ffe4a9'],
  ['bola','Jatuh bebas','dunia-sains','Bandingkan gravitasi tiga dunia.','#c5f1ff'],
  ['teman','Teman kembar','teman-prasejarah','Balik kartu dan ingat letak teman.','#c3f5dc'],
  ['robot','Antar paket Bip','teman-robotika','Rancang rute robot ke kotak hadiah.','#ffdbda'],
  ['air','Misi air','laut-sains','Tuang air sampai jumlahnya pas.','#cce5ff']
];
function gallery19(){
  const group=(start,title)=>`<h2>${title}</h2><div class="roomList">${rooms19.slice(start,start+3).map(([id,name,art,desc,color])=>`<a href="#/studio/${id}" style="--tint:${color}">${img(art)}<span><b>${name}</b><small>${desc}</small></span>${ico('chevron-right')}</a>`).join('')}</div>`;
  return `<section class="studioIndex">${group(0,'Percobaan baru')}${group(3,'Arena permainan')}<div class="actions">${link('irama','Ikuti irama','music','soft')}${link('audio-latih','Latihan dunia','headphones','soft')}</div></section>`;
}
function studio19(id){
  const spec=rooms19.find(r=>r[0]===id);
  if(!spec)return unknown();
  const [,name,art,desc,tint]=spec;
  page(name,desc,`<article class="sheet desk19" style="--tint:${tint}">
    <div class="brief19">${img(worn())}<strong id="task19"></strong></div>
    <div id="scene19"></div><div id="pad19"></div><div id="hint19" role="status"></div>
    <div class="row"><button class="textBtn" id="reset19">${ico('rotate-ccw',18)} Mulai ulang</button>${link('lab','Lab lainnya','flask-conical','soft')}</div>
    </article>`, back('lab','Kembali ke Lab'),'narrow');
  const stage=$('#scene19'),pad=$('#pad19'),hint=$('#hint19'),task=$('#task19');
  $('#reset19').onclick=()=>studio19(id);
  let won=false;
  const finish=(msg)=>{
    if(won||!stage.isConnected)return;
    won=true;
    hint.textContent=msg;
    hint.classList.add('solved');
    recordDailyActivity('studio-'+id);
    pulseKoko(true);burst(hint);bgmStinger('win');
  };
  const range=(title,min,max,value,key,unit='')=>`<label>${title} <output id="num${key}">${value}${unit}</output><input type="range" aria-label="${title}" id="drag${key}" min="${min}" max="${max}" value="${value}"></label>`;
  const bind=(fn,unit='')=>$$('input',pad).forEach((el,i)=>el.oninput=()=>{ $('#num'+i).textContent=el.value+unit;fn() });
  const values=()=>$$('input',pad).map(v=>Number(v.value));
  if(id==='cahaya'){
    task.textContent='Buat cahaya putih dengan menyalakan ketiga lampu sampai penuh.';
    stage.innerHTML='<div class="light19"><i></i><i></i><i></i></div>';
    pad.innerHTML=['Merah','Hijau','Biru'].map((t,i)=>range(t,0,100,i===0?100:35,i,'%')).join('');
    const update=()=>{
      const a=values();
      $$('.light19 i').forEach((e,i)=>e.style.opacity=a[i]/100);
      if(a.every(v=>v===100))finish('Putih! Ketiga sinar bertumpuk di tengah. Sekarang coba campuran lain.');
      else {hint.classList.remove('solved');won=false;const preset=mixes.find(([,levels])=>levels.every((v,i)=>v===a[i]));
        hint.textContent=a.every(v=>!v)?'Tanpa cahaya, panggung gelap.':preset?['Merah dan hijau menghasilkan kuning.','Hijau dan biru menghasilkan sian.','Merah dan biru menghasilkan magenta.'][mixes.indexOf(preset)]:a[0]===a[1]&&a[1]===a[2]?'Ketiga sinar sama kuat. Tambah kecerahannya sampai penuh.':'Amati warna di tengah saat kamu mengubah setiap sinar.';}
    };
    const mixes = [['Kuning',[100,100,0]],['Sian',[0,100,100]],['Magenta',[100,0,100]],['Gelap',[0,0,0]]];
    pad.insertAdjacentHTML('beforeend','<div class="labPresets">'+mixes.map(([title],i)=>labButton('data-mix="'+i+'"',title)).join('')+'</div>');
    bind(update,'%');update();
    $$('[data-mix]',pad).forEach(button=>button.onclick=()=>{
      const [,levels]=mixes[Number(button.dataset.mix)];
      $$('input',pad).forEach((range,i)=>{range.value=levels[i];$('#num'+i).textContent=levels[i]+'%'});
      update();
    });
  }else if(id==='tuas'){
    task.textContent='Buat jembatan mendatar. Beban kiri 2 kg dan kanan 3 kg.';
    stage.innerHTML=`<div class="beam19"><i>2 kg</i><i>3 kg</i></div><div class="pivot19"></div>`;
    pad.innerHTML=range('Jarak kiri',1,6,2,0,' m')+range('Jarak kanan',1,6,4,1,' m');
    const update=()=>{
      const [a,b]=values(),d=3*b-2*a;
      $('.beam19').style.transform='rotate('+Math.max(-18,Math.min(18,d*3))+'deg)';
      $$('.beam19 i').forEach((e,i)=>e.style.left=50+(i?b:-a)*7+'%');
      if(!d)finish('Seimbang! Kedua hasil kali sama dengan '+(2*a)+'.');
      else{won=false;hint.classList.remove('solved');hint.textContent='Kiri 2 × '+a+' = '+(2*a)+' · Kanan 3 × '+b+' = '+3*b+'. Geser beban di sisi yang turun lebih dekat ke tengah.'}
    };
    pad.insertAdjacentHTML('beforeend','<div class="labPresets">'+['Kiri','Kanan'].map((side,i)=>[-1,1].map(delta=>
      labButton('data-weight="'+i+'" data-step="'+delta+'"',side+(delta===1?' +1 m':' −1 m'))).join('')).join('')+'</div>');
    bind(update,' m');update();
    $$('[data-weight]',pad).forEach(button=>button.onclick=()=>{
      const range=$('#drag'+button.dataset.weight);
      range.value=Number(range.value)+Number(button.dataset.step);
      range.dispatchEvent(new Event('input'));
    });
  }else if(id==='bola'){
    task.textContent='Jatuhkan bola dari ketinggian yang sama di tiga tempat. Mana yang paling lambat?';
    const seen=new Map();
    stage.innerHTML='<div class="drop19"><div></div></div>';
    pad.innerHTML=range('Tinggi',1,6,3,0,' m')+'<div class="actions">'+['Bumi','Bulan','Mars'].map((v,i)=>`<button class="btn soft" data-grav="${i}">${v}</button>`).join('')+'</div>';
    const ball=$('.drop19>div'),names=['Bumi','Bulan','Mars'];
    pad.insertAdjacentHTML('beforeend','<div class="gravityTimes">'+names.map(name=>'<div>'+name+'<b>—</b></div>').join('')+'</div>');
    const times=$$('.gravityTimes b',pad);
    const ready=()=>{times.forEach(el=>el.textContent='—');ball.getAnimations().forEach(a=>a.cancel());ball.style.bottom=values()[0]*13+'%';seen.clear();won=false;hint.classList.remove('solved');hint.textContent='Model tanpa hambatan udara. Ketuk nama tempat untuk menjatuhkan bola.'};
    bind(ready);ready();
    $$('[data-grav]').forEach((e,i)=>e.onclick=()=>{
      const h=values()[0], t=Math.sqrt(2*h/[9.81,1.62,3.71][i]);
      ball.getAnimations().forEach(a=>a.cancel());
      const done=()=>{
        if(!stage.isConnected)return;
        times[i].textContent=t.toFixed(2).replace('.',',')+' dtk';
        seen.set(i,names[i]+' '+t.toFixed(2).replace('.',',')+' dtk');
        hint.textContent=[...seen.values()].join(' · ');
        if(seen.size===3){if(won){hint.textContent+='. Gravitasi Bulan paling kecil.';return}finish(hint.textContent+'. Gravitasi Bulan paling kecil, jadi bola jatuh paling lambat.')}
      };
      if(calm()){ball.style.bottom='0%';done();return}
      const frames=Array.from({length:41},(_,j)=>({bottom:(13*h*(1-(j/40)**2))+'%'}));
      ball.animate(frames,{duration:t*1000,fill:'forwards'}).onfinish=done;
    });
  }else if(id==='teman'){
    const pool=shuffleCards(NEW_WORLDS.slice()).slice(0,6);
    const deck=[...pool,...pool];
    for(let i=deck.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[deck[i],deck[j]]=[deck[j],deck[i]]}
    task.textContent='Temukan enam pasang teman Koko. Tidak perlu terburu-buru.';
    stage.innerHTML='<div class="pairs19">'+deck.map((w,i)=>`<button aria-label="Kartu ${i+1}"><span>${i+1}</span>${img('teman-'+w.id)}</button>`).join('')+'</div>';
    let last=-1,busy=false,pairs=0,turns=0;
    const cards=$$('.pairs19 button');
    cards.forEach((b,i)=>b.onclick=()=>{
      if(busy||b.disabled||i===last||!stage.isConnected)return;
      b.classList.add('open');b.setAttribute('aria-label',deck[i].buddy);
      if(last===-1){last=i;hint.textContent=deck[i].buddy+' muncul. Cari kembarannya.';return}
      const j=last;last=-1; turns++;
      if(deck[j].id===deck[i].id){
        b.disabled=cards[j].disabled=true;pairs++;beep();
        if(pairs===6)return finish('Enam pasangan ditemukan dalam '+turns+' giliran!');
      }else{
        busy=true;setTimeout(()=>{for(const k of [j,i]){cards[k].classList.remove('open');cards[k].setAttribute('aria-label','Kartu '+(k+1))}busy=false},900);
      }
      hint.textContent=pairs+'/6 pasang · '+turns+' giliran';
    });
  }else if(id==='robot'){
    task.textContent='Susun panah agar Bip mencapai bintang. Hindari batu ungu!';
    const walls=[1,5,7,10,12],moves=[],dirs=['↑','→','↓','←'];
    stage.innerHTML='<div class="grid19">'+Array.from({length:16},(_,i)=>`<div class="${walls.includes(i)?'rock':''}">${i===15?img('bintang'):''}</div>`).join('')+img('teman-robotika','bip19')+'</div>';
    pad.innerHTML='<div class="actions">'+dirs.map((d,i)=>`<button class="btn soft" aria-label="${['Atas','Kanan','Bawah','Kiri'][i]}" data-direction="${i}">${d}</button>`).join('')+'</div><div class="actions"><button class="btn soft" id="undo19">Hapus satu</button><button id="run19" class="btn primary">Jalankan</button></div>';
    pad.before(hint);
    const bip=$('.bip19'),set=i=>bip.style.transform=`translate(${i%4*100}%,${Math.floor(i/4)*100}%)`;
    const show=()=>{set(0);hint.textContent=moves.map(d=>dirs[d]).join(' ')||'Ketuk panah untuk memberi perintah.'};
    show();
    $$('[data-direction]').forEach((b,i)=>b.onclick=()=>{if(moves.length<14)moves.push(i);show()});
    $('#undo19').onclick=()=>{moves.pop();show()};
    $('#run19').onclick=async()=>{
      const controls=$$('button',pad);controls.forEach(b=>b.disabled=true);
      set(0);let pos=0;
      hint.textContent='Bip bergerak…';
      for(const dir of moves){
        if(!calm())await new Promise(r=>setTimeout(r,380));
        if(!stage.isConnected)return;
        const n=pos+[-4,1,4,-1][dir];
        if(n<0||n>=16||walls.includes(n)||Math.abs(n%4-pos%4)>1){hint.textContent='Jalan tertutup. Hapus langkah terakhir atau mulai ulang.';break}
        pos=n;set(n);
        if(pos===15){finish('Paket sampai! Kamu baru saja membuat program untuk Bip.');return}
      }
      if(hint.textContent==='Bip bergerak…')hint.textContent='Belum sampai. Tambahkan panah lagi.';
      controls.forEach(b=>b.disabled=false);
    };
  }else{
    task.textContent='Sisakan tepat 4 liter di tabung besar. Air mengalir sampai tabung penuh atau kosong.';
    let a=0,b=0,turn=0;
    stage.innerHTML='<div class="jugs19"><div><i></i><b></b></div><div><i></i><b></b></div></div>';
    const update=()=>{
      $$('.jugs19>div').forEach((e,i)=>{const val=i?b:a,cap=i?3:5;$('i',e).style.height=val/cap*100+'%';$('b',e).textContent=val+' / '+cap+' L'});
      if(a===4){finish('Tepat 4 liter dalam '+turn+' langkah!');$$('button',pad).forEach(b=>b.disabled=true)}
      else hint.textContent='Langkah '+turn+' · Coba isi tabung besar, lalu tuang ke tabung kecil.';
    };
    const ops=[['Isi besar',()=>a=5],['Isi kecil',()=>b=3],['Besar → kecil',()=>{const v=Math.min(a,3-b);a-=v;b+=v}],['Kecil → besar',()=>{const v=Math.min(b,5-a);b-=v;a+=v}],['Kosongkan besar',()=>a=0],['Kosongkan kecil',()=>b=0]];
    pad.className='jugActions';
    for(const [name,op] of ops){
      const btn=document.createElement('button');btn.className='btn soft';btn.textContent=name;pad.append(btn);
      btn.onclick=()=>{const before=a+10*b;op();if(before!==a+10*b)turn++;update()};
    }
    update();
  }
}
