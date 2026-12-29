const audioLevels19 = {music:72,voice:80,effect:65};
function level19(key,s=settings()){
  const x=s[key+'Volume'];
  return Number.isInteger(x)&&x>=0&&x<=100 ? x : audioLevels19[key];
}
function syncAudio19(){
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
  $('#activeKid').innerHTML=`<div><span>${esc(kidGrade)}</span><h1 id="profileTitle">${esc(kidName)}</h1><a href="#/kostum">${ico('shirt',18)}${esc(look.name)} ${ico('chevron-right',16)}</a></div>${img(worn(look))}`;
  const stickyHead=$('.profileStickyHead',view), stickyMeta=$('#profileStickyMeta',view);
  if(stickyHead&&stickyMeta){
    stickyHead.classList.remove('isStuck');
    stickyMeta.innerHTML=`${img(worn(look))}<span><b>${esc(kidName)}</b><small>${esc(kidGrade)}</small></span>`;
    stickyMeta.onclick=()=>window.scrollTo({top:0,behavior:settings().still?'auto':'smooth'});
    if(view._stickyObs){view._stickyObs.disconnect();view._stickyObs=null;}
    if(typeof IntersectionObserver==='function'){
      const obs=new IntersectionObserver((entries)=>{
        const e=entries[0];
        const stuck=!!e&&!e.isIntersecting&&e.boundingClientRect.top<36;
        stickyHead.classList.toggle('isStuck',stuck);
        stickyMeta.setAttribute('aria-hidden',stuck?'false':'true');
      },{threshold:0.08});
      obs.observe($('#activeKid'));
      view._stickyObs=obs;
    }
  }
  $$('#profil .profileAlbum, #profil .storyLinks114').forEach(node=>node.remove());
  $('#activeKid').insertAdjacentHTML('afterend',storyLinks114(look,selectedGrade())+'<a href="#/medali" class="albumLink profileAlbum">'+ico('award',19)+' Album medali · '+medalsCount(selectedGrade())+'/13</a>');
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


