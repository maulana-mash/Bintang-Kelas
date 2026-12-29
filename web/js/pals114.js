// Local rig. Separate appendages rotate about attachment points in the 160 x 160 view.
const palVoices={
 orbit:[.93,.99,'Si peluncur','Hitung mundur bersamaku. Tiga, dua, satu!'],
 laut:[.89,1.06,'Si perenang','Aku membuat cincin gelembung untukmu!'],
 rimba:[.78,1.03,'Si perawat','Aku menyimpan setetes embun untuk tunasmu.'],
 es:[.83,.95,'Si pemberani','Langkah kecilku bisa melintasi es yang luas!'],
 nusantara:[.87,.92,'Sang pembawa kabar','Dari atas awan, aku melihat atap-atap yang indah.'],
 surya:[.85,1.04,'Penari cahaya','Ikuti ekorku. Kita lukis langit dengan warna emas!'],
 prasejarah:[.81,.87,'Si pencari jejak','Tapak kakiku besar, tapi aku suka melangkah pelan.'],
 pertanian:[.94,1.08,'Sahabat kebun','Pagi-pagi aku memeriksa setiap biji jagung.'],
 bajak:[.95,1.02,'Sang penunjuk arah','Ahoy, Kapten! Ada kilau di balik ombak!'],
 robotika:[.82,.91,'Ahli mesin','Bip. Antenaku menangkap tanda persahabatan!'],
 kerajaan:[.86,1.01,'Si pemurah','Aku punya satu kursi istimewa di meja jamuan. Untukmu!'],
 transportasi:[.9,.94,'Masinis kecil','Tuut, tuut! Semua penumpang dapat tempat duduk.'],
 laboratorium:[.92,1.04,'Penemu cilik','Lihat, gelembung kecilku memantulkan warna pelangi!']
};
function palRead(id,line){
 const s=settings(), volume=level19('voice',s)/100;
 if(document.hidden||s.focus||s.voice===false||!volume)return;
 stopVoice();
 if(mp3State.voiceEl)mp3State.voiceEl.pause();
 const [rate,pitch]=palVoices[id];
 const onFailure=()=>{bgmDuck(false);toast('Pilih suara bahasa Indonesia pada perangkatmu.')};
 bgmDuck(true,Math.min(15000,1800+line.length*98));
 if(window.KokoDevice)return KokoDevice.say(line,{rate,pitch,volume});
 if(!window.speechSynthesis)return onFailure();
 const u=new SpeechSynthesisUtterance(line);
 Object.assign(u,{lang:'id-ID',rate,pitch,volume});
 u.onend=()=>bgmDuck(false);
 u.onerror=e=>{if(!['canceled','interrupted'].includes(e.error))onFailure()};
 speechSynthesis.speak(u);
}
function palRig(kind,mood='idle'){
 const key='pal'+(++liveSerial),g=n=>'url(#'+key+n+')';
 const color={orbit:'#f04b34',laut:'#ff8315',rimba:'#94d844',es:'#38559a',nusantara:'#3b3952',surya:'#ffb420',prasejarah:'#85c43c',pertanian:'#ffcf35',bajak:'#ef4644',robotika:'#6895cc',kerajaan:'#ba70e4',transportasi:'#e4372e',laboratorium:'#16c1b5'}[kind];
 const grad=(name,a,b,c)=>`<radialGradient id="${key+name}" cx=".34" cy=".25" r=".82"><stop stop-color="${a}"/><stop offset=".58" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></radialGradient>`;
 const el=(x,y,rx,ry,fill,extra='')=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" ${extra}/>`;
 const path=(d,fill,attrs='')=>`<path d="${d}" fill="${fill}" ${attrs}/>`;
 const joint=(name,x,y,s)=>`<g class="pj ${name}" style="transform-origin:${x}px ${y}px">${s}</g>`;
 const both=fn=>[0,1].map(x=>`<g transform="${x?'translate(160 0) scale(-1 1)':''}">${fn(x)}</g>`).join('');
 const c=g('coat'),h=g('honey'),w=g('milk'),k='#291a34',blue=g('aqua'),red=g('red');
 const star=(x,y)=>`<g transform="translate(${x} ${y})">${path('M0-13 4-5 13-4 6 3 8 12 0 8-8 12-6 3-13-4-4-5Z',h,'stroke="#ffe790" stroke-width="2"')}</g>`;
 const face=(x,y,span=20,beak=false,robot=false)=>`<g transform="translate(${x} ${y})">${[-span,span].map(i=>`<g transform="translate(${i} 0)"><g class="pEye">${el(0,0,10,12,robot?'#71faff':'white')+el(1,1,8,10,robot?'#16abff':k)+el(-1,-3,3.6,4,'#fff')+el(4,4,1.6,1.6,'#fff')}</g>${path('M-8 2Q0-11 8 2','none',`class="pSmile" stroke="${robot?'#6dffff':k}" stroke-width="5" stroke-linecap="round"`)+el(i*.26,14,8,4,'#ff816e','opacity=".57"')}</g>`).join('')}${beak?path('M-12 8 Q0-3 12 8 Q1 28-12 8',h):joint('pJaw',0,10,path('M-9 9Q0 12 9 9Q0 28-9 9',robot?'#46fbff':'#5e2335')+el(0,15,4,2,'#ff9391'))}</g>`;
 const wings=(fill=c,feathers=false)=>both(()=>joint('pWing',49,90,path('M51 80Q29 77 7 52Q-1 95 42 108Q61 105 51 80',fill)+ (feathers?path('M43 87Q18 89 5 76Q7 98 38 103Q21 104 14 98Q24 116 50 104Z',kind==='bajak'?blue:h):'')));
 const feet=()=>both(()=>joint('pFoot',59,122,el(57,131,16,10,h)));
 const crown=path('M52 36 44 11 68 22 80 4 92 22 116 11 108 36Z',h,'stroke="#e6891c" stroke-width="2"')+el(80,23,7,9,red);
 let back='',body='',top='',fore='';
 switch(kind){
 case 'laut':
  back=joint('pTail',53,87,path('M57 91Q11 29 9 73Q4 99 14 111Q23 125 57 91',c,'stroke="#49203c" stroke-width="5"'))+path('M41 65Q37 28 76 35Q102 21 117 55Z',c,'stroke="#75322c" stroke-width="5"');
  body=el(91,83,62,44,c)+path('M58 45Q37 80 60 121L78 126Q56 86 77 40Z',w,'stroke="#4c2430" stroke-width="4"')+face(111,79,19);
  fore=joint('pFin',80,99,path('M85 95Q51 75 47 101Q54 131 82 108Z',c,'stroke="#713221" stroke-width="3"'));
  break;
 case 'orbit':
  back=joint('pFlame',80,114,path('M58 108Q56 137 80 156Q106 131 102 108Z',red)+path('M70 109L80 147 91 110Z',h))+both(()=>path('M54 77Q20 87 21 131L56 113Z',red));
  body=path('M80 6Q26 49 50 114H110Q132 51 80 6',w)+path('M80 6Q58 21 52 40Q80 34 108 40Q101 19 80 6',red)+el(80,68,32,28,blue,'stroke="#577399" stroke-width="5"')+face(80,65,14,false,true)+path('M48 106H112L107 118H53Z',red);
  break;
 case 'robotika':case 'laboratorium':{
  const bot=kind==='robotika';
  back=feet()+both(()=>joint('pWing',46,97,el(25,88,15,15,w)+el(39,98,15,9,c)))+(bot?joint('pStalk',80,42,path('M76 44V15H84V44Z',h)+el(80,14,11,11,blue)):path('M62 55V15H98V55Z',blue)+el(80,15,25,8,h)+el(80,8,18,7,'#995235'));
  body=el(80,101,43,32,bot?w:c)+star(80,114)+el(80,69,58,43,bot?w:c)+el(80,69,48,32,bot?'#16194d':blue)+(!bot?both(()=>el(59,66,18,18,'#b9fbff','stroke="#e69920" stroke-width="5"')):'')+face(80,67,21,false,bot);
  break}
 case 'transportasi':
  back=path('M84 39H144V119H90Z',blue)+path('M79 34Q113 22 151 34V46H79Z',h)+path('M38 57 27 17H71L62 57Z',c)+el(49,19,28,8,h)+path('M10 131 27 108H133L149 131Z',red);
  body=el(66,80,50,45,c)+el(66,79,41,37,w,'stroke="#ffc24c" stroke-width="4"')+face(66,75);
  fore=[37,88,131].map(x=>joint('pWheel',x,126,el(x,126,18,18,red,'stroke="#702843" stroke-width="3"')+el(x,126,8,8,h)+el(x,114,3,3,'white'))).join('');break;
 case 'nusantara':
  back=joint('pTail',60,105,path('M78 96 57 148 17 130Z',w)+path('M74 97L62 135 30 119Z',c))+wings(c,true);
  body=el(73,92,34,35,w)+el(81,64,33,41,c)+path('M89 48Q119 13 151 60Q128 55 99 70Z',h)+path('M80 44Q86 16 121 18Q139 22 132 35Z',red)+joint('pJaw',93,65,path('M92 65Q127 50 152 67Q123 68 99 80Z',h))+face(69,59,15,true);
  break;
 default:{
  const chick=['surya','bajak','es','pertanian'].includes(kind),leaf=kind==='rimba',dino=kind==='prasejarah',dragon=kind==='kerajaan';
  back=feet()+wings(leaf?g('green'):c,chick||dragon);
  if(dragon||dino)back+=joint('pTail',94,110,path('M88 102Q124 120 149 97Q139 135 95 131Z',c));
  if(dino)back+=Array.from({length:8},(_,i)=>el(80+45*Math.cos(i*.785),64+40*Math.sin(i*.785),19,24,h)).join('');
  if(kind==='surya')back+=joint('pTail',80,110,path('M90 114Q53 156 17 137Q59 141 57 105Z',red));
  body=el(80,100,42,36,c)+el(80,106,29,27,w)+star(80,111)+el(80,65,49,44,c);
  if(chick||leaf)body+=el(80,75,40,32,kind==='surya'?h:w);
  if(dino||dragon)body+=el(80,86,39,20,w)+both(()=>path('M43 45Q31 35 40 18L56 40Z',h));
  body+=face(80,69,20,chick);
  if(leaf)top=joint('pStalk',80,34,path('M80 41Q20 48 18 12Q61-1 80 32Q99-7 142 12Q139 45 80 41',g('green')));
  if(kind==='surya'||dragon)top=crown;
  if(kind==='pertanian')top=el(80,34,63,12,h)+path('M42 32Q49-14 110 12L119 34Z',h)+path('M40 33L45 23Q79 15 115 26L120 36Z',red);
  if(kind==='bajak')top=path('M29 51Q38-3 99 17Q130 21 131 50Q85 31 29 51',red)+star(80,28);
  if(kind==='es')fore=joint('pScarf',50,104,path('M37 99Q86 113 119 96L119 109Q90 123 53 112L28 136 10 123Z','#a566e3'));
 }}
 return `<svg class="palRig pal-${kind}" data-mood="${mood}" viewBox="0 0 160 160" aria-hidden="true"><defs>${grad('coat','#fff1c8',color,'#512453')+grad('honey','#ffffac','#ffc426','#d45313')+grad('milk','#fff','#fff7dd','#a3a2c0')+grad('red','#ffac78','#fb4039','#921336')+grad('green','#fbff8a','#89c925','#147a41')+grad('aqua','#d6ffff','#33dede','#23499c')}</defs><g class="palBody">${back+body+top+fore}</g></svg>`;
}
function palMood(box,mood){
 const svg=$('.palRig',box);
 if(svg)svg.dataset.mood=mood;
}

