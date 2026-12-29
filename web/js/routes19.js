// Bank per tujuan dan kelas. Selama kurasi, gunakan hanya latihan bawaan yang sudah tersedia.
function trail19(world, i, grade) {
  const p = world.stops[i], id = world.id;
  return { grade, key: 'G-v19-'+id+'-'+p.id+'-'+grade, href: 'tujuan/'+id+'/'+i+'/'+grade,
    title: world.name+' · '+p.title+' · '+label(grade) };
}
function questions19(world,i,n) {
  const stop=world.stops[i], key=trail19(world,i,n).key;
  if (Object.hasOwn(bank19,key)) return bank19[key];
  const original=missions(world.culture ? stop : planets[i],n);
  const rows=original.flatMap(m=>m.items||[]);
  const unique=(items)=>items.filter((q,j)=>items.findIndex(r=>r.tanya===q.tanya)===j);
  const pool=unique(rows);
  const theme=looks.findIndex(l=>l.id===world.id);
  // Preserve grade-appropriate exercises. Never fill with a higher grade's questions.
  if(pool.length<5) for(const m of original) if(m.pairs) pool.push(...sourceBank(m.href));
  const items=unique(pool);
  let seed=(theme+1)*101+n*1777+i*2341;
  for(let j=items.length-1;j>0;j--){
    seed=(seed*16807)%2147483647;
    const k=seed%(j+1);
    [items[j],items[k]]=[items[k],items[j]];
  }
  const anchor = world.isExpedition && n===3 ? CODEX_35_MISSIONS.find(q=>q.id===stop.latihan) : null;
  const five=unique(anchor?[anchor,...items]:items).slice(0,5);
  // Assign a different permutation to each costume/grade, even for small legacy pools.
  const sorted=five.sort((a,b)=>a.tanya<b.tanya?-1:1), out=[];
  let order=theme*9+(n===0?0:n-1);
  while(sorted.length){
    out.push(sorted.splice(order%sorted.length,1)[0]);
    order=Math.floor(order/(sorted.length+1));
  }
  return out;
}
function journeyLesson19(id,idx,grade){
  const i=Number(idx),n=Number(grade);
  if(!looks.some(l=>l.id===id)||!Number.isInteger(i)||i<0||i>4||!Number.isInteger(n)||n<0||n>9) return unknown();
  if(!Object.hasOwn(wallet().bought,id))return closet(id);
  const w=journey(id), p=w.stops[i], meta=trail19(w,i,n);
  if(n!==selectedGrade()) return page('Latihan '+label(n),'Pilih kelas ini di Profil untuk mengulang latihan.',link('profil','Buka profil'));
  const items=questions19(w,i,n);
  if(items.length!==5) return unknown();
  app.innerHTML=`<section class="galaxyStage expFlight" data-look="${w.id}"><div class="wrap page narrow flight">
    <div class="row">${back('','Peta')}<span>${label(n)}</span></div>
    <div class="missionHead">${img(p.art)}<div><h1>${esc(p.title)}</h1><p>${esc(p.discipline || p.subject)} · 5 soal</p></div></div>
    <article id="missionPanel" class="workspace sheet"></article>
    <div class="actions">${w.isExpedition ? '<button class="btn soft" id="seeBag">Tas Temuan</button>' : link(p.route,w.culture?'Kartu budaya & latihan tambahan':'Latihan tambahan','book-open','soft')}</div>
    </div></section>`;
  if($('#seeBag')) $('#seeBag').onclick=()=>openRelicBag(id);
  const el=$('#missionPanel'), st=session();
  training(el,items,meta,st,()=>{
    const res=st.result;
    resultBox(el,res,meta,()=>journeyLesson19(id,i,n));
    if(res.stars && w.isExpedition){
      const rel=addRelic(p.latihan,id,p.temuan);
      const line=document.createElement('p');
      line.textContent=(rel.added?'Temuan baru! ':'Dalam tas · ')+p.temuan+' ('+rel.worldCount+'/5)';
      $('.actions',el).before(line);
    }
    const chapter=chapterState(id,n);
    const look=looks.find(l=>l.id===id);
    const words=chapter.ready?'Misi akhir sudah terbuka!':chapter.count+' dari 5 tujuan selesai. Ketuk aku untuk tos!';
    $('.result .reward',el)?.remove();
    $('.result',el).insertAdjacentHTML('afterbegin',livePair(look,words,res.stars?'proud':'support'));
    bindPair(el,look,()=>words);
    if(res.stars){
      const idx114=stage114(chapter);
      $('.result .koPair',el).insertAdjacentHTML('afterend','<a class="nextStory114" href="#/cerita/'+id+'">'+ico('book-open',18)+'<span><b>'+chapter114(idx114)+' · '+tales114[id][0]+'</b>'+esc(page114(id,idx114))+'</span>'+ico('chevron-right',17)+'</a>');
    }
    if(chapter.ready) $('.actions',el).insertAdjacentHTML('afterbegin',link(finalLink(id,n),'Misi akhir','award','sun'));
    const all=prog(),next=w.stops.findIndex((_,j)=>!all[trail19(w,j,n).key]?.stars);
    $('.actions',el).insertAdjacentHTML('beforeend',link('','Peta','orbit','soft')+
      (next>=0&&next!==i?link(trail19(w,next,n).href,'Lanjut ke '+w.stops[next].title):''));
  });
}
function map19(w,n,all) {
  const links=$$('.universe .world');
  const track=w.stops.map((p,i)=>trail19(w,i,n));
  const scores=track.map(t=>all[t.key]?.stars||0);
  const completed=scores.filter(Boolean).length;
  links.forEach((a,i)=>{
    a.href='#/'+track[i].href;
    a.setAttribute('aria-label',w.stops[i].title+', 5 soal, '+scores[i]+' dari 3 bintang');
    $('.miniStars',a)?.remove();
    $('.achieved',a)?.remove();
    if(scores[i])$('.planetArt',a).insertAdjacentHTML('afterbegin',ico('badge-check',30,'achieved'));
    if(!w.isExpedition)a.insertAdjacentHTML('beforeend','<span class="miniStars">'+[1,2,3].map(x=>ico('star',18,x<=scores[i]?'done':'')).join('')+'</span>');
  });
  const next=scores.indexOf(0),j=next<0?scores.findIndex(s=>s<3):next;
  const launch=$('.launchBtn');
  launch.href=j<0?'#/kostum':'#/'+track[j].href;
  launch.innerHTML=ico(j<0?'shirt':w.icon,20)+(j<0?'Kostum':'Mulai misi');
  $('.missionCopy>div').textContent=completed+'/5 tujuan · '+label(n);
  $('.missionCopy>b').textContent=j<0?'Semua tujuan sempurna!':w.stops[j].title;
  $('.missionCopy>small').textContent=j<0?'Pilih kostum untuk petualangan baru.':(w.stops[j].discipline||w.stops[j].subject)+' · 5 soal';
  if(!w.isExpedition){
    const hud=$('.mapScore');
    hud.setAttribute('aria-label',completed+' dari 5 tujuan, buka progres');
    hud.innerHTML=ico('flag',18)+' '+completed+'/5 tujuan <span><i style="width:'+completed*20+'%"></i></span>';
  }
}

