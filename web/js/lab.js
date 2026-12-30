// Percobaan juga dipakai pada tab "Coba lab" di materi pelajaran.
import { $, $$, beep, assetPath } from './ui.js';

function experiment(box, name, title, markup) {
  box.innerHTML = `<div class="experiment exp-${name}"><h3>${title}</h3>${markup}</div>`;
  return box.firstElementChild;
}
function labButton(attr, label) {
  return `<button type="button" ${attr}>${label}</button>`;
}
function labSlider(cls,label,min,max,value,step=1) {
  return `<label class="labSlider"><span>${label} <b class="${cls}Value">${value}</b></span>
    <input type="range" class="${cls}" min="${min}" max="${max}" step="${step}" value="${value}"></label>`;
}
function rangeOutput(el, text = el.value) {
  $('b',el.parentElement).textContent = text;
}
// Koordinat dibaca ulang saat menyeret agar tetap sesuai setelah rotasi.
function labDrag(el, fn, done) {
  let pointer = null;
  const finish = (e, runDone) => {
    if (e.pointerId !== pointer) return;
    if (runDone) fn(e, false);
    el.classList.remove('isDragging');
    try {
      if (el.hasPointerCapture?.(pointer)) el.releasePointerCapture(pointer);
    } catch {}
    pointer = null;
    done?.(runDone);
  };
  el.addEventListener('pointerdown', (e) => {
    if (pointer !== null || !e.isPrimary) return;
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    if (document.activeElement && document.activeElement !== el && typeof document.activeElement.blur === 'function') {
      document.activeElement.blur();
    }
    e.preventDefault();
    pointer = e.pointerId;
    el.classList.add('isDragging');
    try {
      el.setPointerCapture?.(pointer);
    } catch {}
    fn(e, true);
  });
  el.addEventListener('pointermove', (e) => {
    if (e.pointerId !== pointer) return;
    e.preventDefault();
    fn(e, false);
  });
  el.addEventListener('pointerup', (e) => finish(e, true));
  for (const key of ['lostpointercapture', 'pointercancel']) {
    el.addEventListener(key, (e) => finish(e, false));
  }
}

export function mountBlokLab(container, target = 235) {
  if (!container) return;
  const tasks = target>=1000 ? [target,1204,3030,5310,4017] : target<100 ? [target,42,17,60,89] : [target,304,126,470,519];
  const tokens=[['rt',100000,'Ratus ribu'],['pt',10000,'Puluh ribu'],['t',1000,'Ribuan'],['r',100,'Ratusan'],['p',10,'Puluhan'],['s',1,'Satuan']].filter(([,v])=>v<=target);
  let i=0, edits=[];
  const format=value=>value.toLocaleString('id-ID');
  const root=experiment(container,'blok','Balok nilai tempat',`
    <div class="blockGoal"><span>Susun angka <b></b></span><strong aria-live="polite"></strong></div>
    <div class="blockColumns count-${tokens.length}" style="--cols:${tokens.length}">${tokens.map(([id,n,title])=>`
      <div class="blockColumn"><b>${title}</b><div data-pile="${id}"></div>
        ${labButton('data-add="'+id+'" aria-label="Tambah '+n+'"','+'+format(n))}
      </div>`).join('')}</div>
    <small class="labResult" role="status"></small>
    <div class="labTools">${labButton('data-undo','Batalkan')}${labButton('data-reset','Ulangi')}${labButton('data-target','Soal lain')}</div>`);
  const draw=()=>{
    const goals=tasks[i];
    const counts=tokens.map(([id])=>edits.filter(k=>k===id).length);
    const total=counts.reduce((n,count,k)=>n+count*tokens[k][1],0);
    $('.blockGoal b',root).textContent=format(goals);
    $('strong',root).textContent=format(total);
    tokens.forEach(([id,value,title],k)=>{
      const pile=$('[data-pile='+id+']',root);
      pile.innerHTML=`<b>${counts[k]}</b><div>${'<i></i>'.repeat(counts[k])}</div>`;
      pile.setAttribute('aria-label',counts[k]+' '+title);
      $('[data-add='+id+']',root).disabled=counts[k]===9;
    });
    $('[data-undo]',root).disabled=!edits.length;
    const delta=goals-total;
    const result=$('.labResult',root);
    root.classList.toggle('solvedLab',!delta);
    result.textContent=!delta ? 'Pas! '+tokens.map(([,v],k)=>format(v*counts[k])).join(' + ')+' = '+format(total)+'.' :
      delta>0 ? 'Kurang '+format(delta)+'. Ketuk balok sesuai nilai tempatnya.' :
      'Kelebihan '+format(Math.abs(delta))+'. Batalkan satu langkah.';
  };
  root.onclick=e=>{
    const b=e.target.closest('button');
    if(!b || b.disabled)return;
    if(b.hasAttribute('data-target')) {i=(i+1)%tasks.length;edits=[];}
    else if(b.hasAttribute('data-reset')) edits=[];
    else if(b.hasAttribute('data-undo')) edits.pop();
    else if(b.dataset.add) edits.push(b.dataset.add);
    draw();
    if(root.classList.contains('solvedLab')) beep();
    if(b.disabled) $('[data-reset]',root).focus({preventScroll:true});
  };
  draw();
}

