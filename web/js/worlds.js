import { wallet, skinId } from './wallet.js';
import { planets } from './expeditions.js';
import { houses } from './nusantara.js';
import { NEW_WORLDS } from './koko_data.js';

// Peta berubah menurut kostum. ID tujuan tetap sama sehingga rapor lama masih bisa dibuka.
const scenery = {
  orbit: { noun: 'Planet', name: 'Galaksi', icon: 'orbit' },
  laut: {
    noun: 'Karang',
    name: 'Laut',
    icon: 'waves',
    stories: [
      'Hitung mutiara dan tentukan jalur kapal selam Koko.',
      'Baca pesan dalam botol di antara terumbu karang.',
      'Gunakan bahasa Inggris untuk memandu kapal selam kuning.',
      'Cari tahu rahasia alam di laboratorium bawah laut.',
      'Bantu para penyelam bekerja sama menjaga terumbu karang.',
    ],
  },
  rimba: {
    noun: 'Pohon',
    name: 'Rimba',
    icon: 'pine',
    stories: [
      'Hitung biji dan susun pola daun bersama Koko.',
      'Temukan cerita baru di antara dahan perpustakaan rimba.',
      'Gunakan bahasa Inggris untuk memandu penerbangan di atas hutan.',
      'Selidiki alam di bawah rindangnya pohon ungu.',
      'Ajak teman merawat rumah bersama di tengah rimba.',
    ],
  },
  es: {
    noun: 'Igloo',
    name: 'Es',
    icon: 'snow',
    stories: [
      'Hitung balok salju untuk membangun igloo bersama Koko.',
      'Baca pesan yang tersimpan di perpustakaan salju.',
      'Bantu pilot menyampaikan pesan dalam bahasa Inggris.',
      'Cari tahu cara kerja alam di laboratorium es.',
      'Bekerja sama menyiapkan tempat berteduh bagi tim ekspedisi.',
    ],
  },
  surya: {
    noun: 'Bintang',
    name: 'Surya',
    icon: 'sun',
    stories: [
      'Pecahkan teka-teki angka di istana emas Koko.',
      'Baca kisah yang tersimpan di halaman buku zamrud.',
      'Kirim pesan dalam bahasa Inggris kepada penjelajah langit.',
      'Lakukan penyelidikan dari menara Bintang Sains.',
      'Bantu warga Istana Senja mengambil keputusan yang adil.',
    ],
  },
  nusantara: { noun: 'Rumah adat', name: 'Nusantara', icon: 'house' },
};

const totalFinds200=()=>NEW_WORLDS.reduce((v,w)=>v+w.stops.filter(p=>p.temuan).length,0);
const totalStops200=()=>looks.reduce((v,l)=>v+journey(l.id).stops.length,0);
export function journey(id = wallet().active.id) {
  const newWorld = NEW_WORLDS.find((w) => w.id === id);
  if (newWorld) {
    const stops = newWorld.stops.map((s, i) => ({
      ...planets[i],
      ...s,
      id: s.id,
      title: s.judul,
      short: s.judul,
      art: s.aset.replace(/\.webp$/, ''),
      route: `ekspedisi/${newWorld.id}/${i}`,
      story: s.misi,
      discipline: s.mapel,
      temuan: s.temuan,
      latihan: s.latihan,
    }));
    return {
      id: newWorld.id,
      name: newWorld.name,
      noun: newWorld.wilayah,
      word: newWorld.wilayah.toLowerCase(),
      icon: newWorld.icon,
      culture: false,
      isExpedition: true,
      meta: newWorld,
      stops,
      heading: upgradeWorlds.some(w=>w.id===id)?'Koko di':newWorld.name,
      highlight: newWorld.wilayah,
    };
  }
  const theme = scenery[id] || scenery.orbit,
    culture = id === 'nusantara';
  const stops = planets.map((p, i) => {
    const house = culture ? houses[p.id] : null;
    return {
      ...p,
      house,
      title: house?.name || theme.noun + ' ' + p.name,
      short: house?.short || p.name,
      art: (id === 'orbit' ? 'dunia' : id) + '-' + p.id,
      route: (culture ? 'adat/' : 'planet/') + p.id,
      story: house?.story || theme.stories?.[i] || p.story,
      discipline: culture
        ? ['Matematika', 'Bahasa Indonesia', 'Bahasa Inggris', 'Sains', 'Pancasila'][i]
        : p.subject,
    };
  });
  return {
    ...theme,
    id: id in scenery ? id : 'orbit',
    culture,
    isExpedition: false,
    stops,
    word: theme.noun.toLowerCase(),
    heading: culture ? 'Koko Menjelajah' : 'Petualangan',
    highlight: culture ? 'Nusantara' : theme.name + ' Koko',
  };
}

// Semua pintasan peta mengikuti kostum yang dipakai, termasuk varian Nusantara.
export function mapNavigation() {
  const world = journey();
  const skin = skinId(world);
  const icons = { nusantara: 'map-joglo', batik: 'map-kawung', laboratorium: 'map-atom' };
  const compact = { prasejarah: 'Purba', pertanian: 'Tani', transportasi: 'Kereta', laboratorium: 'Sains' };
  const name = skin === 'batik' ? 'Batik' : world.name;
  return { name, icon: icons[skin] || world.icon, short: compact[skin] || name };
}

// Tautan dari rapor selalu membuka jenis materi yang menghasilkan nilai itu.
export function lessonWorld(culture) {
  const id = wallet().active.id;
  if (culture) return journey('nusantara');
  if (id === 'nusantara' || NEW_WORLDS.some((w) => w.id === id)) return journey('orbit');
  return journey(id);
}

export function scoreTitle(href, title) {
  const m = /^(misi|jelajah)\/([a-z]+)\/[012]\/[0-9]$/.exec(href);
  if (!m || !title?.includes(' · ')) return title;
  const p = lessonWorld(m[1] === 'jelajah').stops.find((x) => x.id === m[2]);
  return p ? p.title + title.slice(title.indexOf(' · ')) : title;
}
