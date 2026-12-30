const fs=require('node:fs'),path=require('node:path');
function listAssets(dir) {
 return fs.readdirSync(dir,{recursive:true,withFileTypes:true}).filter(e=>e.isFile())
  .map(e=>path.relative(dir,path.join(e.parentPath,e.name)).replaceAll('\\','/')).sort();
}
function data200(){
 const dir=path.join(__dirname,'../web/assets/voice');
 const files=fs.existsSync(dir)?fs.readdirSync(dir).filter(x=>x.endsWith('.m4a')):[];
 const lines=Object.fromEntries(files.map(f=>f.replace(/^piper-/,'')).map(n=>[n,files.includes(n)?n:'piper-'+n]));
 const data={
  upgradeWorlds:require('../materi-v117/dunia-baru-v117.json').worlds,
  detectiveCases:require('../materi-v117/kasus-detektif-v117.json'),
  voices200:require('../materi-v117/naskah-suara-v117.json'),
  labPlan:require('../materi-v117/rencana-lab-berjenjang-v117.json'),
  voiceFiles200:lines,
 };
 return Object.entries(data).map(([n,v])=>'const '+n+'='+JSON.stringify(v)+';\n').join('');
}
module.exports={listAssets,data200};