export function mountGerhanaLab(container) {
  if (!container) return;
  const stars = Array.from({length:20},(_,i)=>`<circle cx="${(23+i*67)%355}" cy="${(17+i*71)%144}" r="${i%3===1?1.5:0.8}" fill="#fff" opacity=".58"/>`).join('');
  const root=experiment(container,'gerhana','Gerhana Matahari',`
    <div class="eclipseStage"><svg viewBox="0 0 360 150" role="img" aria-label="Gerakkan Bulan di depan Matahari">
      ${stars}
      <g class="sunGlow">${Array.from({length:24},(_,i)=>`<path d="M180 15L180 25" transform="rotate(${i*15} 180 75)" stroke="#ffd677" stroke-width="3" stroke-linecap="round"/>`).join('')}</g>
      <circle cx="180" cy="75" r="49" fill="#ffb62a" opacity=".18"/><circle cx="180" cy="75" r="42" fill="#ffce53"/>
      <circle cx="173" cy="69" r="33" fill="#ffdc63"/>
      <circle class="moonC" cx="120" cy="75" r="44" fill="#171639" stroke="#c2d0fa" stroke-width="1.3"/>
      </svg></div>
    ${labSlider('moonR','Posisi Bulan',70,290,120,2)}
    <div class="labTools">${labButton('data-sky="70"','Awal')}${labButton('data-sky="146"','Sebagian')}${labButton('data-sky="180"','Total')}${labButton('data-sky="290"','Akhir')}</div>
    <p class="moonTxt labResult" role="status"></p>`);
  const r=$('.moonR',root),scene=$('svg',root);
  const draw=()=>{
    const x=Number(r.value), d=Math.abs(x-180), total=d<=2;
    $('.moonC',root).setAttribute('cx',x);
    scene.classList.toggle('isTotal',total);
    const state=total?'Total':d<86?'Sebagian':'Tidak terjadi gerhana';
    const pos=x<180?'Kiri':x>180?'Kanan':'Tengah';
    rangeOutput(r,pos);
    r.setAttribute('aria-valuetext',pos+', '+state);
    $('.moonTxt',root).textContent=total?'Gerhana Total. Bulan menutupi seluruh piringan Matahari.':
      d<86?'Gerhana Sebagian. Hanya sebagian piringan Matahari yang tertutup.':
      'Tidak terjadi gerhana. Matahari tampak utuh.';
  };
  r.oninput=draw;
  $$('[data-sky]',root).forEach(b=>b.onclick=()=>{r.value=b.dataset.sky;draw()});
  labDrag(scene,e=>{const box=scene.getBoundingClientRect();r.value=(e.clientX-box.left)*360/box.width;draw()});
  draw();
}

