// One WebP atlas per costume. The palm pivots at its own wrist.
function liveKoko(look,emotion='idle',size=104){
 const id=skinId({id:look})||'orbit',mood=emotion==='think'?'curious':emotion;
 const [x,y]=wrist200[id]||wrist200.orbit;
 return `<span class="liveKo rig200" data-mood="${mood}" data-skin="${id}" aria-hidden="true" style="--rig:url('${assetPath('rig-'+id+'.webp')}');--wrist:${x}% ${y}%;width:${size}px;height:${size}px"><span class="breath200"><i class="body200"></i><i class="palm200"></i><i class="blink200"></i></span></span>`;
}
function setKoMood(root, mood){
  const ko=$('.liveKo',root);
  if(ko){
   ko.dataset.mood=mood==='think'?'curious':mood;
   for(const a of ko.getAnimations({subtree:true}))if(['wave200','hop200','proud200'].includes(a.animationName))a.currentTime=0;
  }
}
function livePair(look, words, mood='idle'){
  const name=finales[look.id][0];
  return `<div class="koPair"><button type="button" class="koActor" aria-label="Sapa Koko">${liveKoko(look.id,mood)}</button>
  <div class="koLine" aria-live="polite"><b>Koko</b><span>${esc(words)}</span></div>
  <button type="button" class="koPal" aria-label="Sapa ${name}">${palRig(look.id)}<small>${name}</small></button></div>`;
}
function duoTalk(root,look,words,mood='idle',pal=false){
  const box=$('.koPair',root);
  if(!box)return;
  setKoMood(box,mood);
  $('.koLine b',box).textContent=pal?finales[look.id][0]:'Koko';
  $('.koLine span',box).textContent=words;
  box.classList.toggle('palTalk',pal);
  if(!calm()){
    const pet=$('.koPal .palRig',box);
    pet.getAnimations().forEach(a=>a.cancel());
    pet.animate([{transform:'translateY(0)'},{transform:'translateY(-10px) rotate(-8deg)',offset:.32},{transform:'translateY(0) rotate(5deg)',offset:.7},{transform:'none'}],{duration:610,easing:'ease-out'});
  }
}
function bindPair(root,look,tip){
  const box=$('.koPair',root);
  if(!box)return;
  const [name,,,reply]=finales[look.id];
  let turns=0,palTurns=0;
  function play(pal){
    const words=pal?([...voices200.companions17.find(p=>p.id===look.id).lines.map(v=>v.teks),tip()][palTurns++%3]):('Tos, '+name+'! '+(turns%2?'Kita coba bersama.':'Tangkap bintangnya!'));
    duoTalk(root,look,words,pal?'curious':'wave',pal);
    turns++;
    if(pal){react114(box,look.id);palRead(look.id,words)}else bgmStinger('koko');
    if(calm()){if(!pal){duoTalk(root,look,reply,'happy',true);react114(box,look.id)}return;}
    $('.koGift',box)?.remove();
    const spark=document.createElement('span');
    spark.className='koGift';spark.innerHTML=img('bintang');box.append(spark);
    const flight=spark.animate([{left:'12%',top:'37%'},{left:'50%',top:'1%',offset:.5},{left:'88%',top:'37%'}],{duration:740,easing:'ease-in-out',direction:pal?'reverse':'normal'});
    flight.onfinish=()=>{
      if(!spark.isConnected)return;
      spark.remove();burst($(pal?'.koActor':'.koPal',box));
      if(!pal)duoTalk(root,look,reply,'happy',true);
      else setKoMood(root,'happy');
    };
  }
  $('.koActor',box).onclick=()=>play(false);
  $('.koPal',box).onclick=()=>play(true);
}

