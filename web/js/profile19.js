const audioLevels19 = {music:72,voice:80,effect:65};
function level19(key,s=settings()){
  const x=s[key+'Volume'];
  return Number.isInteger(x)&&x>=0&&x<=100 ? x : audioLevels19[key];
}
function syncAudio19(){
  if(settings().focus||settings().voice===false||!level19('voice'))stopVoice();
  else if(window.KokoDevice?.platform==='android')KokoDevice.volumeNeural(level19('voice')/100);
  syncMp3Volume();
  if(bgm.ctx && bgm.playing && !mp3State.usingMp3) fadeMaster(bgmTargetVol(),0.08);
  if(mp3State.voiceEl){
    mp3State.voiceEl.volume=level19('voice')/100;
    if(settings().voice===false||!level19('voice')||settings().focus){
      mp3State.voiceEl.pause();bgmDuck(false);
    }
  }
}
function renderProfile19(){
  const view=$('#profil'), s=settings(), p=profile(), look=wallet().active;
  app.replaceChildren(view);view.hidden=false;
  const kidName=p.nama||'Penjelajah', kidGrade=label(p.kelas);
  $('#activeKid').innerHTML=`<div><span>${esc(kidGrade)}</span><h1 id="profileTitle">${esc(kidName)}</h1><a href="#/kostum">${ico('shirt',18)}${esc(look.name)}${skinId(look)==='batik'?' · Batik':''} ${ico('chevron-right',16)}</a></div>${img(worn(look))}`;
  const stickyHead=$('.profileStickyHead',view), stickyMeta=$('#profileStickyMeta',view);
  if(stickyHead&&stickyMeta){
    stickyMeta.innerHTML=`<strong>Profil</strong><img alt="" src="${facePath(look)}"><span><b>${esc(kidName)}</b><small>${esc(kidGrade)}</small></span>`;
    stickyMeta.onclick=()=>window.scrollTo({top:0,behavior:settings().still || matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
    view._detachHead?.();
    const hero = $('#activeKid');
    const sync = () => stickyHead.classList.toggle('isStuck',
      hero.getBoundingClientRect().bottom <= stickyHead.getBoundingClientRect().bottom);
    window.addEventListener('scroll',sync,{passive:true});
    window.addEventListener('resize',sync);
    view._detachHead=()=>{
      window.removeEventListener('scroll',sync);
      window.removeEventListener('resize',sync);
    };
    sync();
  }
  $$('#profil .profileAlbum, #profil .storyLinks114, #profil .webImportCard201').forEach(node=>node.remove());
  const showImportCard = !hasSavedProfile19();
  const importBannerHtml = showImportCard
    ? `<section class="sheet webImportCard201" id="webImportCard201"><div><strong>${ico('download', 19)} Punya data dari Web?</strong><small>Muat File Profil (.json) dari versi Web agar bintang, kostum, dan progresmu langsung terbawa.</small></div><button type="button" class="btn sun" id="webImportProfileBtn">${ico('file-text', 18)} Muat File Profil</button><input hidden type="file" accept=".json,application/json" id="webImportFile201"><p id="webImportStatus201" role="status"></p></section>`
    : '';
  $('#activeKid').insertAdjacentHTML('afterend',importBannerHtml+storyLinks114(look,selectedGrade())+'<a href="#/medali" class="albumLink profileAlbum">'+ico('award',19)+' Album medali · '+medalsCount(selectedGrade())+'/'+looks.length+'</a>');
  if (showImportCard) {
    const fileInput = $('#webImportFile201', view);
    const statusEl = $('#webImportStatus201', view);
    $('#webImportProfileBtn', view).onclick = () => fileInput.click();
    fileInput.onchange = async () => {
      const f = fileInput.files?.[0];
      fileInput.value = '';
      if (!f) return;
      await importWebProfileFile201(f, { direct: true, statusEl });
    };
  }
  $('#soundFx').checked=!!s.sound;
  const rows=[['music','Musik latar','bgMusic'],['voice','Suara Koko','kokoVoice'],['effect','Efek suara','soundFx']];
  const mixer=$('#mixer19');
  mixer.innerHTML=rows.map(([k,title])=>`<label class="tuner"><span>${title}<output id="out-${k}">${level19(k)}%</output></span><input id="vol-${k}" type="range" min="0" max="100" step="1" value="${level19(k)}" aria-label="Volume ${title}"></label>`).join('')+
    `<button type="button" class="btn soft" id="tryVoice">${ico('volume-2',18)} Dengar Koko</button>`;
  for(const [k,title,id] of rows){
    const slider=$('#vol-'+k), check=$('#'+id);
    const update=()=>{
      const opts=settings();
      opts[k+'Volume']=Number(slider.value);
      opts[k==='effect'?'sound':k]=check.checked;
      $('#out-'+k).textContent=slider.value+'%';
      write('bk_options_v2',opts);
      bgmSync();syncAudio19();controls();
    };
    check.onchange=update;
    slider.oninput=update;
    if(k==='effect')slider.onchange=()=>beep();
  }
  $('#tryVoice').onclick=()=>{
    if(!level19('voice')||!window.kokoSpeakClip('salam',true))toast('Aktifkan suara Koko, naikkan volumenya, dan matikan mode fokus.');
  };
}