export function mountPecahanLab(container) {
  if (!container) return;
  const root=experiment(container,'pecahan','Pecahan visual',`
    <div class="fracBar" role="group" aria-label="Ketuk tiap bagian untuk memberi atau menghapus warna"></div>
    <p class="fracTxt"></p>
    ${labSlider('numR','Pembilang',0,4,3)}
    ${labSlider('denR','Penyebut',2,8,4)}
    <p class="labResult fracHint" role="status"></p>
    <div class="labTools">${labButton('data-empty','Kosongkan')}${labButton('data-frac-task','Tantangan lain')}</div>`);
  const nr=$('.numR',root),dr=$('.denR',root),bar=$('.fracBar',root);
  const tasks=[[1,2],[2,3],[3,4],[1,4],[1,1]];
  let task=0;
  function draw(rebuild=true){
    const d=Number(dr.value);
    nr.max=d;
    const n=Number(nr.value);
    rangeOutput(nr);rangeOutput(dr);
    if(rebuild) bar.innerHTML=Array.from({length:d},(_,i)=>labButton(`aria-pressed="${i<n}" aria-label="Bagian ${i+1} dari ${d}"`,`<span>${i+1}</span>`)).join('');
    const p=n*100/d, frac=(n/d).toLocaleString('id-ID',{maximumFractionDigits:3});
    const percent=p.toLocaleString('id-ID',{maximumFractionDigits:1});
    $('.fracTxt',root).textContent=`${n}/${d} ${1000*n%d?'≈':'='} ${frac} = ${percent}%`;
    const [a,b]=tasks[task],pass=n*b===a*d;
    root.classList.toggle('solvedLab',pass);
    $('.fracHint',root).textContent=pass?`Benar! ${n}/${d} senilai dengan ${a}/${b}.`:
      `Warnai ${a}/${b} batang. Ketuk bagian untuk mengubah warna atau atur penyebutnya.`;
  }
  bar.onclick=e=>{
    const b=e.target.closest('button');
    if(!b)return;
    b.setAttribute('aria-pressed',String(b.getAttribute('aria-pressed')!=='true'));
    nr.value=$$('button[aria-pressed=true]',bar).length;
    draw(false);
    if(root.classList.contains('solvedLab')) beep();
  };
  nr.oninput=dr.oninput=()=>draw();
  $('[data-empty]',root).onclick=()=>{nr.value=0;draw()};
  $('[data-frac-task]',root).onclick=()=>{task=(task+1)%tasks.length;dr.value=tasks[task][1]===1?4:tasks[task][1]*2;nr.value=0;draw()};
  draw();
}

