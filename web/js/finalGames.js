// No question content here. Every challenge is playable with taps or keyboard buttons.
function playFinal({board,actions,n,id,name,look,start,say,finish}){
  const mix=arr=>shuffleCards([...arr]);
  const seq=(count,f)=>Array.from({length:count},(_,i)=>f(i)).join('');
  const btn=(text,attr='')=>`<button type="button" ${attr}>${text}</button>`;
  const svg=(body,view='0 0 100 100')=>`<svg viewBox="${view}" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
  const tool=(labels,fn)=>{actions.innerHTML=labels.map(x=>btn(x)).join('');$$('button',actions).forEach((b,i)=>b.onclick=()=>fn(i,b))};
  const cells=(length,cols,fn,click)=>{
    board.innerHTML=`<div class="finCells" style="--cols:${cols}">${seq(length,fn)}</div>`;
    $$('button',board).forEach((b,i)=>b.onclick=()=>click(i,b));
  };
  board.classList.add('game-'+id);
  const easy=n<=2;
  if(upgradeWorlds.some(w=>w.id===id))return challenge200({board,actions,id,start,say,finish,tool,mix,easy});
  if(id==='orbit'){
    const parts=['Mesin','Badan','Sayap','Jendela','Hidung'];
    const bits=[
      '<path d="M39 112H61L66 131H34Z" fill="#7080af"/><path d="M36 124H64V131H36Z" fill="#324575"/>',
      '<path d="M32 46H68Q82 84 64 116H36Q18 84 32 46Z" fill="#fffcf6"/><path d="M35 107H65L64 116H36Z" fill="#f63943"/>',
      '<path d="M27 83Q7 94 9 128L33 110ZM73 83Q93 94 91 128L67 110Z" fill="#ff5142"/>',
      '<circle cx="50" cy="68" r="15" fill="#4b5695" stroke="#ffd041" stroke-width="4"/><circle cx="50" cy="68" r="10" fill="#47d9ff"/><path d="M45 68Q45 63 50 63" stroke="white" stroke-width="4" fill="none"/>',
      '<path d="M32 46Q36 24 50 10Q64 24 68 46Z" fill="#ff4839"/><path d="M42 40L47 27" stroke="#ffbba8" stroke-width="5" stroke-linecap="round"/>'
    ];
    let step=0;
    start('Rakit roket dari bawah','Pasang mesin dulu. Aku pegang badan roketnya!',()=>step<5?'Ketuk bagian '+parts[step]+'.':'Tekan Luncurkan.');
    board.innerHTML=svg(`<g fill="#d0deff">${seq(27,i=>`<circle cx="${(i*73)%180}" cy="${(i*31)%148}" r="${i%3===1?1.1:.5}"/>`)}</g><ellipse cx="90" cy="137" rx="50" ry="6" fill="#6379bb"/><g transform="translate(40 0)"><g class="shipFin"><path class="flameFin" d="M39 130Q36 147 50 163Q64 149 61 130" fill="#ffd125"/>${bits.map(b=>'<g class="partFin">'+b+'</g>').join('')}</g></g>`,'0 0 180 150');
    const order=mix([0,1,2,3,4]);
    const tell=()=>say('Selanjutnya · '+parts[step]);
    tool(order.map(i=>parts[i]),(j,b)=>{
      if(order[j]!==step)return say('Cari '+parts[step]+' dulu, ya.',false);
      b.disabled=true;$$('.partFin',board)[step++].classList.add('placed');
      if(step<5)return tell();
      say('Roket siap lepas landas!');
      tool(['Luncurkan'],(_,button)=>{
        button.disabled=true;board.classList.add('takeOff');if(calm())finish();else setTimeout(finish,1150);
      });
    });
    return;
  }
  if(id==='laut'){
    let count=0;
    const bottle=svg('<g transform="rotate(30 50 50)"><path d="M39 15H61V31Q74 36 74 46V85Q74 92 63 92H37Q26 92 26 85V46Q26 36 39 31Z" fill="#9df4fd" stroke="#fff" stroke-width="4"/><rect x="35" y="9" width="30" height="14" rx="5" fill="#fa6446"/><path d="M26 49H74V72H26Z" fill="#ff7049"/><path d="M36 42V80" stroke="#fff" opacity=".75" stroke-width="5"/></g>');
    const can=svg('<g transform="rotate(-20 50 50)"><rect x="24" y="15" width="52" height="72" rx="8" fill="#ffad19" stroke="white" stroke-width="3"/><path d="M24 26H76M24 77H76" stroke="#fe6643" stroke-width="8"/><ellipse cx="50" cy="14" rx="26" ry="7" fill="#d8e4ff"/><ellipse cx="56" cy="14" rx="10" ry="4" fill="#505772"/></g>');
    const items=mix(['Botol','Kaleng','Karang','Kaleng','Botol','Ikan','Karang','Ikan','Botol']);
    start('Bersihkan terumbu','Ambil lima sampah. Biarkan ikan dan karang di laut.',()=> 'Cari botol bertutup merah dan kaleng jingga.');
    cells(9,3,i=>btn([bottle,can,img('laut-kata'),img('teman-laut')][['Botol','Kaleng','Karang','Ikan'].indexOf(items[i])],`aria-label="${items[i]} ${i+1}"`),(i,b)=>{
      if(['Ikan','Karang'].includes(items[i]))return say('Itu penghuni laut. Biarkan di sana, ya.',false);
      b.disabled=true;b.className='cleanSea';b.setAttribute('aria-label','Bersih');
      if(++count===5)return finish();say(count+'/5 sampah sudah terangkat.');
    });
    return;
  }
  if(id==='rimba'){
    const route=mix([0,1,2,3,4,5,6,7,8]).slice(0,easy?4:7);
    let at=0;
    const light=()=>{
      const target=$$('button',board)[route[at]];
      target.classList.add('firefly');target.setAttribute('aria-label','Kunang-kunang menyala');
    };
    start('Bangunkan pohon tua','Ikuti kunang-kunang yang menyala. Setiap sentuhan menumbuhkan satu tunas.',()=> 'Ketuk lingkaran kuning yang bersinar.');
    cells(9,3,i=>btn('<i></i>','aria-label="Daun '+(i+1)+'"'),(i,b)=>{
      if(i!==route[at])return say('Coba lihat cahaya kuningnya.',false);
      b.disabled=true;b.innerHTML=img('teman-rimba');b.className='sproutFin';b.setAttribute('aria-label','Tunas tumbuh');
      if(++at===route.length)return finish();light();say(at+' tunas tumbuh. Terus ikuti cahayanya!');
    });light();return;
  }
  if(id==='es'){
    let lane=1,row=0;
    const ice=[1,2,1,0,1,2],path=Math.random()<.5?ice:ice.map(x=>2-x);
    start('Seberangi sungai es','Langkahkan Pinu ke es berikutnya. Hindari celah air.',()=> 'Ketuk bongkah putih pada baris tepat di atas Pinu.');
    function refresh(){
      const nodes=$$('button',board);
      nodes.forEach((b,i)=>{
        const r=5-Math.floor(i/3),c=i%3;
        b.className=path[r]===c?'iceStep':'iceWater';
        b.innerHTML=r===row&&c===lane?img('teman-es'):r===5&&c===path[r]?img('es-kata'):'';
        b.setAttribute('aria-label',r===row&&c===lane?'Pinu':(path[r]===c?'Es':'Air')+' baris '+(r+1)+' dari bawah');
      });
    }
    cells(18,3,()=>btn(''),(i)=>{
      const r=5-Math.floor(i/3),c=i%3;
      if(r!==row+1||path[r]!==c)return say('Pinu perlu pijakan es satu baris lebih tinggi.',false);
      const dx=(lane-c)*105;
      row=r;lane=c;refresh();
      if(row===5)return finish();
      if(!calm())$('img[src*="teman-es"]',board)?.animate([{transform:'translate('+dx+'%,45px)'},{transform:'translate('+dx*.4+'%,-19px)'},{transform:'translateY(-5px)'}],{duration:390,easing:'ease-out'});say('Aman! Tinggal '+(5-row)+' lompatan.');
    });refresh();return;
  }
  if(id==='nusantara'){
    const housesList=journey('nusantara').stops;
    const cards=mix([0,1,2,3,4,0,1,2,3,4]);
    let prev=-1,pairs=0,wait=false;
    start('Satukan undangan festival','Balik dua kartu rumah adat yang sama untuk membuka panggungnya.',()=>prev<0?'Ketuk satu kartu lalu ingat gambarnya.':'Temukan satu lagi '+housesList[cards[prev]].title+'.');
    cells(10,5,i=>btn(String(i+1),'aria-label="Kartu '+(i+1)+'"'),(i,b)=>{
      if(wait||i===prev)return;
      const p=housesList[cards[i]];b.innerHTML=img(p.art);b.setAttribute('aria-label',p.title);
      if(prev<0){prev=i;return say(p.title+' · '+p.house.region)}
      const j=prev,old=$$('button',board)[j];prev=-1;
      if(cards[j]===cards[i]){
        old.disabled=b.disabled=true;old.className=b.className='festive';
        if(++pairs===5)return finish();say(p.title+' siap! '+pairs+'/5 panggung.');
      }else{
        wait=true;say('Dua rumah berbeda. Ingat letaknya, ya.',false);
        setTimeout(()=>{[j,i].forEach(k=>{const e=$$('button',board)[k];e.textContent=k+1;e.setAttribute('aria-label','Kartu '+(k+1))});wait=false},1150);
      }
    });return;
  }
  if(id==='surya'){
    const rings=[2,5,6],names=['Luar','Tengah','Dalam'];
    start('Satukan tiga sinar','Putar tiga lingkaran sampai semua permata berada di atas.',()=> 'Setiap ketukan berputar satu langkah ke kanan. Arahkan ke segitiga emas.');
    board.innerHTML=svg(`<path d="M92 0H108L100 11Z" fill="#ffd040"/>${rings.map((v,i)=>`<g class="sunDial"><circle cx="100" cy="100" r="${80-i*21}" fill="none" stroke="${['#f9ae45','#fd7866','#ae91ff'][i]}" stroke-width="10"/><circle cx="100" cy="${20+i*21}" r="9" fill="white" stroke="#ffba10" stroke-width="3"/></g>`).join('')}<circle cx="100" cy="100" r="23" fill="#ffc639"/>`,'0 0 200 200');
    const turn=()=>$$('.sunDial',board).forEach((el,i)=>el.style.transform='rotate('+rings[i]*45+'deg)');
    turn();tool(names,(i,b)=>{
      rings[i]++;turn();if(rings[i]===8)b.disabled=true;
      if(rings.every(v=>v===8))return finish();say(names[i]+' · '+(8-rings[i])+' langkah lagi.');
    });return;
  }
  if(id==='prasejarah'){
    let at=0;
    const marks=mix([1,2,3,4,5,6,7,8,9]);
    const paw=svg('<g fill="#ffcf70"><ellipse cx="50" cy="63" rx="30" ry="24"/><ellipse cx="19" cy="35" rx="10" ry="15"/><ellipse cx="50" cy="20" rx="12" ry="16"/><ellipse cx="81" cy="35" rx="10" ry="15"/></g>');
    start('Susuri jejak Dino','Ketuk jejak kaki dari nomor 1 sampai 9 untuk menuju telaga.',()=> 'Cari jejak nomor '+(at+1)+'.');
    cells(9,3,i=>btn(paw+'<strong>'+marks[i]+'</strong>','aria-label="Jejak '+marks[i]+'"'),(i,b)=>{
      if(marks[i]!==at+1)return say('Jejak berikutnya nomor '+(at+1)+'.',false);
      const old=$('.dinoNow',board);
      if(old){old.className='';old.innerHTML=ico('check',24)}
      b.disabled=true;b.className='dinoNow';b.innerHTML=img('teman-prasejarah');
      if(++at===9)return finish();say('Ikuti jejak '+(at+1)+'!');
    });return;
  }
  if(id==='pertanian'){
    const produce=[
      svg('<path d="M51 41Q44 9 78 9Q79 34 51 41" fill="#78db53"/><path d="M50 43L41 12" stroke="#7d4519" stroke-width="6"/><path fill="#ff4c38" d="M50 35C5 9 2 93 41 93Q50 89 59 93C98 93 95 9 50 35"/><path d="M25 52Q27 43 35 44" fill="none" stroke="#ffe1be" stroke-width="6" stroke-linecap="round"/>'),
      svg('<path d="M50 39L29 11M50 39V7M50 39L74 12" stroke="#70d84e" stroke-width="12" stroke-linecap="round"/><path d="M23 41Q50 19 77 41L54 94Q50 99 46 94Z" fill="#ff9422"/><path d="M30 53H46M57 66H67" stroke="#c85615" stroke-width="5"/>'),
      svg('<ellipse cx="50" cy="46" rx="24" ry="42" fill="#ffdb49"/><path d="M42 14V80M58 14V80M29 33H71M27 48H73" stroke="#e7930b" stroke-width="3"/><path d="M50 93Q13 81 12 41Q45 51 50 80Q60 46 88 41Q87 81 50 93" fill="#66c845"/>')
    ];
    const order=mix([0,1,2,0,1,2]),names=['Apel','Wortel','Jagung'];let at=0;
    const show=()=>board.innerHTML='<span>'+produce[order[at]]+'</span>';
    start('Pilah hasil kebun','Ketuk keranjang yang cocok dengan hasil panen di atas.',()=> 'Masukkan ke keranjang '+names[order[at]]+'.');
    show();tool(names.map((text,i)=>produce[i]+text),i=>{
      if(i!==order[at])return say('Coba cocokkan bentuk dan warnanya.',false);
      if(++at===6)return finish();say(at+'/6 hasil kebun terkumpul.');show();
    });return;
  }
  if(id==='bajak'){
    const dirs=['↑','→','↓','←'],words=['Utara','Timur','Selatan','Barat'];
    const route=Math.random()<.5?[0,1,1,2,1,0,0,0]:[1,0,0,3,0,1,1,1];
    let pos=12,step=0;
    start('Ikuti peta Ara','Gerakkan Ara sesuai urutan panah. Mulai dari kiri bawah.',()=> 'Berikutnya ke '+words[route[step]]+'.');
    const show=()=>{
      board.innerHTML='<div class="pirateSteps">'+route.map((d,i)=>'<b class="'+(step===i?'nextDir':i<step?'sailed':'')+'">'+dirs[d]+'</b>').join('')+'</div><div class="finCells" style="--cols:4">'+seq(16,i=>'<div>'+(i===pos?img('teman-bajak'):i===3?img('bajak-angka'):'')+'</div>')+'</div>';
    };
    show();tool(dirs,(i)=>{
      if(i!==route[step])return say('Ikuti panah yang berwarna kuning.',false);
      pos+=[-4,1,4,-1][i];if(++step===route.length)return finish();show();say(step+' langkah dari 8.');
    });
    $$('button',actions).forEach((e,i)=>e.setAttribute('aria-label',words[i]));return;
  }
  if(id==='robotika'){
    const on=new Array(9).fill(true),solution=new Set(easy?[0,8]:[1,3,8]);
    const flip=i=>on.forEach((v,k)=>{if(Math.abs(i%3-k%3)+Math.abs(Math.floor(i/3)-Math.floor(k/3))<=1)on[k]=!v});
    solution.forEach(flip);
    start('Nyalakan sembilan lampu','Satu tombol membalik lampunya dan lampu tetangga di atas, bawah, kiri, dan kanan.',()=> 'Tekan nomor '+[...solution].map(v=>v+1).join(', ')+' masing-masing sekali.');
    const show=()=>$$('button',board).forEach((b,i)=>{b.setAttribute('aria-pressed',String(on[i]));b.innerHTML=ico(on[i]?'sun':'lightbulb',22)+' '+(i+1)});
    cells(9,3,()=>btn(''),i=>{
      flip(i);if(solution.has(i))solution.delete(i);else solution.add(i);show();
      if(on.every(Boolean))return finish();say(on.filter(Boolean).length+'/9 lampu menyala. Tekan Bantuan jika perlu.');
    });show();return;
  }
  if(id==='kerajaan'){
    const count=easy?3:5,pattern=Array.from({length:count},()=>Math.floor(Math.random()*3)),result=Array(count).fill(-1);
    const gemSvg=[
      '<svg class="gemSvg202" viewBox="0 0 36 36" aria-hidden="true"><polygon points="18,3 32,18 18,33 4,18" fill="#ff6b81" stroke="#b91c4b" stroke-width="2"/><polygon points="18,3 32,18 18,18" fill="#ffa3b1" opacity=".7"/></svg>',
      '<svg class="gemSvg202" viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="14" fill="#38d9f5" stroke="#0b7fa1" stroke-width="2"/><ellipse cx="13" cy="12" rx="4.5" ry="2.8" transform="rotate(-25 13 12)" fill="#e0fbff" opacity=".9"/></svg>',
      '<svg class="gemSvg202" viewBox="0 0 36 36" aria-hidden="true"><polygon points="18,4 32,30 4,30" fill="#ffcf40" stroke="#b7791f" stroke-width="2" stroke-linejoin="round"/><polygon points="18,4 25,18 11,18" fill="#fff0a6" opacity=".8"/></svg>',
    ],names=['Wajik','Bulat','Segitiga'];
    start('Cermin permata Lumi','Tiru sisi kiri ke sisi kanan seperti bayangan di cermin. Ketuk slot kanan untuk mengganti bentuk.',()=> 'Samakan bentuk di kanan dengan permata di sebelah kirinya, baris demi baris.');
    board.innerHTML=`<div class="mirrorFin">${pattern.map((v,i)=>`<span class="gem${v}">${gemSvg[v]}</span><i></i>${btn('+','aria-label="Pasang '+names[v]+' di baris '+(i+1)+'"')}`).join('')}</div>`;
    $$('button',board).forEach((b,i)=>b.onclick=()=>{
      result[i]=(result[i]+1)%3;b.innerHTML=gemSvg[result[i]];b.className='gem'+result[i];
      b.setAttribute('aria-label','Baris '+(i+1)+' · '+names[result[i]]+' · cari '+names[pattern[i]]);
      const ok=result[i]===pattern[i];b.disabled=ok;
      if(result.every((v,j)=>v===pattern[j]))return finish();say(ok?'Permata cocok!':'Ketuk lagi untuk mengganti bentuk.',ok);
    });return;
  }
  if(id==='transportasi'){
    const angles=[90,0,90,90,0,90];
    start('Perbaiki rel Tutu','Ketuk rel yang berdiri agar tersambung dari kiri ke kanan.',()=> 'Buat semua garis rel mendatar, lalu jalankan kereta.');
    const tile=svg('<path d="M17 10V90M50 10V90M83 10V90" stroke="#b46226" stroke-width="18"/><path d="M0 30H100M0 70H100" stroke="#e1f0ff" stroke-width="12"/>');
    board.innerHTML='<div class="trainFin">'+img('teman-transportasi')+seq(6,i=>btn(tile,'aria-label="Rel '+(i+1)+'"'))+'</div>';
    const show=()=>$$('button',board).forEach((b,i)=>{b.firstChild.style.transform='rotate('+angles[i]+'deg)';b.setAttribute('aria-pressed',String(angles[i]%180===0))});
    $$('button',board).forEach((b,i)=>b.onclick=()=>{angles[i]+=90;show();say(angles.filter(a=>a%180===0).length+'/6 rel mendatar.')});
    show();tool(['Jalankan kereta'],(_,b)=>{
      if(angles.some(a=>a%180))return say('Masih ada rel yang berdiri.',false);
      b.disabled=true;$$('button',board).forEach(x=>x.disabled=true);board.classList.add('goTrain');
      if(calm())finish();else setTimeout(finish,1450);
    });return;
  }
  if(id==='laboratorium'){
    const targets=mix([3,5,6]);targets.push(7);
    const names=['Gelap','Merah','Hijau','Kuning','Biru','Magenta','Sian','Putih'];
    const hue=v=>'rgb('+[1,2,4].map(mask=>v&mask?255:0).join(',')+')';
    const lamps=['Merah','Hijau','Biru'];
    let value=0,t=0;
    start('Penemuan cahaya','Nyalakan atau matikan lampu hingga hasil campuran sama dengan contoh.',()=> 'Nyalakan '+lamps.filter((_,i)=>targets[t]&(1<<i)).join(' dan ')+'.');
    const show=()=>{
      board.innerHTML=[targets[t],value].map((v,i)=>`<div><i style="background:${hue(v)};color:${hue(v)}"></i>${i?'Hasil':'Contoh'}<b>${names[v]}</b></div>`).join('');
      $$('button',actions).forEach((b,i)=>b.setAttribute('aria-pressed',String(!!(value&(1<<i)))));
    };
    tool(lamps,i=>{
      value^=1<<i;
      if(value===targets[t]){
        say(names[value]+' berhasil dibuat!');if(++t===targets.length)return finish();value=0;
      }else say('Hasilmu sekarang '+names[value]+'.');
      show();
    });show();
  }
}


function challenge200({board,actions,id,start,say,finish,tool,mix,easy}){
 const art=(stop,text,sub)=>{board.innerHTML=`<div class="goal200">${img(id+'-'+stop)}<div><strong>${text}</strong><small>${sub}</small></div></div>`};
 const choose=(labels,correct,next,wrong)=>{
   const order=mix(labels);tool(order,j=>order[j]===correct?next():say(wrong,false));
 };
 if(id==='dokter'){
   const care=['Kompres hangat','Perban bersih','Air minum & istirahat'];
   const patients=[['Rara','Siapkan kain hangat di nampan Dugi.'],['Ari','Bantu Dugi mengambil pembalut luka yang bersih.'],['Dian','Isi gelas dan siapkan tempat rehat.']];
   let step=0;
   start('Siapkan tiga nampan sesuai catatan Dugi.','Aku perawatnya. Bantu ambil perlengkapan, ya!',()=>step<3?patients[step][1]:'Ikuti denyutnya. Ketuk empat kali dengan jarak yang sama.');
   const render=()=>{
     if(step===3){
       let last=0,taps=0;
       art('kata','Ikuti detak Dugi','Ketuk empat kali seirama.');board.classList.add('beat200');
       tool(['Duk!'],()=>{
         const now=performance.now(),dist=now-last;
         if(last&&!calm()&&(dist<300||dist>1700)){taps=1;say('Mulai lagi dari satu. Pelan saja.',false)}
         else if(++taps===4)return finish();
         last=now;$('small',board).textContent=taps+' / 4 detak';beep();
       });return;
     }
     art(['kata','harmoni','angka'][step],(step+1)+'/3 · '+patients[step][0],patients[step][1]);
     choose(care,care[step],()=>{step++;say('Nampan siap!');render()},'Lihat kembali permintaan Dugi.');
   };render();return;
 }
 if(id==='arsitek'){
   const shapes=['Naik','Puncak kiri','Puncak kanan','Turun'],pieces=mix(shapes);
   let count=0,left=0,right=0;
   start('Buat lengkung dari kiri ke kanan.','Cocokkan bentuk jalan lalu seimbangkan panel!',()=>count<4?'Cari segmen “'+shapes[count]+'”.':'Pasang dua panel di setiap sisi.');
   const draw=()=>{
     board.innerHTML=`<div class="bridge200" style="--tilt:${(right-left)*4}deg">${shapes.map((shape,i)=>`<i class="${count>i?'built':''}" style="--slope:${[-24,-8,8,24][i]}deg;--rise:${i===1||i===2?-20:0}px">${i+1}</i>`).join('')}<b>${ico('panel200',20).repeat(left)}</b><b>${ico('panel200',20).repeat(right)}</b></div>`;
     if(count<4){
       tool(pieces,(i,b)=>{if(pieces[i]!==shapes[count])return say('Mulai dari sisi kiri dan sambungkan lengkungnya.',false);count++;say(count===4?'Sekarang pasang dua panel di setiap sisi.':'Sambung dengan bagian '+shapes[count].toLowerCase()+'.');draw()});
       $$('button',actions).forEach((b,i)=>b.disabled=shapes.indexOf(pieces[i])<count);
     }else tool(['Panel kiri · '+left,'Panel kanan · '+right],j=>{
       if((j?right:left)>=2)return say('Pindah ke sisi lainnya.',false);
       if(j)right++;else left++;draw();
       if(left===2&&right===2){actions.innerHTML='';board.insertAdjacentHTML('beforeend',img('transportasi-angka','train200'));setTimeout(finish,calm()?0:1250)}
       else say(left===right?'Seimbang. Tambah sepasang lagi!':'Tambahkan panel di sisi yang naik.');
     });
   };draw();return;
 }
 if(id==='koki'){
   const dishes=[['Bubur jagung','1/2','Takar jagung','Aduk bubur','Sajikan'],['Sup sayur','1/4','Takar wortel','Masukkan kaldu','Hias sup'],['Es buah','3/4','Takar pepaya','Campur buah','Tuang ke mangkuk']];
   let dish=0,stage=0;
   start('Lengkapi tiga pesanan Cici.','Lihat takaran dan ikuti urutan resepku!',()=>stage?dishes[dish][stage+1]:'Pilih '+dishes[dish][1]+' gelas.');
   const draw=()=>{
     const [title,amount,...steps]=dishes[dish];
     art(['angka','sains','harmoni'][dish],(dish+1)+'/3 · '+title,'Takaran '+amount+' gelas · '+steps.join(' → '));
     choose(!stage?['1/2','1/4','3/4']:steps,!stage?amount:steps[stage-1],()=>{
       if(++stage===4){stage=0;if(++dish===3)return finish();say('Satu pesanan siap!')}else say('Bagus, lanjutkan langkah '+stage+'.');
       draw();
     },stage?'Ikuti urutan dari kiri ke kanan.':'Bandingkan pembilang dan penyebutnya.');
   };draw();return;
 }
 const suspects=['A · 08.00, besi, AB','B · 09.00, kayu, AB','C · 09.00, besi, AA','D · 09.00, besi, AB'];
 const proof=['Jam menunjukkan pukul 09.00. Singkirkan yang waktunya berbeda.','Magnet menarik kunci. Singkirkan kunci kayu.','Polanya AB, AB, AB. Singkirkan kode yang berbeda.'];
 let step=0;
 start('Eliminasi tiga kunci yang tidak cocok.','Lihat satu bukti setiap giliran!',()=>proof[step]||'Gunakan kunci yang tersisa.');
 const draw=()=>{
   if(step===3){art('harmoni','Kunci D cocok','Pukul 09.00 · besi · AB');tool(['Buka brankas'],finish);return}
   art(['sains','explorer','kata'][step],'Bukti '+(step+1)+' / 3',proof[step]);
   tool(suspects,j=>{if(j!==step)return say('Kunci ini masih sesuai bukti. Simpan dulu.',false);step++;say('Satu kunci tersisih!');draw()});
   $$('button',actions).forEach((b,i)=>b.disabled=i<step);
 };draw();
}
