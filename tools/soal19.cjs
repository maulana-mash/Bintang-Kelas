// Baca paket JSON yang ditinjau editor. Hanya --apply yang menulis bank aplikasi.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const file=path.join(__dirname,'../web/js/bank19.js');
const current=fs.readFileSync(file,'utf8').match(/const bank19 = ([\s\S]*?);\s*$/);
assert(current,'Format bank lama tidak dikenali.');
const bank=JSON.parse(current[1]), args=process.argv.slice(2);
const homes='orbit laut rimba es nusantara surya prasejarah pertanian bajak robotika kerajaan transportasi laboratorium dokter arsitek koki detektif'.split(' ');
const stops='angka kata explorer sains harmoni'.split(' ');
const ids=new Set(homes.flatMap(id=>stops.flatMap(p=>Array.from({length:10},(_,g)=>'G-v19-'+id+'-'+p+'-'+g))));
const seen=new Set(), batches=new Set();
const good=(s,max)=>typeof s==='string'&&s===s.trim()&&s.length>0&&s.length<=max&&!/[<>\u0000-\u001F]/.test(s);
function check(key,rows){
 assert(ids.has(key),key);
 assert(Array.isArray(rows)&&rows.length===5,key+' wajib lima soal');
 const grade=Number(key.split('-').at(-1));
 const optN=grade>=4?4:3;
 for(const row of rows){
   assert(row&&Object.keys(row).sort().join(',')==='hint,kunci,langkah,opsi,tanya',key+' kolom');
   assert(good(row.tanya,250)&&good(row.hint,170),key+' teks');
   assert(Array.isArray(row.opsi)&&row.opsi.length===optN&&row.opsi.every(x=>good(x,100)),key+' opsi wajib '+optN);
   assert(new Set(row.opsi.map(x=>x.toLowerCase())).size===optN&&row.opsi.includes(row.kunci),key+' kunci/opsi ganda');
   assert(Array.isArray(row.langkah)&&row.langkah.length>=1&&row.langkah.length<=3&&row.langkah.every(x=>good(x,200)),key+' langkah');
   const code=row.tanya.normalize('NFKC').toLowerCase().replace(/[\s.,?!]+/g,' ').trim();
   assert(!seen.has(code),key+' pertanyaan berulang: '+row.tanya);seen.add(code);
 }
}
for(const [key,rows] of Object.entries(bank))check(key,rows);
for(const name of args.filter(x=>!x.startsWith('--'))){
 const rows=JSON.parse(fs.readFileSync(name,'utf8').replace(/^\uFEFF/,''));
 assert(Array.isArray(rows)&&rows.length===5,name+' perlu lima tujuan');
 const group=rows[0].key.split('-');const id=group[2],g=group[4];
 for(const x of rows){
   assert(Object.keys(x).sort().join(',')==='key,soal');
   assert(stops.some(p=>x.key==='G-v19-'+id+'-'+p+'-'+g),name+' campur kelas/kostum');
   assert(!Object.hasOwn(bank,x.key),'Sudah ada '+x.key);
   check(x.key,x.soal);bank[x.key]=x.soal;
 }
 batches.add(name);
}
if(args.includes('--full'))assert.equal(Object.keys(bank).length,ids.size);
if(args.includes('--apply')&&batches.size){
 fs.writeFileSync(file+'.tmp','// Hasil pemeriksaan tools/soal19.cjs\nconst bank19 = '+JSON.stringify(bank,null,2)+';\n');
 fs.renameSync(file+'.tmp',file);
}
console.log((args.includes('--apply')?'Tersimpan':'Simulasi')+' | '+Object.keys(bank).length+'/'+ids.size+' tujuan | '+seen.size+'/'+(ids.size*5)+' pertanyaan. Validasi isi tetap memerlukan peninjau.');

