// Gaze and pose springs. Angles expressed in degrees. WebP layers keep their anatomical pivots.
function react114(root,id){
 const p=$('.roomP114 .palRig',root)||$('.palRig',root);
 if(!p)return;
 p.dataset.mood='happy';
 clearTimeout(p.reset114);
 if(!calm()){
  const x=id==='laut'?[0,-8,5,0]:id==='transportasi'?[0,-12,3,0]:[0,1,-2,0];
  const y=['surya','bajak','nusantara','orbit'].includes(id)?[0,-15,-11,0]:id==='es'?[0,-4,-4,0]:[0,-7,-4,0];
  p.getAnimations().forEach(a=>a.cancel());
  p.animate(y.map((v,i)=>({transform:'translate('+x[i]+'%,'+v+'%) rotate('+[0,-6,5,0][i]+'deg)'})),{duration:830,easing:'ease-out'});
 }
 p.reset114=setTimeout(()=>{p.dataset.mood='idle'},1400);
}
function bindDepth114(){
 let rig,scene,frame=0,reset,tx=0,ty=0,x=0,y=0,vx=0,vy=0,last=0;
 function spring(t){
   frame=0;
   if(!rig?.isConnected||calm()){if(rig)zero();return}
   const dt=Math.max(.004,Math.min(.032,(t-last)/1000));last=t;
   vx+=(175*(tx-x)-23*vx)*dt;vy+=(175*(ty-y)-23*vy)*dt;
   x+=vx*dt;y+=vy*dt;
   const style=rig.style;
   style.setProperty('--kx',x.toFixed(3));style.setProperty('--ky',y.toFixed(3));
   scene.style.setProperty('--lean',x.toFixed(3));
   if(Math.abs(tx-x)+Math.abs(ty-y)+Math.abs(vx)+Math.abs(vy)>.007)frame=requestAnimationFrame(spring);
   else if(!tx&&!ty)zero();
 }
 function zero(){
  cancelAnimationFrame(frame);frame=0;
  rig?.style.removeProperty('--kx');rig?.style.removeProperty('--ky');scene?.style.removeProperty('--lean');
  x=y=vx=vy=tx=ty=0;
 }
 function aim(e){
  if(calm())return;
  const s=e.target.closest?.('.roomScene114,.scene114,.koPair,.launch');
  if(!s)return;
  const node=$('.liveKo',s);
  if(!node)return;
  if(rig!==node){zero();rig=node;scene=s}
  const b=rig.getBoundingClientRect();
  tx=Math.max(-1,Math.min(1,(e.clientX-b.left-b.width/2)/b.width));
  ty=Math.max(-1,Math.min(1,(e.clientY-b.top-b.height*.36)/b.height));
  if(!frame)frame=requestAnimationFrame(spring);
  clearTimeout(reset);
  reset=setTimeout(()=>{tx=ty=0;if(!frame)frame=requestAnimationFrame(spring)},1400);
 }
 document.addEventListener('pointermove',aim,{passive:true});
 document.addEventListener('pointerdown',aim,{passive:true});
 window.addEventListener('hashchange',()=>{clearTimeout(reset);zero();scene=rig=null});
}
bindDepth114();


function giftTrick114(root,id){
 if(calm())return;
 $('.trick114',root)?.remove();
 const el=document.createElement('div');
 el.className='trick114';
 el.innerHTML=toy114(id);
 root.append(el);
 el.onanimationend=()=>{if(el.isConnected){el.remove();setKoMood(root,'happy')}};
}


// Short, unscored costume interactions. There is no deadline for children to respond.
const tricks114={
 orbit:['Hitung mundur bersama Piko!','3','2','1','Piko meluncur!'],
 laut:['Pecahkan gelembung Buih!','bubble','bubble','bubble','Plup! Buih membuat pelangi air.'],
 rimba:['Kirim hujan untuk Tuni!','waves','waves','waves','Tuni menari di bawah hujan!'],
 es:['Ajak Pinu meluncur!','snow','snow','snow','Wus! Pinu sampai di ujung es.'],
 nusantara:['Nyalakan lampion Rangga!','lamp','lamp','lamp','Rangga terbang di bawah cahaya lampion.'],
 surya:['Kumpulkan sinar Suri!','sun','sun','sun','Hangatnya sayap Suri!'],
 prasejarah:['Ikuti langkah besar Dino!','fossil','fossil','fossil','Dino menghentakkan kaki bersama Koko.'],
 pertanian:['Bangunkan bunga Pipi!','sprout','sprout','sprout','Bunga-bunga bermekaran!'],
 bajak:['Ikuti arah terbang Ara!','chevron-left','chevron-up','chevron-right','Ahoy! Ara berhasil melewati ombak.'],
 robotika:['Nyalakan panel Bip!','cpu','cpu','cpu','Bip, bip! Antenaku penuh daya!'],
 kerajaan:['Temukan permata Lumi!','crown','crown','crown','Indahnya mahkota Lumi!'],
 transportasi:['Beri tanda berangkat!','#d33144','#db9504','#099867','Tuut! Kereta Tutu berangkat.'],
 laboratorium:['Sentuh tiga warna cahaya!','#d33144','#099867','#377adb','Titik memadukan cahaya menjadi putih!']
};
for(const w of upgradeWorlds)tricks114[w.id]=['Bantu '+w.buddy+' menemukan tiga benda!',w.icon,w.icon,w.icon,w.penutup];
function trio114(scene,id){
 const [instruction,...parts]=tricks114[id],note=$('.roomNote114',scene);
 $('.play114',scene)?.remove();
 const box=document.createElement('div');box.className='play114 act-'+id;
 scene.append(box);note.textContent=instruction;
 const fixed=['orbit','bajak','transportasi','laboratorium'].includes(id);
 let left=3;
 for(let i=0;i<3;i++){
  const b=document.createElement('button');b.type='button';
  b.style.setProperty('--spot',i);b.setAttribute('aria-label',instruction+' '+(i+1));
  const part=parts[i];
  if(part[0]==='#')b.style.color=part;
  b.innerHTML=part==='lamp'?toy114(id):/^\d$/.test(part)?part:ico(part[0]==='#'?'bubble':part,29);
  if(fixed&&i>0)b.disabled=true;
  box.append(b);
  b.onclick=()=>{
   if(b.disabled)return;
   b.disabled=true;b.classList.add('tapped114');
   if(fixed&&b.nextElementSibling){b.nextElementSibling.disabled=false;b.nextElementSibling.focus({preventScroll:true})}
   react114(scene,id);beep();left--;
   if(left){note.textContent=instruction+' '+(3-left)+'/3';return}
   box.remove();note.textContent=parts[3];setKoMood(scene,'proud');burst($('.roomK114',scene));
   palRead(id,parts[3]);
   if(calm())return;
   const pet=$('.roomP114',scene);
   const action=({
     orbit:['translateY(0)','translateY(-150%) rotate(20deg)','translateY(0)'],
     laut:['translate(0,0)','translate(-100%,-5%)','translate(0,0)'],
     es:['translate(0,0)','translate(-95%,5%) rotate(-16deg)','translate(0,0)'],
     transportasi:['translate(0,0)','translate(-120%,0)','translate(0,0)'],
     robotika:['scale(1)','scale(1.3)','scale(1)']
   })[id]||['translateY(0)','translateY(-55%) rotate(15deg)','translateY(0)'];
   pet.animate(action.map(transform=>({transform})),{duration:1250,easing:'ease-in-out'});
  };
 }
}

