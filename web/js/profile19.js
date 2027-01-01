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
const DATA_PACK_MANIFEST_URL_220 = 'https://github.com/maulana-mash/Bintang-Kelas/releases/download/assets-v220/manifest.json';

function renderDataPackCard220(view) {
  view.querySelector('#dataPackCard220')?.remove();
  if (!window.KokoDevice?.dataPackStatus) return;
  const st = window.__bkDataPackStatus || { installed: false, bytes: 0, fileCount: 0 };
  const mb = st.bytes > 0 ? Math.max(1, Math.round(st.bytes / 1048576)) : 0;
  const html = `<section class="sheet dataPackCard220" id="dataPackCard220" aria-label="Data tambahan offline">
    <div class="dpHead220">
      <span class="dpIcon220">${ico('download', 22)}</span>
      <div>
        <strong>Data Tambahan Offline</strong>
        <small id="dpDesc220">${st.installed ? `Terpasang · ${st.fileCount} berkas ilustrasi (${mb} MB)` : 'Unduh sekali via Wi-Fi untuk menampilkan seluruh ilustrasi dunia nyata di semua modul.'}</small>
      </div>
    </div>
    <div class="dpProgWrap220" id="dpProgWrap220" hidden>
      <div class="dpProgBar220"><i id="dpProgFill220" style="width:0%"></i></div>
      <small id="dpProgTxt220">Menyiapkan unduhan…</small>
    </div>
    <div class="dpActions220">
      <button type="button" class="btn ${st.installed ? 'soft' : 'sun'}" id="dpDownloadBtn220">${ico('download', 18)} ${st.installed ? 'Perbarui Data Tambahan' : 'Unduh Data Tambahan'}</button>
      ${st.installed ? `<button type="button" class="textBtn" id="dpRemoveBtn220">Hapus</button>` : ''}
    </div>
    <p id="dpStatus220" role="status"></p>
  </section>`;
  const anchor = view.querySelector('#webImportCard201') || view.querySelector('#activeKid');
  if (anchor) anchor.insertAdjacentHTML('afterend', html);
  const btn = view.querySelector('#dpDownloadBtn220');
  const rmBtn = view.querySelector('#dpRemoveBtn220');
  const wrap = view.querySelector('#dpProgWrap220');
  const fill = view.querySelector('#dpProgFill220');
  const pTxt = view.querySelector('#dpProgTxt220');
  const statusEl = view.querySelector('#dpStatus220');
  if (btn) {
    btn.onclick = async () => {
      btn.disabled = true;
      if (rmBtn) rmBtn.disabled = true;
      if (wrap) wrap.hidden = false;
      if (statusEl) statusEl.textContent = '';
      if (pTxt) pTxt.textContent = 'Memeriksa manifest rilis…';
      let sub = null;
      try {
        sub = window.KokoDevice.onDataPackProgress?.((evt) => {
          const pct = Number(evt?.percent || 0);
          if (fill) fill.style.width = `${pct}%`;
          if (pTxt) {
            pTxt.textContent =
              evt?.phase === 'extract'
                ? 'Menyimpan ilustrasi ke perangkat…'
                : evt?.phase === 'verify'
                  ? 'Memverifikasi integritas SHA-256…'
                  : evt?.phase === 'done'
                    ? 'Selesai!'
                    : `Mengunduh… ${pct}%`;
          }
        });
        const resp = await fetch(DATA_PACK_MANIFEST_URL_220, { cache: 'no-store' });
        if (!resp.ok) throw new Error(`Manifest belum tersedia (HTTP ${resp.status}).`);
        const man = await resp.json();
        const url = String(man?.url || '');
        const sha256 = String(man?.sha256 || '');
        const version = String(man?.version || '2.2.0');
        if (!url.startsWith('https://')) throw new Error('Alamat paket pada manifest tidak valid.');
        const res = await window.KokoDevice.downloadDataPack({ url, sha256, version });
        window.KokoDevice.applyDataPackState(res);
        renderDataPackCard220(view);
        toast('Data tambahan selesai diunduh & siap dipakai offline!');
      } catch (err) {
        if (statusEl) statusEl.textContent = 'Gagal: ' + (err?.message || 'Periksa koneksi internet Anda.');
        if (wrap) wrap.hidden = true;
        btn.disabled = false;
        if (rmBtn) rmBtn.disabled = false;
      } finally {
        try { sub?.remove?.(); } catch {}
      }
    };
  }
  if (rmBtn) {
    rmBtn.onclick = async () => {
      try {
        const res = await window.KokoDevice.removeDataPack();
        window.KokoDevice.applyDataPackState(res);
        renderDataPackCard220(view);
        toast('Data tambahan dihapus. Aplikasi tetap berjalan dengan SVG.');
      } catch {}
    };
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
  renderDataPackCard220(view);
}


