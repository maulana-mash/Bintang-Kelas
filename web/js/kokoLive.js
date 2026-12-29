// Koko's jointed mini character. Local IDs allow several independent rigs per screen.
let liveSerial=0;
function liveKoko(look, emotion='idle', size=104) {
  const id='ko'+(++liveSerial);
  const paint=k=>'url(#'+id+k+')';
  const fill=(k,a,b,c)=>`<radialGradient id="${id+k}" cx=".38" cy=".25" r=".8"><stop stop-color="${a}"/><stop offset=".66" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></radialGradient>`;
  const color=finales[look]?.[4]||'#466df1';
  const mirror=x=>x?'translate(160 0) scale(-1 1)':'';
  const both=fn=>[0,1].map(x=>`<g transform="${mirror(x)}">${fn(x)}</g>`).join('');
  const gold=paint('gold'),fur=paint('fur'),coat=paint('coat'),dark='#362138';
  const crown=`<path d="M52 33 47 9 66 19 80 3 94 19 113 9 108 33Q80 26 52 33" fill="${gold}" stroke="#cf7112" stroke-width="2"/><path d="M80 12l7 8-7 8-7-8z" fill="${color}"/>`;
  const hat=`<path d="M46 33Q46 -4 80 9Q112 2 114 33Z" fill="${coat}"/><path d="M30 36Q80 14 130 36Q124 43 80 36T30 36" fill="${coat}" stroke="#643129" stroke-opacity=".4" stroke-width="2"/>`;
  const hats={
    orbit:`<path d="M28 81C3 -10 158 -10 132 82" stroke="#f9ffff" stroke-width="5" fill="#caf5ff" fill-opacity=".06"/>${both(()=>`<rect x="17" y="54" width="15" height="31" rx="7" fill="${coat}" stroke="white" stroke-width="4"/>`)}<path d="M43 27Q54 18 68 17" fill="none" stroke="white" stroke-linecap="round" stroke-width="6"/>`,
    laut:`<rect x="49" y="15" width="62" height="23" rx="10" fill="#39c2ed" stroke="#ffa522" stroke-width="6"/><path d="M57 24H101M64 31L69 21M87 31L92 21" stroke="#c3faff" opacity=".93" stroke-width="4" stroke-linecap="round"/><path d="M125 72V16H114" fill="none" stroke="#fbb131" stroke-width="8" stroke-linecap="round"/>`,
    es:`<path d="M39 34Q54 -10 121 31L119 36H39" fill="${coat}"/><circle cx="71" cy="9" r="9" fill="white"/><path d="M42 34Q79 24 118 34" fill="none" stroke="#fffbf5" stroke-linecap="round" stroke-width="13"/>`,
    rimba:hat+'<path d="M92 29Q95 4 120 5Q117 29 92 29" fill="#9bea4c"/>',
    nusantara:`<path d="M39 35Q47 8 65 16L80 6 104 18 125 5 117 35Q82 27 39 35" fill="#8f2724" stroke="#f6a33d" stroke-width="3"/><path d="M51 28l9-6 9 6 10-6 10 6 10-6 9 6" stroke="#ffda59" stroke-width="4" fill="none"/>`,
    surya:crown,kerajaan:crown,
    prasejarah:hat+`<ellipse cx="80" cy="24" rx="12" ry="11" fill="#ffe294" stroke="#9d5115" stroke-width="3"/><path d="M83 30q-16-6-3-12q9 1 2 7" fill="none" stroke="#995322" stroke-width="3"/>`,
    pertanian:hat+'<path d="M51 24H109" stroke="#ce4136" stroke-width="7"/>',
    bajak:`<path d="M37 38L26 15Q41 30 59 15Q80 -6 101 15Q120 30 134 15L123 38Q78 30 37 38" fill="#242348" stroke="#ffa934" stroke-width="4"/>`,
    robotika:`<path d="M80 26V9" stroke="#85edff" stroke-width="6"/><circle cx="80" cy="8" r="7" fill="#ff6867"/>${both(()=>`<rect x="16" y="46" width="15" height="34" rx="7" fill="${coat}" stroke="#90fff3" stroke-width="3"/>`)}`,
    transportasi:hat+'<path d="M51 24H109" stroke="#ffc136" stroke-width="6"/>',
    laboratorium:`${both(()=>'<rect x="45" y="15" width="32" height="23" rx="11" fill="#70e4ff" stroke="#4268ad" stroke-width="4"/>')}<path d="M74 26h12" stroke="#4268ad" stroke-width="4"/>`
  };
  return `<svg xmlns="http://www.w3.org/2000/svg" class="liveKo" data-mood="${emotion}" width="${size}" height="${size}" viewBox="0 0 160 160" aria-hidden="true">
    <defs>${fill('fur','#faf5ff','#c3bccc','#847694')+fill('pink','#ffd8c1','#f69891','#b15a74')+fill('gold','#fffda8','#ffc020','#eb6915')+fill('coat','#fff',color,'#302656')+fill('nose','#795456','#39283b','#1e1525')}</defs>
    <ellipse cx="80" cy="151" rx="46" ry="6" fill="#101237" opacity=".23"/>
    <g class="koJump"><g class="koLean"><g class="koBreath">
    ${both(x=>`<g class="koBoot ${x?'koBootR':''}"><ellipse cx="55" cy="140" rx="19" ry="14" fill="${fur}"/><ellipse cx="52" cy="142" rx="11" ry="8" fill="${paint('pink')}"/></g>`)}
    <path d="M48 126Q46 95 80 93Q114 95 112 126Q110 147 80 146Q50 147 48 126" fill="${coat}"/>
    <path d="M80 110l6 10 12 1-9 8 2 11-11-6-11 6 2-11-9-8 12-1Z" fill="${gold}" stroke="#fff9bc" stroke-width="2"/>
    <path d="M53 104 Q80 123 107 104 L107 112 Q80 133 53 112Z" fill="#331532" opacity=".18"/><g class="koTurn"><g class="koHead">
    ${both(()=>`<g class="koEar"><ellipse cx="31" cy="55" rx="29" ry="32" fill="${fur}"/><ellipse cx="31" cy="56" rx="20" ry="22" fill="${paint('pink')}"/></g>`)}
    <path d="M24 74Q22 31 62 22L61 16Q69 16 72 21L83 13L85 20L95 16L94 22Q136 27 136 74Q136 109 80 111Q24 109 24 74" fill="${fur}"/>
    <path d="M39 48Q46 33 68 30M28 45Q21 34 14 49" fill="none" stroke="white" stroke-linecap="round" opacity=".37" stroke-width="4"/><g class="koPlane"><path d="M33 82Q33 65 61 72Q80 79 99 72Q127 65 127 82Q125 106 80 107Q35 106 33 82" fill="#fff4df"/>
    ${both(()=>`<ellipse cx="45" cy="81" rx="10" ry="6" fill="#ff9178" opacity=".62"/>
    <path class="koBrow" d="M43 47q7-8 15-5" fill="none" stroke="${dark}" stroke-linecap="round" stroke-width="4"/>
    <g class="koEye"><ellipse cx="55" cy="61" rx="12" ry="14" fill="white"/><g class="koLook"><ellipse cx="57" cy="62" rx="10" ry="12" fill="${paint('nose')}"/><circle cx="54" cy="57" r="4" fill="white"/><circle cx="61" cy="65" r="1.8" fill="#ffdbac"/></g></g>
    <path class="koSmile" d="M46 63q9-14 18 0" fill="none" stroke="#402534" stroke-width="5" stroke-linecap="round"/>`)}
    <g class="koSnout"><path d="M66 74Q67 55 80 55Q93 55 94 74C94 86 66 86 66 74" fill="${paint('nose')}"/>
    <ellipse cx="75" cy="61" rx="5" ry="2.5" fill="white" opacity=".35"/></g><path class="koMouth" d="M67 85Q80 89 93 85Q91 99 80 99T67 85" fill="#5b2033"/><path class="koTongue" d="M72 95Q80 88 88 95Q80 103 72 95" fill="#fa797f"/>
    <path class="koSmall" d="M73 88Q80 94 87 88" stroke="#582a31" stroke-width="4" stroke-linecap="round" fill="none"/>
    <ellipse class="koOh" cx="80" cy="92" rx="5" ry="6" fill="#5b233a"/>
    </g>${hats[look]||''}
    </g></g>
    ${both(x=>`<g class="koArm ${x?'koRight':''}"><path d="M55 112L42 121" stroke="${color}" stroke-width="22" stroke-linecap="round"/><g class="koElbow"><path d="M42 121L29 130" stroke="${color}" stroke-width="20" stroke-linecap="round"/><path d="M39 113L48 127" stroke="#ffca48" stroke-width="4" stroke-linecap="round"/><path d="M42 115L52 108" stroke="#fff" stroke-opacity=".44" stroke-width="4" stroke-linecap="round"/><circle cx="28" cy="130" r="14" fill="${fur}"/><circle cx="34" cy="121" r="6" fill="${fur}"/><ellipse cx="27" cy="132" rx="8" ry="7" fill="${paint('pink')}"/><ellipse cx="21" cy="123" rx="4" ry="3" fill="#fff" opacity=".46"/></g></g>`)}
    </g></g></g></svg>`;
}
function setKoMood(root, mood){
  const ko=$('.liveKo',root);
  if(ko)ko.dataset.mood=mood;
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
    const words=pal?([reply,palVoices[look.id][3],tip()][palTurns++%3]):('Tos, '+name+'! '+(turns%2?'Kita coba bersama.':'Tangkap bintangnya!'));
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