const timeWords=['twelve','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve'];
function englishTime(h,m) {
  const now=timeWords[h], next=timeWords[h%12+1];
  if(m===0)return now+' o’clock';
  if(m===30)return 'half past '+now;
  const amount=Math.min(m,60-m);
  const words={5:'five',10:'ten',15:'a quarter',20:'twenty',25:'twenty-five'};
  return words[amount]+(m<30?' past '+now:' to '+next);
}
export function mountJamLab(container) {
  if(!container)return;
  const numbers=Array.from({length:12},(_,i)=>{
    const t=(i+1)*Math.PI/6;
    return `<text x="${100+67*Math.sin(t)}" y="${105-67*Math.cos(t)}" text-anchor="middle" font-size="14" font-weight="800" fill="#221b50">${i+1}</text>`;
  }).join('');
  const ticks=Array.from({length:60},(_,i)=>`<path d="M100 16v${i%5?3:6}" transform="rotate(${6*i} 100 100)" stroke="${i%5?'#b3b5d6':'#5945af'}" stroke-width="${i%5?1:2.4}" stroke-linecap="round"/>`).join('');
  const root=experiment(container,'jam','Jam dan waktu',`
    <div class="timeStack">
      <svg class="clockFace" viewBox="0 0 200 200" role="img" aria-label="Jam analog">
        <circle cx="100" cy="100" r="94" fill="#e0dafb" stroke="#5343a9" stroke-width="6"/>
        <circle cx="100" cy="100" r="88" fill="#fffef8"/>${ticks}${numbers}
        <g stroke-linecap="round">
          <line class="hrH" x1="100" y1="100" x2="100" y2="58" stroke="#d63e4c" stroke-width="8"/>
          <line class="minH" x1="100" y1="100" x2="100" y2="40" stroke="#135eaf" stroke-width="5"/>
        </g>
        <circle cx="100" cy="100" r="6" fill="#271f57"/><circle cx="100" cy="100" r="2.5" fill="#ffda56"/>
      </svg>
      <div class="timeRead" role="status" aria-atomic="true">
        <strong class="jamDig"></strong><span class="jamId"></span><span class="jamEn" lang="en"></span>
      </div>
    </div>
    <p class="labGuide">Putar jarum merah untuk jam dan biru untuk menit. Kamu juga bisa memakai penggeser.</p>
    ${labSlider('jamHR','Jam',1,12,8)}${labSlider('jamMR','Menit',0,55,30,5)}
    <div class="labTools timeQuick">${[0,15,30,45].map(m=>labButton('data-min="'+m+'"',':'+String(m).padStart(2,'0'))).join('')}</div>
    <div class="labTask"><p class="labResult" role="status"></p>${labButton('data-time-task','Soal lain')}</div>`);
  const h=$('.jamHR',root),m=$('.jamMR',root), clock=$('svg',root);
  const tasks=['09:15','11:45','12:00','03:25','06:30','01:55'];
  let goal=0,hand,previous=-1;
  const pad=n=>String(n).padStart(2,'0');
  function draw(){
    const hour=Number(h.value),min=Number(m.value),stamp=pad(hour)+':'+pad(min);
    const point=(sel,angle,length)=>{
      const line=$(sel,root),radians=angle*Math.PI/180;
      line.setAttribute('x2',100+length*Math.sin(radians));
      line.setAttribute('y2',100-length*Math.cos(radians));
    };
    point('.hrH',hour*30+min/2,42);
    point('.minH',min*6,58);
    rangeOutput(h);rangeOutput(m,pad(min));
    $('.jamDig',root).textContent=stamp;
    $('.jamId',root).textContent=min===0?'Pukul '+hour+' tepat':'Pukul '+hour+' lebih '+min+' menit';
    $('.jamEn',root).textContent=englishTime(hour,min);
    clock.setAttribute('aria-label','Jam analog, pukul '+stamp);
    $$('[data-min]',root).forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.min)===min)));
    const pass=stamp===tasks[goal];
    if(pass&&!root.classList.contains('solvedLab'))beep();
    root.classList.toggle('solvedLab',pass);
    $('.labResult',root).textContent=pass?'Tepat! Sekarang pukul '+stamp+'.':'Atur jam ke pukul '+tasks[goal]+'.';
  }
  h.oninput=m.oninput=draw;
  $$('[data-min]',root).forEach(b=>b.onclick=()=>{m.value=b.dataset.min;draw()});
  $('[data-time-task]',root).onclick=()=>{goal=(goal+1)%tasks.length;draw()};
  labDrag(clock,(e,start)=>{
    const box=clock.getBoundingClientRect();
    if(!box.width||!box.height)return;
    const dx=(e.clientX-box.left)*200/box.width-100,dy=(e.clientY-box.top)*200/box.height-100;
    const distance=Math.hypot(dx,dy);
    const angle=(Math.atan2(dx,-dy)*180/Math.PI+360)%360;
    const slot=Math.round(angle/30)%12;
    if(start){
      const near=(a)=>Math.abs((a-angle+540)%360-180);
      const hourDistance=near(Number(h.value)*30+Number(m.value)/2);
      const minuteDistance=near(Number(m.value)*6);
      const clearlyHour=hourDistance<30 && minuteDistance>30 && distance<=64;
      const innerHour=distance<50 && hourDistance<32 && hourDistance<=minuteDistance;
      hand=clearlyHour || innerHour ? h : m;
      clock.classList.toggle('draggingHour', hand===h);
      clock.classList.toggle('draggingMin', hand===m);
      previous=slot;
    }
    if(distance<12)return;
    if(hand===h){
      const nextHour=slot||12;
      if(Number(h.value)!==nextHour) h.value=nextHour;
    } else {
      // Melewati angka 12 (maju maupun mundur) sambil menyeret menit ikut memindahkan jam secara mulus.
      if(previous>=9 && slot<=2) h.value=Number(h.value)%12+1;
      else if(previous<=2 && slot>=9) h.value=(Number(h.value)+10)%12+1;
      m.value=slot*5;
    }
    previous=slot;
    draw();
  },()=>{
    clock.classList.remove('draggingHour','draggingMin');
  });
  draw();
}

