// Audio prabuat untuk penggunaan luring. Tidak memuat konfigurasi ke dalam bundel web.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const {spawnSync}=require('node:child_process');
const {parseEnv}=require('node:util');
const root=path.resolve(__dirname,'..');
const data=require('../materi-v117/naskah-suara-v117.json');
const worlds=require('../materi-v117/dunia-baru-v117.json').worlds;
const dir=path.join(root,'web/assets/voice');
const temp=path.join(root,'.tmp-tts');
function items(){
 const read=f=>fs.readFileSync(path.join(root,'web/js',f+'.js'),'utf8');
 const legacy=(file,id)=>vm.runInNewContext('('+read(file).split('const '+id+'=')[1].split('\n};')[0]+'\n})');
 const stories=legacy('tales114','tales114'), endings=legacy('finales','finales');
 const list=[],add=({file,teks},who=data.kokoVoiceProfile)=>{
   if(!/^[\w-]+\.m4a$/.test(file)||!teks)throw Error('Nama atau naskah audio tidak valid');
   list.push({file,teks,style:who.arahanGaya,voiceName:who.geminiVoice});
 };
 for(const line of [...data.kokoLoadingLines,...data.kokoMapVariations,...data.kokoReactions])add(line);
 for(const pal of data.companions17)for(const line of pal.lines)add(line,pal);
 for(const pal of data.companions17){
   const w=worlds.find(x=>x.id===pal.id);
   for(const n of [0,6])add({file:'cerita-'+pal.id+'-'+n+'.m4a',teks:w?w.cerita7Bab.bab[n]:n?endings[pal.id][2]:stories[pal.id][1]},n?pal:data.kokoVoiceProfile);
 }
 const bank=JSON.parse(read('bank19').match(/const bank19 = ([\s\S]*?);\s*$/)[1]);
 for(const [key,rows] of Object.entries(bank))if(key.endsWith('-0'))rows.forEach((r,i)=>add({file:'paud-'+key+'-'+(i+1)+'.m4a',teks:r.tanya}));
 if(list.length!==511||new Set(list.map(i=>i.file)).size!==list.length)throw Error('Periksa jumlah naskah');
 return list;
}
// Cek header, profil AAC serta dekode sampai akhir sebelum menerima cache.
function valid(file){
 if(!fs.existsSync(file)||fs.statSync(file).size<500)return false;
 const info=spawnSync('ffprobe',['-v','error','-select_streams','a:0','-show_entries','stream=codec_name,profile,channels,sample_rate,duration','-of','json',file],{encoding:'utf8'});
 if(info.status!==0)return false;
 const s=JSON.parse(info.stdout).streams?.[0];
 return s?.codec_name==='aac'&&s.profile==='LC'&&s.channels===1&&s.sample_rate==='24000'&&+s.duration>.22&&spawnSync('ffmpeg',['-v','error','-xerror','-i',file,'-f','null','-'],{stdio:'ignore'}).status===0;
}
async function main(){
 const lines=items(), queue=lines.filter(l=>!valid(path.join(dir,l.file)));
 console.log('Klip valid',lines.length-queue.length,'dari',lines.length);
 if(!queue.length||process.argv.includes('--check'))return;
 const env=path.join(root,'.env');
 const local=fs.existsSync(env)?parseEnv(fs.readFileSync(env,'utf8')):{};
 process.env.GEMINI_API_KEY=local.GEMINI_API_KEY?.trim()||'';
 if(!process.env.GEMINI_API_KEY)throw Error('Isi GEMINI_API_KEY di .env lokal root, lalu jalankan ulang dengan --resume.');
 const model=local.GEMINI_TTS_MODEL||'gemini-2.5-flash-preview-tts';
 if(!/^[\w.-]+$/.test(model))throw Error('Periksa GEMINI_TTS_MODEL di .env.');
 if(['ffmpeg','ffprobe'].some(x=>spawnSync(x,['-version'],{stdio:'ignore'}).status!==0))throw Error('Pasang ffmpeg dan ffprobe di PATH.');
 fs.mkdirSync(dir,{recursive:true});fs.mkdirSync(temp,{recursive:true});
 const scratch=fs.mkdtempSync(path.join(temp,'run-'));
 let halted=false,done=0;
 const pause=ms=>new Promise(r=>setTimeout(r,ms));
 async function generate({file,teks,style,voiceName}){
   const body=JSON.stringify({contents:[{parts:[{text:style+' Gunakan intonasi lembut, tidak melengking. Baca persis kalimat bahasa Indonesia berikut, tanpa tambahan apa pun:\n'+teks}]}],generationConfig:{responseModalities:['AUDIO'],speechConfig:{voiceConfig:{prebuiltVoiceConfig:{voiceName}}}}});
   for(let attempt=0;attempt<4&&!halted;attempt++){
     const res=await fetch('https://generativelanguage.googleapis.com/v1beta/models/'+model+':generateContent',{method:'POST',headers:{'x-goog-api-key':process.env.GEMINI_API_KEY,'content-type':'application/json'},body,signal:AbortSignal.timeout(95000),redirect:'error'}).catch(()=>null);
     if(!res)throw Error('Koneksi Gemini TTS gagal. Periksa jaringan dan jalankan --resume.');
     const json=await res.json().catch(()=>({}));
     if(!res.ok){
       const hard=json.error?.details?.some(d=>d.violations?.some(v=>/PerDay/i.test(v.quotaId)||v.quotaValue==='0'));
       if(hard)console.log("Kuota harian atau paket Gemini TTS habis.");
       if(!hard&&attempt<3&&(res.status===429||res.status>=500)){
          const seconds=parseFloat(json.error?.details?.find(d=>d.retryDelay)?.retryDelay)||15*(attempt+1);
          console.log('Tunggu batas layanan',res.status,Math.ceil(seconds),'detik');await pause(Math.ceil(seconds+1)*1000);continue;
       }
       throw Error('Gemini TTS HTTP '+res.status+' untuk '+file+'. Periksa akses model dan kuota sebelum --resume.');
     }
     const audio=json.candidates?.[0]?.content?.parts?.find(p=>p.inlineData)?.inlineData;
     if(!audio?.data||!/^audio\//.test(audio.mimeType))throw Error('Gemini tidak mengirim audio untuk '+file+'. Jalankan --resume.');
     const pcm=Buffer.from(audio.data,'base64'), out=path.join(scratch,file);
     const fmt=pcm.toString('ascii',0,4)==='RIFF'?[]:['-f','s16le','-ar','24000','-ac','1'];
     const enc=spawnSync('ffmpeg',['-v','error',...fmt,'-i','pipe:0','-ar','24000','-ac','1','-c:a','aac','-profile:a','aac_low','-b:a','36k','-movflags','+faststart',out],{input:pcm,stdio:['pipe','ignore','ignore']});
     if(enc.status!==0||!valid(out))throw Error('Konversi AAC gagal untuk '+file);
     fs.renameSync(out,path.join(dir,file));
     // Keep the old local rendering out of the APK only once its replacement decodes.
     const local=path.join(dir,'piper-'+file);
     if(fs.existsSync(local)){
       const archive=path.join(root,'artifacts','voice-fallback');
       fs.mkdirSync(archive,{recursive:true});
       fs.renameSync(local,path.join(archive,Date.now()+'-piper-'+file));
     }
     console.log(++done,file);return;
   }
 }
 try{
  await generate(queue.shift());
  if(process.argv.includes('--one'))return;
  while(queue.length){
    await pause(12500);
    await generate(queue.shift());
  }
 }finally{
  fs.rmSync(scratch,{recursive:true,force:true});try{fs.rmdirSync(temp)}catch{}
 }
}
module.exports={items,valid};
if(require.main===module)main().catch(e=>{console.error(/^(Gemini |Koneksi |Periksa |Pasang |Konversi |Isi )/.test(e.message)?e.message:'Periksa berkas lokal serta konfigurasi audio, lalu jalankan ulang --resume.');process.exitCode=1});
