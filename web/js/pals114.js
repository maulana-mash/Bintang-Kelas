// Local rig. Separate appendages rotate about attachment points in the 160 x 160 view.
const palVoices={
 orbit:[.93,.99,'Satelit pemandu','Hitung mundur bersamaku. Tiga, dua, satu!'],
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
for(const w of upgradeWorlds)palVoices[w.id]=[.94,1,w.buddySpecies,w.pengantar];
function palRead(id,line){
 const clip=voices200.companions17.find(p=>p.id===id)?.lines.find(v=>v.teks===line);
 return narrate200(line,clip?.file,palVoices[id][0]);
}
function palRig(kind,mood='idle'){
 return `<span class="palRig pal-${kind}" data-mood="${mood}" aria-hidden="true">${img(buddy({id:kind}),'palPhoto200')}</span>`;
}
function palMood(box,mood){
 const svg=$('.palRig',box);
 if(svg)svg.dataset.mood=mood;
}