export function mountListrikLab(container) {
  if(!container)return;
  const root=experiment(container,'listrik','Rangkaian listrik',`
    <div class="labTools">${labButton('data-cmode="seri"','Seri')}${labButton('data-cmode="paralel"','Paralel')}</div>
    <svg class="wireBoard" viewBox="0 0 320 182" role="img" aria-label="Diagram dua lampu dan satu sakelar"></svg>
    <div class="labTools">${labButton('data-sw','Buka sakelar')}${labButton('data-circuit-reset','Atur ulang')}</div>
    <div class="labTools">${labButton('data-l1','Lepas L1')}${labButton('data-l2','Lepas L2')}</div>
    <p class="elecTxt labResult" role="status"></p>
    <p class="labGuide">Coba lepas L1 pada kedua rangkaian. Kapan L2 masih menyala?</p>`);
  let series=true, closed=true, a=true,b=true;
  const draw=()=>{
    const on1=closed&&a&&(!series||b),on2=closed&&b&&(!series||a);
    const wire=(path,active)=>`<path d="${path}" fill="none" stroke="${active?'#ffcb4a':'#99a4cc'}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>
      ${active?`<path class="flowLine" d="${path}" fill="none" stroke="#fff7c1" stroke-width="3.5" stroke-dasharray="4 18" stroke-linecap="round"/>`:''}`;
    const lamp=(x,y,id,installed,lit)=>`<g transform="translate(${x} ${y})">
      ${lit?'<circle r="29" fill="#ffda5535"/>':''}
      <circle r="18" fill="${lit?'#fff3a2':'#242151'}" stroke="${installed?(lit?'#ffbc20':'#b0bfdb'):'#ff98a8'}" stroke-width="3" ${installed?'':'stroke-dasharray="4 4"'}/>
      ${installed?`<path d="M-10 -10L10 10 M10 -10L-10 10" stroke="${lit?'#a66604':'#8994c7'}" stroke-width="3"/>`:''}
      <text text-anchor="middle" y="37" font-weight="800" font-size="13" fill="white">L${id}</text></g>`;
    const any=on1||on2, svg=$('svg',root);
    svg.innerHTML=wire('M32 64V34H86 M242 34H288V156H192 M128 156H32V90',any)+
      (series ? wire('M86 34H242',on1)+lamp(122,34,1,a,on1)+lamp(210,34,2,b,on2) :
        wire('M86 34H242',on1)+wire('M86 34V101H242V34',on2)+lamp(164,34,1,a,on1)+lamp(164,101,2,b,on2))+
      `<path d="M16 64H48 M23 90H41" stroke="#ebf4ff" stroke-width="5"/>
      <text x="47" y="58" font-size="16" fill="white">+</text><text x="47" y="98" font-size="16" fill="white">−</text>
      <text x="32" y="81" fill="#c6ecff" text-anchor="middle" font-size="12">3 V</text>
      ${wire(closed?'M128 156H192':'M128 156L182 137',any)}
      <circle cx="128" cy="156" r="5" fill="#fff"/><circle cx="192" cy="156" r="5" fill="#fff"/>`;
    const result=!closed?'Sakelar terbuka. Kedua lampu padam.':
      !a&&!b?'Kedua lampu dilepas. Pasang satu lampu untuk mencoba lagi.':
      series?(any?'Seri mempunyai satu jalur. Kedua lampu menyala.':'Satu lampu dilepas. Jalur seri terputus, sehingga lampu lain padam.'):
      a&&b?'Paralel mempunyai dua jalur. Setiap lampu menyala di cabangnya.':
      'L'+(on1?1:2)+' tetap menyala karena cabangnya masih tersambung.';
    svg.setAttribute('aria-label',result);
    svg.dataset.lights=String(+on1)+String(+on2);
    $('.elecTxt',root).textContent=result;
    $$('[data-cmode]',root).forEach(btn=>btn.setAttribute('aria-pressed',String((btn.dataset.cmode==='seri')===series)));
    $('[data-sw]',root).textContent=closed?'Buka sakelar':'Tutup sakelar';
    $('[data-l1]',root).textContent=(a?'Lepas':'Pasang')+' L1';
    $('[data-l2]',root).textContent=(b?'Lepas':'Pasang')+' L2';
  };
  root.onclick=e=>{
    const btn=e.target.closest('button');
    if(!btn)return;
    if(btn.dataset.cmode) series=btn.dataset.cmode==='seri';
    else if(btn.hasAttribute('data-sw'))closed=!closed;
    else if(btn.hasAttribute('data-l1'))a=!a;
    else if(btn.hasAttribute('data-l2'))b=!b;
    else series=closed=a=b=true;
    draw();beep();
  };
  draw();
}

