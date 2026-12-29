// Deliberately separate demo, never read or write a real account.
const fs=require('fs');
const sample=`
const demoScores={},demoBest={},demoOwned={};
for(const l of looks){
 demoOwned[l.id]=l.cost;
 for(let i=0;i<5;i++){
  const t=trail19(journey(l.id),i,3);
  demoBest[t.key]=3;
  demoScores[t.key]={...t,stars:3,benar:5,total:5,ts:1};
 }
}
write('bk_galaksi_v1',{best:demoBest,bought:demoOwned,active:'orbit'});
write('bk_progres_v1',demoScores);
write('bk_options_v2',{music:false,voice:true,sound:true});
applyLook();applySettings();bgmInit();
const demoPeople=()=>'<div class="demoKo">'+livePair(wallet().active,'Ketuk aku untuk tos atau pilih teman di sebelah kanan.','wave')+'<div class="demoButtons"></div></div>';
function runDemo(){
 const id=location.hash.slice(2).split('/')[1];
 if(location.hash.startsWith('#/final/')&&looks.some(l=>l.id===id)){
  const state=read('bk_galaksi_v1');
  state.active=id;write('bk_galaksi_v1',state);applyLook();
  finaleView(id,'3');$('.finKit').remove();
  $('.finWrap .back').innerHTML=ico('chevron-left',16)+' Semua dunia';
 }else{
  medalAlbum();
  $('.page .back').remove();
  $('.page h1').textContent='Misi akhir Koko';
  $('.page .lead').textContent='Pilih satu dunia untuk bermain. '+medalsCount(3)+' dari 13 medali diraih.';
  $('.medalTotal').remove();
  $('.medalWall').insertAdjacentHTML('beforebegin',demoPeople());
  bindPair($('.demoKo'),wallet().active,()=> 'Yuk, pilih satu medali di bawah!');
  for(const [mood,title] of [['wave','Melambai'],['think','Berpikir'],['curious','Penasaran'],['support','Menyemangati'],['happy','Gembira'],['proud','Bangga']]){
   const b=document.createElement('button');b.textContent=title;b.className='btn soft';b.onclick=()=>{setKoMood($('.demoKo'),mood);beep()};
   $('.demoButtons').append(b);
  }
 }
 window.scrollTo(0,0);
}
$('#launch19')?.remove();
window.addEventListener('hashchange',runDemo);runDemo();
`;
const audio={};
for(const f of fs.readdirSync('web/assets').filter(n=>/^suara-.*mp3$/.test(n)))
 audio[f]='data:audio/mpeg;base64,'+fs.readFileSync('web/assets/'+f).toString('base64');
const html=fs.readFileSync('web/Bintang-Kelas.html','utf8')
 .replace('const embedded={',()=> 'const embedded={'+JSON.stringify(audio).slice(1,-1)+',')
 .replace(/function rawRead\([\s\S]*?const profile = \(\) =>/,()=>`const demoStore=new Map();
function rawRead(key,fallback={}){return demoStore.has(key)?JSON.parse(demoStore.get(key)):fallback}
function rawWrite(key,value){demoStore.set(key,JSON.stringify(value));return true}
const profile = () =>`)
 .replace("if (typeof embedded === 'object') return false;\n  const nowTs", "const nowTs")
 .replace(/bindTransfer\(\);\s*bgmInit\(\);[\s\S]*?router\(\);\s*bindFamily\(\);/,()=>sample)
 .replaceAll('()=>finaleView(id,rawGrade)','()=>runDemo()')
 .replace('</head>',`<style>
 #header,#dock,footer,.skip{display:none!important}
 .demobar{display:flex;align-items:center;justify-content:center;gap:14px;background:#171442;color:white;padding:10px;font-size:14px}
 .demobar a{display:flex;align-items:center;gap:8px;color:#ffe051;font:600 18px var(--f-d);text-decoration:none}
 .demoKo{max-width:720px;padding:20px;background:#fff;margin:16px auto;border-radius:24px}
 .demoKo .koPair{grid-template-columns:30% 1fr 20%}
 .demoKo .koActor .liveKo{max-width:184px}
 .demoButtons{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin-top:14px}
 .demoButtons .btn{font-size:15px;min-height:42px;padding:7px 10px}
 .medalItem img{opacity:1;filter:none}
 .demoKo .koPal img{max-height:120px}
 .demobar span{font-size:13px}
 .finWrap .row a{font-size:14px}
 @media(max-width:500px){.demobar{flex-wrap:wrap;gap:4px;flex-direction:column}.demoKo{padding:10px}.demoKo .koPair{grid-template-columns:23% 1fr 17%}}
 </style></head>`)
 .replace('<body>',()=>'<body><div class="demobar"><a href="#/medali">Bintang Kelas · Demo</a><span>Progres hanya selama halaman terbuka</span></div>');
if(html.includes('localStorage.')||!html.includes('function runDemo'))throw Error('Isolasi demo');
fs.writeFileSync('../Demo-Koko-1.10.html',html);