// Contoh spesifik untuk magnet batang biasa. Sifat campuran logam dapat berbeda.
const MAG_ITEMS = [
  ['paku','Paku besi',true,'Besi pada paku mudah ditarik magnet.'],
  ['klip','Klip baja',true,'Klip ini terbuat dari baja karbon yang mengandung besi.'],
  ['kayu','Penggaris kayu',false,'Kayu tidak menempel pada magnet.'],
  ['plastik','Tutup plastik',false,'Tutup ini terbuat dari plastik tanpa sisipan logam.'],
  ['mur','Mur baja',true,'Mur baja karbon ini tertarik ke kedua ujung magnet.'],
  ['tembaga','Gulungan kawat',false,'Gulungan kawat tembaga adalah logam, tetapi tidak menempel pada magnet biasa.'],
  ['sekrup','Sekrup baja',true,'Sekrup baja karbon ini mengandung besi yang tertarik magnet.'],
  ['karet','Penghapus karet',false,'Karet penghapus ini tidak ditarik magnet.'],
  ['kaca','Kelereng kaca',false,'Kelereng ini terbuat dari kaca tanpa inti besi.']
];
export function mountMagnetLab(container,items=MAG_ITEMS) {
  if(!container)return;
  const magnet=reverse=>`<span class="barMagnet">${(reverse?['S','U']:['U','S']).map(p=>`<i data-pole="${p}">${p}</i>`).join('')}</span>`;
  const photo=id=>assetPath('uji-'+id+'.webp');
  const root=experiment(container,'magnet','Benda dan magnet',`
    <div class="labTools">${labButton('data-mag-mode="items" aria-pressed="true"','Uji benda')}${labButton('data-mag-mode="poles" aria-pressed="false"','Dua magnet')}</div>
    <div class="itemLab">
      <div class="magBench">
        <span class="magLabel"></span>
        <div class="movingMagnet">${magnet(false)}</div>
        <img class="pieceMagnet" alt="">
      </div>
      <div class="labTools predictMagnet">
        ${labButton('data-guess="1"','Menempel') }${labButton('data-guess="0"','Tidak menempel')}
      </div>
      <p class="magItemTxt labResult" role="status"></p>
      <div class="labTools">${labButton('data-try-magnet','Dekatkan magnet')}${labButton('data-mag-next','Berikutnya')}</div>
      <div class="counterMagnet"><b>Pilih benda</b><span aria-live="polite"></span></div>
      <div class="objectRack">${items.map(([id,name])=>labButton('data-magitem="'+id+'"',`<img src="${photo(id)}" alt="">${name}`)).join('')}</div>
      <details class="recordsMagnet"><summary>Catatan percobaan</summary><div></div>${labButton('data-mag-reset','Ulangi semua')}</details>
      <p class="labGuide">Jenis baja bisa berbeda. Dalam percobaan ini klip, mur, dan sekrup terbuat dari baja karbon.</p>
    </div>
    <div class="poleLab" hidden>
      <div class="poleStage"><div></div><span></span><div></div></div>
      <div class="labTools">${labButton('data-flip="L"','Balik kiri')}${labButton('data-flip="R"','Balik kanan')}</div>
      <p class="magTxt labResult" role="status"></p>
      <p class="labGuide">U berarti utara, S berarti selatan. Bandingkan kedua ujung yang berhadapan.</p>
    </div>`);
  let index=0, guess=null, tested=false, left=false,right=true,offset=0;
  const records=new Map(), bench=$('.magBench',root), tool=$('.movingMagnet',root), piece=$('.pieceMagnet',root);
  const result=$('.magItemTxt',root), test=$('[data-try-magnet]',root);
  function updateBook(){
    $('.counterMagnet span',root).textContent=records.size+' / '+items.length+' diuji';
    $('.recordsMagnet div',root).innerHTML=Array.from(records.values(),([name,pulls,correct])=>
      `<p><b>${name}</b> · ${pulls?'Menempel':'Tidak menempel'}${correct===null?'':correct?' · Tebakan tepat':' · Coba lagi'}</p>`).join('')||'<p>Belum ada benda yang diuji.</p>';
    $$('[data-magitem]',root).forEach((b,i)=>{
      b.setAttribute('aria-pressed',String(i===index));
      b.classList.toggle('recorded',records.has(b.dataset.magitem));
    });
  }
  const place=v=>{tool.style.left=(5+v*34)+'%'};
  function select(i){
    index=i;
    const [id,name]=items[i];
    guess=null;tested=false;
    bench.removeAttribute('data-pull');
    place(0);
    piece.src=photo(id);piece.alt=name;
    $('.magLabel',root).textContent=name;
    result.textContent='Tebak dulu, lalu geser magnet ke kanan atau ketuk “Dekatkan magnet”.';
    test.textContent='Dekatkan magnet';
    $$('[data-guess]',root).forEach(b=>{b.setAttribute('aria-pressed','false');b.disabled=false});
    updateBook();
  }
  function run(){
    if(tested)return;
    tested=true;
    const [id,name,pulls,note]=items[index], rightGuess=guess===null?null:guess===pulls;
    place(1);
    bench.dataset.pull=String(pulls);
    test.textContent='Coba lagi';
    $$('[data-guess]',root).forEach(b=>b.disabled=true);
    result.textContent=(rightGuess===true?'Tepat! ':rightGuess===false?'Amati lagi. ':'')+
      (pulls?'Menempel. ':'Tidak menempel. ')+note;
    records.set(id,[name,pulls,rightGuess]);updateBook();
    if(rightGuess===true)beep();
  }
  $$('[data-guess]',root).forEach(b=>b.onclick=()=>{
    guess=b.dataset.guess==='1';
    $$('[data-guess]',root).forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
    result.textContent='Sekarang dekatkan magnet untuk memeriksa tebakanmu.';
  });
  function reveal(i){
    select(i);
    const barVar=parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--barHeight'))||0;
    const header=Math.max(barVar, document.getElementById('header')?.offsetHeight || 0);
    const single=root.closest('.labSingle');
    const heading=single?.querySelector('h1');
    if(single && window.scrollY>0 && heading && heading.getBoundingClientRect().top<header+16){
      const dockH=document.getElementById('dock')?.offsetHeight || 0;
      const benchBottomAtTop=window.scrollY+bench.getBoundingClientRect().bottom;
      if(benchBottomAtTop<=window.innerHeight-dockH+40){
        window.scrollTo({top:0,behavior:'instant'});
        return;
      }
    }
    if(bench.getBoundingClientRect().top<header+12) bench.scrollIntoView({block:'start',behavior:'instant'});
  }
  $$('[data-magitem]',root).forEach((b,i)=>b.onclick=()=>reveal(i));
  $('[data-mag-next]',root).onclick=()=>reveal((index+1)%items.length);
  $('[data-mag-reset]',root).onclick=()=>{records.clear();reveal(0)};
  test.onclick=()=>tested?select(index):run();
  let initial=0;
  labDrag(tool,(e,start)=>{
    if(tested)return;
    if(start)initial=e.clientX;
    const travel=Math.max(40, bench.clientWidth*.34);
    offset=Math.min(1,Math.max(0,(e.clientX-initial)/travel));
    place(offset);
    if(offset>=.84)run();
  },()=>{if(!tested)place(0)});
  function flip(){
    const stage=$('.poleStage',root),l=left?'U':'S',r=right?'S':'U',pull=l!==r;
    stage.dataset.attract=String(pull);
    stage.children[0].innerHTML=magnet(left);
    stage.children[1].textContent=pull?'→←':'←→';
    stage.children[2].innerHTML=magnet(right);
    $('.magTxt',root).textContent=l+' bertemu '+r+'. '+(pull?'Kutub berbeda saling menarik.':'Kutub yang sama saling menolak.');
  }
  $$('[data-flip]',root).forEach(b=>b.onclick=()=>{
    if(b.dataset.flip==='L')left=!left;else right=!right;
    flip();beep();
  });
  $$('[data-mag-mode]',root).forEach(b=>b.onclick=()=>{
    const itemMode=b.dataset.magMode==='items';
    $('.itemLab',root).hidden=!itemMode;
    $('.poleLab',root).hidden=itemMode;
    $$('[data-mag-mode]',root).forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
  });
  select(0);flip();
}
