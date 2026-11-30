/**
 * Content of the 3D learning rooms. Every statement restates material already researched elsewhere in the site
 * (artefacts, instruments, dishes, landmarks, modules); the sources come from those records.
 */
import { ARTIFACTS, type ModelId } from './artifacts';
import { FOODS, type FoodId } from './heritage';
import { INSTRUMENTS, type Instrument } from './instruments';
import { LANDMARKS } from './landmarks';
import { MODULES } from './modules';
import { AREA_PHOTOS, HERITAGE_PHOTOS, type MediaItem } from './media';
import type { SourceId } from './sources';

export type ExhibitModel =
  | { kind: 'artifact'; id: ModelId }
  | { kind: 'instrument'; id: Instrument['id'] }
  | { kind: 'mini'; area: string }
  | { kind: 'dish'; food: FoodId };

export interface MiniQuestion {
  q: string;
  options: string[];
  answer: number;
  why: string;
  hint: string;
}

export interface Exhibit {
  id: string;
  name: string;
  model: ExhibitModel;
  /** What it looks like, without naming it. Used as the 2D picture and for people who cannot see the scene. */
  look: string;
  info: string;
  sources: SourceId[];
  photo?: MediaItem;
  /** Mission text in the hunting game. */
  clue: string;
  /** Question of the room quiz, answered by choosing an object. */
  ask: string;
  /** Shown after a miss: where to look, without giving the answer away. */
  hint: string;
  /** Shown after a hit. */
  praise: string;
  /** The tag dragged onto this object in the matching game. */
  tag: string;
  mini: MiniQuestion;
  /** A statement to judge in the room quiz. */
  claim: { text: string; truth: boolean; why: string };
}

export type Theme = 'halaman' | 'panggung' | 'pamer' | 'pasar' | 'miniatur';

export interface Topic {
  id: string;
  title: string;
  room: string;
  intro: string;
  goals: string[];
  badge: string;
  theme: Theme;
  /** Instruction of the matching game. */
  matching: string;
  /** True when the matching tags are not the names, so names stay visible while matching. */
  namesWhileMatching: boolean;
  /** Honest limits of the models or pictures in this room. */
  note: string;
  exhibits: Exhibit[];
}

/** Rotates the options by a stable amount so the right answer is not always first. */
const mini = (q: string, options: string[], why: string, hint: string): MiniQuestion => {
  const k = q.length % options.length;
  return { q, options: options.map((_, i) => options[(i + k) % options.length]), answer: (options.length - k) % options.length, why, hint };
};

const artefact = (id: ModelId, rest: Omit<Exhibit, 'id' | 'name' | 'model' | 'info' | 'sources'> & { name?: string }): Exhibit => {
  const a = ARTIFACTS.find((x) => x.id === id)!;
  return {
    id, model: { kind: 'artifact', id }, info: `${a.history.text} ${a.significance.text}`,
    sources: [...new Set([...a.history.sources, ...a.significance.sources])], ...rest, name: rest.name ?? a.name,
  };
};

const instrument = (id: Instrument['id'], rest: Omit<Exhibit, 'id' | 'name' | 'model' | 'info' | 'sources' | 'tag'>): Exhibit => {
  const i = INSTRUMENTS.find((x) => x.id === id)!;
  return { id, name: i.name, model: { kind: 'instrument', id }, info: `${i.how} ${i.context}`, sources: i.sources, tag: i.name, ...rest };
};

const dish = (food: FoodId, rest: Omit<Exhibit, 'id' | 'name' | 'model' | 'info' | 'sources' | 'photo'>): Exhibit => ({
  id: food, name: FOODS[food].name, model: { kind: 'dish', food }, info: FOODS[food].about, sources: FOODS[food].sources, photo: HERITAGE_PHOTOS[food], ...rest,
});

const landmarkSources = (area: string): SourceId[] => [...new Set(Object.values(LANDMARKS[area].facts).flatMap((list) => list.flatMap((f) => f.sources)))].slice(0, 4);

const miniature = (area: string, rest: Omit<Exhibit, 'id' | 'name' | 'model' | 'sources' | 'photo'> & { name?: string; sources?: SourceId[] }): Exhibit => ({
  id: area, model: { kind: 'mini', area }, sources: landmarkSources(area), photo: AREA_PHOTOS[area]?.find((p) => p.relation === 'objek'), ...rest, name: rest.name ?? LANDMARKS[area].name,
});

export const TOPICS: Topic[] = [
  {
    id: 'arsitektur', title: 'Rumah Adat', room: 'Halaman Rumah Adat', theme: 'halaman', badge: 'Penjelajah Arsitektur Tradisional',
    intro: 'Empat bangunan dari komunitas yang berbeda berdiri di satu halaman. Perhatikan atap, tiang, dan ruang di bawahnya.',
    goals: ['Membedakan bentuk atap rumah Toba, Karo, dan Nias', 'Mengenali fungsi tiang dan penopang', 'Menghubungkan bangunan dengan komunitasnya'],
    matching: 'Seret nama ke bangunannya.', namesWhileMatching: false,
    note: 'Model disederhanakan dan bukan replika. Bangunan-bangunan ini tidak berada di satu tempat yang sama.',
    exhibits: [
      artefact('rumah-bolon', {
        name: 'Rumah Bolon (Batak Toba)', tag: 'Rumah Bolon (Batak Toba)',
        look: 'Rumah panggung dengan atap pelana yang melandai di tengah dan naik di kedua ujung.',
        clue: 'Cari rumah yang bubungan atapnya melengkung seperti pelana.', ask: 'Rumah mana yang dikenal sebagai rumah panggung Batak Toba?',
        hint: 'Perhatikan garis bubungan paling atas: mana yang melandai di tengah lalu naik ke kedua ujung?',
        praise: 'Bubungan yang melandai di tengah dan ujung atap yang menjorok adalah ciri arsitektur Batak Toba yang dikenal.',
        mini: mini('Apa yang mengangkat lantai hunian rumah ini?', ['Tiang kayu', 'Gundukan tanah', 'Dinding batu'], 'Lantai hunian ditinggikan dari tanah dengan tiang kayu.', 'Lihat ruang kosong di bawah lantai.'),
        claim: { text: 'Bubungan atap rumah ini rata dari ujung ke ujung.', truth: false, why: 'Bubungannya melengkung: melandai di tengah dan naik ke kedua ujung.' },
      }),
      artefact('siwaluh-jabu', {
        name: 'Siwaluh Jabu (Karo)', tag: 'Siwaluh Jabu (Karo)',
        look: 'Rumah besar berteras dengan atap tinggi yang bersusun beberapa lapis.',
        clue: 'Cari rumah besar yang atapnya bersusun berlapis.', ask: 'Rumah mana yang secara tradisi dihuni bersama oleh delapan rumah tangga?',
        hint: 'Cari atap yang terlihat bertingkat, dengan teras di depan pintunya.',
        praise: 'Secara tradisi, delapan rumah tangga berbagi siwaluh jabu pada tempat yang ditentukan adat.',
        mini: mini('Menurut kajian tahun 2020 di Lingga, bagaimana penempatan delapan rumah tangga itu sekarang?', ['Sudah tidak dijalankan', 'Masih berlaku di semua rumah', 'Baru mulai diterapkan'], 'Kajian itu menemukan penempatan menurut adat sudah tidak dijalankan di Lingga.', 'Adat bisa berubah mengikuti zaman.'),
        claim: { text: 'Rumah ini dari awal dirancang hanya untuk satu keluarga kecil.', truth: false, why: 'Secara tradisi beberapa rumah tangga tinggal di bawah satu atap.' },
      }),
      artefact('omo-sebua', {
        name: 'Omo Sebua (Nias)', tag: 'Omo Sebua (Nias)',
        look: 'Rumah dengan atap sangat tinggi dan curam, di atas tiang besar dan kayu penopang menyilang.',
        clue: 'Cari rumah pemimpin dengan atap paling tinggi dan curam.', ask: 'Bangunan mana yang merupakan rumah besar para pemimpin di Nias?',
        hint: 'Bandingkan tinggi atap, lalu lihat kayu miring yang menyilang di antara tiang.',
        praise: 'Omo sebua adalah rumah besar para pemimpin, dengan atap curam di atas tiang kayu yang sangat besar.',
        mini: mini('Apa gunanya kayu miring yang menyilang di antara tiang?', ['Membantu bangunan merespons guncangan', 'Menjadi tangga masuk', 'Menjemur hasil panen'], 'Kayu tegak dan miring bekerja bersama sehingga bangunan dapat merespons guncangan.', 'Pikirkan apa yang terjadi saat tanah bergoyang.'),
        claim: { text: 'Struktur kayu rumah ini disambung tanpa mengandalkan paku.', truth: true, why: 'Tiang kayu keras yang berat dan bagian strukturnya disambung tanpa mengandalkan paku.' },
      }),
      miniature('mandailing-natal', {
        sources: MODULES.find((m) => m.id === 'architecture')!.sources,
        name: 'Bagas Godang (Mandailing)', tag: 'Bagas Godang (Mandailing)',
        info: 'Bagas Godang adalah rumah raja adat Mandailing. Di kampung Mandailing, rumah raja, balai terbuka, dan halaman punya peran sosial yang berbeda.',
        look: 'Kompleks kecil: rumah besar bersama balai terbuka dan deretan gendang di halaman.',
        clue: 'Cari rumah raja adat yang punya balai dan gendang di dekatnya.', ask: 'Mana yang memperlihatkan rumah raja adat Mandailing?',
        hint: 'Yang ini bukan hanya satu rumah. Cari bangunan lain dan gendang di sekitarnya.',
        praise: 'Rumah raja, balai terbuka, dan halaman bersama-sama membentuk ruang sosial kampung Mandailing.',
        mini: mini('Di kampung Mandailing, bagaimana peran rumah raja, balai, dan halaman?', ['Masing-masing punya peran sosial berbeda', 'Semuanya hanya gudang', 'Fungsinya persis sama'], 'Ketiganya punya peran sosial yang berbeda.', 'Ruang yang berbeda dipakai untuk urusan yang berbeda.'),
        claim: { text: 'Bagas Godang adalah rumah raja adat.', truth: true, why: 'Bagas Godang dikenal sebagai rumah raja adat Mandailing.' },
      }),
    ],
  },
  {
    id: 'bunyi', title: 'Alat Musik', room: 'Panggung Bunyi', theme: 'panggung', badge: 'Penjelajah Alat Musik Budaya',
    intro: 'Enam alat musik dari Toba, Mandailing, Simalungun, dan Nias. Ketuk bagiannya untuk membunyikan.',
    goals: ['Mengenali bentuk tiap alat', 'Membedakan cara memainkan: dipukul atau dipetik', 'Menghubungkan alat dengan komunitasnya'],
    matching: 'Seret nama ke alat musiknya.', namesWhileMatching: false,
    note: 'Bunyi disintesis komputer, bukan rekaman alat asli. Nada dan ukuran model bersifat ilustratif.',
    exhibits: [
      instrument('gordang', {
        look: 'Deretan sembilan gendang bertingkat ukuran di atas rak miring.',
        clue: 'Cari ansambel sembilan gendang.', ask: 'Alat mana yang berasal dari Mandailing dan terdiri atas sembilan gendang?',
        hint: 'Hitung gendangnya. Ukurannya bertingkat.', praise: 'Gordang Sambilan: sembilan gendang bertingkat dari Mandailing, dengan penggunaan yang diatur adat.',
        mini: mini('Apa pengaruh ukuran gendang terhadap nadanya?', ['Makin besar, makin rendah', 'Makin besar, makin tinggi', 'Ukuran tidak berpengaruh'], 'Makin besar gendang, makin rendah nadanya.', 'Ketuk gendang kecil lalu gendang besar.'),
        claim: { text: 'Dahulu Gordang Sambilan hanya dimainkan pada acara sakral.', truth: true, why: 'Kini juga terdengar pada pernikahan, penyambutan tamu, dan hari besar, tetap diatur adat.' },
      }),
      instrument('taganing', {
        look: 'Lima gendang berbeda ukuran yang tergantung berderet.',
        clue: 'Cari rangkaian lima gendang yang bisa membawakan melodi.', ask: 'Alat mana yang membawa melodi dan memberi aba-aba dalam ansambel gondang Toba?',
        hint: 'Cari gendang juga, tetapi jumlahnya lima.', praise: 'Taganing membawa melodi dan memberi aba-aba kepada pemusik lain.',
        mini: mini('Dengan apa taganing dipukul?', ['Dua stik (palu-palu)', 'Bilah bambu panjang', 'Telapak kaki'], 'Kulit gendang dipukul dengan dua stik.', 'Namanya palu-palu.'),
        claim: { text: 'Taganing hanya menjaga ketukan dan tidak pernah membawakan melodi.', truth: false, why: 'Berbeda dari gordang, taganing justru membawa melodi.' },
      }),
      instrument('garantung', {
        look: 'Bilah-bilah kayu berderet di atas kotak, dengan sebuah tangkai di ujungnya.',
        clue: 'Cari xilofon kayu.', ask: 'Alat mana yang bernada dari bilah kayu?',
        hint: 'Cari yang bilahnya terbuat dari kayu, bukan kulit atau logam.', praise: 'Garantung adalah xilofon kayu yang dikenal di Batak Toba dan Simalungun.',
        mini: mini('Selain bilah, bagian apa yang juga dipukul saat memainkan garantung?', ['Tangkainya', 'Kaki raknya', 'Lantai di bawahnya'], 'Tangan kiri juga memukul tangkai untuk bunyi pendek pengisi ritme.', 'Lihat bagian yang menonjol di ujung kotak.'),
        claim: { text: 'Garantung termasuk alat musik petik.', truth: false, why: 'Bilah kayunya dipukul dengan dua pemukul.' },
      }),
      instrument('hasapi', {
        look: 'Alat berleher panjang dengan dua senar.',
        clue: 'Cari alat musik yang dipetik.', ask: 'Alat mana yang bunyinya lahir dari dua senar yang dipetik?',
        hint: 'Cari yang punya senar.', praise: 'Hasapi adalah lute petik dua senar, instrumen utama ansambel gondang hasapi.',
        mini: mini('Berapa jumlah senar hasapi?', ['Dua', 'Empat', 'Enam'], 'Hasapi punya dua senar.', 'Hitung senar pada model.'),
        claim: { text: 'Hasapi ende membawa melodi, sedangkan hasapi doal menjaga ritme.', truth: true, why: 'Hasapi doal sedikit lebih besar dan menjaga ritme.' },
      }),
      instrument('aramba', {
        look: 'Satu gong besar bertonjolan yang digantung pada palang.',
        clue: 'Cari gong gantung dari Nias.', ask: 'Alat mana yang berupa gong dan juga dipakai sebagai alat komunikasi di Nias?',
        hint: 'Cari benda logam bundar yang tergantung.', praise: 'Aramba dipakai untuk komunikasi dan mengiringi kegiatan seperti pesta dan pernikahan.',
        mini: mini('Bagian mana yang umumnya dipukul?', ['Tonjolan di tengah', 'Tali gantungnya', 'Tiang rangkanya'], 'Umumnya tonjolan tengah; bagian sisi menghasilkan bunyi lain.', 'Coba ketuk dua tempat dan dengarkan bedanya.'),
        claim: { text: 'Asal-usul aramba sudah disepakati semua sumber.', truth: false, why: 'Asal-usulnya masih diperdebatkan.' },
      }),
      instrument('gondra', {
        look: 'Gendang besar berbentuk tong yang digantung setinggi badan pada tiang.',
        clue: 'Cari gendang dua sisi yang digantung pada tiang tinggi.', ask: 'Alat mana yang dipukul dengan dua bilah bambu tipis bernama bözibözi?',
        hint: 'Cari satu gendang besar yang tergantung.', praise: 'Göndra dipukul dengan bözibözi göndra dan mengiringi aramba, antara lain pada pesta owasa.',
        mini: mini('Bagaimana posisi pemain göndra?', ['Berdiri, karena gendang digantung tinggi', 'Berbaring di bawahnya', 'Duduk memangkunya'], 'Gendang digantung sekitar setinggi badan sehingga pemain memukul sambil berdiri.', 'Perhatikan tinggi tiangnya.'),
        claim: { text: 'Göndra biasanya mengiringi aramba.', truth: true, why: 'Keduanya dimainkan bersama, antara lain pada pesta owasa dan pernikahan.' },
      }),
    ],
  },
  {
    id: 'pamer', title: 'Benda Budaya', room: 'Ruang Pamer Benda', theme: 'pamer', badge: 'Detektif Warisan',
    intro: 'Empat benda di ruang pamer, masing-masing dengan cara pakai dan cerita yang berbeda.',
    goals: ['Mengenali benda dari bentuknya', 'Memahami konteks pemakaiannya', 'Membedakan fakta dari rancangan model'],
    matching: 'Seret nama ke bendanya.', namesWhileMatching: false,
    note: 'Pola kain dan ornamen pada model adalah rancangan sendiri, bukan salinan motif asli.',
    exhibits: [
      artefact('ulos', {
        name: 'Kain ulos', tag: 'Kain ulos',
        look: 'Selembar kain bergaris yang dibentang, berumbai di kedua tepinya.',
        clue: 'Cari kain tenun.', ask: 'Benda mana yang pemberiannya dapat mengungkapkan berkat dan kasih sayang?',
        hint: 'Cari benda yang lentur dan berumbai.', praise: 'Memberikan ulos dapat mengungkapkan berkat dan kasih sayang dalam hubungan kekerabatan.',
        mini: mini('Apa yang terjadi dengan kerajinan menenun ulos sekarang?', ['Masih dikerjakan di kawasan Toba', 'Sudah punah', 'Digantikan sepenuhnya oleh cetakan'], 'Menenun ulos masih menjadi kerajinan yang hidup di kawasan Toba.', 'Kerajinan ini belum hilang.'),
        claim: { text: 'Garis pada model ini adalah salinan satu jenis ulos tertentu.', truth: false, why: 'Garisnya rancangan sendiri. Nama dan rancangan ulos asli sebaiknya dipelajari dari penenun.' },
      }),
      artefact('sigale-gale', {
        name: 'Boneka Sigale-gale', tag: 'Boneka Sigale-gale',
        look: 'Sosok kayu menyerupai manusia yang berdiri di atas peti.',
        clue: 'Cari boneka kayu dari Samosir.', ask: 'Benda mana yang dikaitkan dengan upacara kematian bagi orang terpandang yang meninggal tanpa keturunan?',
        hint: 'Cari sosok yang menyerupai manusia.', praise: 'Sigale-gale terkait dengan upacara papurpur sapata. Latar ini patut dihormati saat ditampilkan.',
        mini: mini('Apa nama upacara yang dikaitkan dengan Sigale-gale?', ['Papurpur sapata', 'Kerja tahun', 'Famahar'], 'Sumber mengaitkannya dengan upacara kematian papurpur sapata.', 'Namanya terdiri atas dua kata.'),
        claim: { text: 'Sejak awal Sigale-gale dibuat hanya sebagai hiburan wisata.', truth: false, why: 'Latarnya upacara kematian. Baru belakangan dikenal luas oleh wisatawan.' },
      }),
      artefact('gorga', {
        name: 'Panel ornamen', tag: 'Panel ornamen',
        look: 'Panel persegi dengan bentuk geometris merah, putih, dan hitam.',
        clue: 'Cari panel dengan tiga warna.', ask: 'Benda mana yang memakai tiga warna yang lazim dikaitkan dengan gorga?',
        hint: 'Cari bidang datar berhias.', praise: 'Merah, putih, dan hitam lazim dikaitkan dengan gorga Batak Toba.',
        mini: mini('Mengapa panel ini tidak meniru motif gorga asli?', ['Agar tidak mengarang motif lalu memberinya makna', 'Karena gorga tidak punya motif', 'Karena warnanya dilarang'], 'Meniru motif lalu memberinya makna tanpa sumber akan menyesatkan.', 'Pikirkan soal kejujuran informasi.'),
        claim: { text: 'Setiap motif pada panel model ini punya makna adat yang pasti.', truth: false, why: 'Panel ini rancangan sendiri dan tidak mengklaim makna simbolis apa pun.' },
      }),
      artefact('hombo-batu', {
        name: 'Susunan lompat batu', tag: 'Susunan lompat batu',
        look: 'Tumpukan blok batu yang tinggi dan menyempit ke atas.',
        clue: 'Cari susunan batu untuk fahombo.', ask: 'Benda mana yang dilompati dalam fahombo di Nias Selatan?',
        hint: 'Cari susunan yang terbuat dari batu.', praise: 'Kini lompat batu menjadi peragaan budaya dan simbol Nias Selatan.',
        mini: mini('Sejumlah keterangan mengaitkan lompat batu dengan apa di masa lalu?', ['Latihan pada masa pertikaian antarkampung', 'Cara menyeberangi sungai', 'Mengukur hasil panen'], 'Keterangan itu mengaitkannya dengan latihan pada masa pertikaian antarkampung.', 'Latihan ketangkasan untuk masa yang genting.'),
        claim: { text: 'Angka tinggi susunan batu sama persis di semua sumber.', truth: false, why: 'Disebut sekitar dua meter atau lebih; angkanya beragam.' },
      }),
    ],
  },
  {
    id: 'kuliner', title: 'Kuliner', room: 'Pasar Rasa', theme: 'pasar', badge: 'Penjelajah Kuliner',
    intro: 'Enam lapak dengan sajian dari komunitas dan daerah yang berbeda. Foto di tiap lapak adalah foto asli dengan kreditnya.',
    goals: ['Mengenali sajian dari tampilannya', 'Mengetahui bahan atau cara pembuatan yang khas', 'Menghubungkan sajian dengan konteks yang disebut sumber'],
    matching: 'Seret daerah atau komunitas ke sajiannya.', namesWhileMatching: true,
    note: 'Pasangan daerah menunjuk konteks yang disebut sumber. Banyak sajian juga dikenal dan dibuat di luar daerah itu.',
    exhibits: [
      dish('arsik', {
        look: 'Ikan utuh berbumbu kuning.', clue: 'Cari masakan ikan berbumbu kuning.', ask: 'Sajian mana yang dimasak sampai kuahnya hampir habis dari ikan berbumbu kuning?',
        hint: 'Cari lapak yang menyajikan ikan.', praise: 'Arsik: ikan berbumbu kuning yang dimasak sampai hampir kering.', tag: 'Lekat dengan kawasan Danau Toba',
        mini: mini('Pada arsik ikan mas, bagaimana sisik ikannya?', ['Dibiarkan', 'Selalu dibuang', 'Digoreng terpisah'], 'Sisik ikan mas dibiarkan.', 'Bahan utamanya diberi catatan khusus.'),
        claim: { text: 'Andaliman termasuk bumbu arsik.', truth: true, why: 'Andaliman, asam cikala, lengkuas, dan serai disebut sebagai bumbunya.' },
      }),
      dish('cimpa', {
        look: 'Penganan dalam bungkusan daun.', clue: 'Cari penganan ketan berisi kelapa dan gula aren.', ask: 'Penganan Karo mana yang berisi kelapa dan gula aren dalam daun pisang?',
        hint: 'Cari yang terbungkus daun dan manis isinya.', praise: 'Cimpa: ketan berisi kelapa dan gula aren, umumnya dikukus dalam daun pisang.', tag: 'Karo',
        mini: mini('Bagaimana cimpa umumnya dimatangkan?', ['Dikukus', 'Digoreng', 'Dipanggang di bara'], 'Umumnya dikukus dalam daun pisang.', 'Langkah terakhirnya memakai uap.'),
        claim: { text: 'Isian cimpa memakai gula aren.', truth: true, why: 'Isiannya kelapa dan gula aren.' },
      }),
      dish('pelleng', {
        look: 'Nasi kuning disajikan dengan ayam.', clue: 'Cari nasi kuning pedas dari Pakpak.', ask: 'Sajian mana yang berupa nasi kuning pedas dengan ayam kampung?',
        hint: 'Cari warna kuning pada nasinya.', praise: 'Pelleng adalah nasi kuning pedas dengan ayam kampung berbumbu, khas Pakpak.', tag: 'Pakpak',
        mini: mini('Bahan apa yang memberi warna kuning pada pelleng?', ['Kunyit', 'Kopi', 'Gula merah'], 'Kunyit termasuk bahan utamanya.', 'Rimpang yang biasa mewarnai nasi kuning.'),
        claim: { text: 'Pelleng adalah minuman manis.', truth: false, why: 'Pelleng adalah sajian nasi dengan ayam.' },
      }),
      dish('bika', {
        look: 'Potongan kue kuning yang berongga.', clue: 'Cari kue kuning berongga.', ask: 'Kue mana yang kuning berongga dan terbuat dari tapioka, telur, gula, serta santan?',
        hint: 'Cari kue yang bagian dalamnya berpori.', praise: 'Bika Ambon: kue kuning berongga dari tapioka, telur, gula, dan santan.', tag: 'Kota Medan',
        mini: mini('Tepung apa yang dipakai?', ['Tapioka', 'Tepung terigu saja', 'Tepung jagung'], 'Bahannya tepung tapioka.', 'Tepung dari singkong.'),
        claim: { text: 'Meski bernama “Ambon”, kue ini dikenal sebagai sajian khas Kota Medan.', truth: true, why: 'Di situs ini Bika Ambon tercatat sebagai sajian Kota Medan.' },
      }),
      dish('buburPedas', {
        look: 'Semangkuk bubur kental penuh rempah.', clue: 'Cari bubur dengan banyak rempah dan sayuran.', ask: 'Sajian mana yang berupa bubur beras sangrai dengan banyak rempah?',
        hint: 'Cari yang bertekstur bubur.', praise: 'Bubur pedas dibuat dari beras sangrai dan kelapa dengan banyak rempah dan sayuran.', tag: 'Melayu Langkat dan Deli',
        mini: mini('Apakah rasa bubur pedas selalu sangat pedas?', ['Tidak selalu', 'Selalu sangat pedas', 'Selalu manis'], 'Meski bernama pedas, rasanya tidak selalu menyengat.', 'Nama belum tentu menggambarkan rasa.'),
        claim: { text: 'Bubur pedas memakai beras sangrai.', truth: true, why: 'Beras sangrai dan kelapa menjadi dasarnya.' },
      }),
      dish('tapaiBatuBara', {
        look: 'Deretan ruas bambu dimasak di dekat bara.', clue: 'Cari sajian Pesta Tapai.', ask: 'Sajian mana yang dijajakan di tepi jalan menjelang Ramadan di Batu Bara?',
        hint: 'Cari bambu dan bara api.', praise: 'Pada Pesta Tapai, tapai ketan, tapai ubi, dan lemang dijajakan menjelang Ramadan.', tag: 'Melayu Batu Bara',
        mini: mini('Kapan sajian ini ramai dijajakan?', ['Menjelang Ramadan', 'Hanya saat panen kopi', 'Setiap tengah malam'], 'Dijajakan di tepi jalan menjelang Ramadan.', 'Berkaitan dengan kalender ibadah.'),
        claim: { text: 'Lemang pada sajian ini memakai santan.', truth: true, why: 'Santan dipakai untuk lemang.' },
      }),
    ],
  },
  {
    id: 'lanskap', title: 'Landmark dan Wilayah', room: 'Meja Miniatur Wilayah', theme: 'miniatur', badge: 'Penjelajah Lanskap Budaya',
    intro: 'Enam miniatur landmark dari enam wilayah. Amati bentuknya, lalu tempatkan pada wilayah yang benar.',
    goals: ['Mengenali landmark dari bentuknya', 'Menghubungkan landmark dengan wilayah', 'Mengetahui jenis dan latar tiap landmark'],
    matching: 'Seret nama wilayah ke miniaturnya.', namesWhileMatching: true,
    note: 'Miniatur adalah penggambaran sederhana, bukan model berskala.',
    exhibits: [
      miniature('kota-medan', {
        tag: 'Kota Medan', info: 'Istana Maimun adalah istana Kesultanan Deli di pusat Kota Medan.',
        look: 'Miniatur istana berwarna cerah dengan bagian tengah yang menonjol.', clue: 'Cari istana Kesultanan Deli.', ask: 'Miniatur mana yang menggambarkan istana Kesultanan Deli?',
        hint: 'Cari bangunan istana, bukan candi atau pasar.', praise: 'Istana Maimun: istana Kesultanan Deli di pusat Kota Medan.',
        mini: mini('Kesultanan mana yang terkait dengan Istana Maimun?', ['Deli', 'Asahan', 'Serdang'], 'Istana Maimun adalah istana Kesultanan Deli.', 'Namanya sama dengan nama kuno kawasan Medan.'),
        claim: { text: 'Istana Maimun berada di pusat Kota Medan.', truth: true, why: 'Letaknya di pusat ibu kota provinsi.' },
      }),
      miniature('padang-lawas-utara', {
        tag: 'Padang Lawas Utara', info: 'Candi Bahal (Biaro Portibi) adalah kompleks candi bata Buddha Vajrayana.',
        look: 'Miniatur bangunan bata bertingkat dengan puncak.', clue: 'Cari kompleks candi bata.', ask: 'Miniatur mana yang menggambarkan candi bata Buddha Vajrayana?',
        hint: 'Perhatikan warna bata merah dan bentuk bertingkat.', praise: 'Candi Bahal adalah kompleks candi bata Buddha Vajrayana.',
        mini: mini('Terbuat dari apa candi ini?', ['Bata', 'Kayu', 'Besi'], 'Candi Bahal adalah kompleks candi bata.', 'Lihat warnanya.'),
        claim: { text: 'Candi Bahal adalah peninggalan bercorak Buddha.', truth: true, why: 'Coraknya Buddha Vajrayana.' },
      }),
      miniature('langkat', {
        tag: 'Langkat', info: 'Masjid Azizi di Tanjung Pura adalah masjid warisan Kesultanan Langkat.',
        look: 'Miniatur rumah ibadah berkubah.', clue: 'Cari masjid warisan Kesultanan Langkat.', ask: 'Miniatur mana yang menggambarkan masjid di Tanjung Pura?',
        hint: 'Cari kubah.', praise: 'Masjid Azizi adalah warisan Kesultanan Langkat di Tanjung Pura.',
        mini: mini('Di kota mana Masjid Azizi berada?', ['Tanjung Pura', 'Balige', 'Barus'], 'Masjid Azizi berada di Tanjung Pura.', 'Namanya dua kata.'),
        claim: { text: 'Masjid Azizi merupakan warisan Kesultanan Deli.', truth: false, why: 'Masjid ini warisan Kesultanan Langkat.' },
      }),
      miniature('toba', {
        tag: 'Toba', info: 'Onan Balerong adalah los pasar berornamen khas di Balige, ibu kota Kabupaten Toba.',
        look: 'Miniatur deretan los beratap khas.', clue: 'Cari los pasar di Balige.', ask: 'Miniatur mana yang menggambarkan los pasar berornamen di Balige?',
        hint: 'Cari beberapa atap serupa yang berderet.', praise: 'Onan Balerong adalah los pasar berornamen khas di Balige.',
        mini: mini('Apa fungsi bangunan Onan Balerong?', ['Los pasar', 'Rumah ibadah', 'Benteng'], 'Onan Balerong adalah los pasar.', '“Onan” berkaitan dengan tempat berdagang.'),
        claim: { text: 'Balige berada di tepi selatan Danau Toba.', truth: true, why: 'Kabupaten Toba berada di tepi selatan danau dan beribu kota Balige.' },
      }),
      miniature('tapanuli-tengah', {
        tag: 'Tapanuli Tengah', info: 'Kompleks Makam Mahligai adalah makam tua di perbukitan Barus, kota pelabuhan tua di pesisir barat.',
        look: 'Miniatur nisan-nisan tua di atas bukit.', clue: 'Cari kompleks makam tua di Barus.', ask: 'Miniatur mana yang menggambarkan makam tua di perbukitan Barus?',
        hint: 'Cari deretan nisan di tanah yang meninggi.', praise: 'Makam Mahligai berada di perbukitan Barus, kota pelabuhan tua.',
        mini: mini('Dikenal sebagai kota apakah Barus?', ['Kota pelabuhan tua', 'Kota tambang batu bara', 'Ibu kota provinsi'], 'Barus adalah kota pelabuhan tua.', 'Letaknya di pesisir.'),
        claim: { text: 'Barus terletak di pesisir timur Sumatera Utara.', truth: false, why: 'Barus berada di pesisir barat.' },
      }),
      miniature('dairi', {
        tag: 'Dairi', info: 'Kopi Sidikalang berasal dari dataran tinggi Dairi. Namanya dikenal luas.',
        look: 'Miniatur yang bertema tanaman dan hasil kopi.', clue: 'Cari miniatur bertema kopi.', ask: 'Miniatur mana yang mewakili kopi dari Sidikalang?',
        hint: 'Cari tanaman, bukan bangunan bersejarah.', praise: 'Kopi Sidikalang berasal dari dataran tinggi Dairi.',
        mini: mini('Kopi Sidikalang terutama dikenal lewat jenis apa?', ['Robusta', 'Liberika', 'Excelsa'], 'Terutama dikenal lewat robustanya; arabika juga ditanam.', 'Salah satu dari dua jenis kopi paling umum.'),
        claim: { text: 'Sidikalang berada di dataran tinggi barat Danau Toba.', truth: true, why: 'Dairi berada di dataran tinggi barat danau, beribu kota Sidikalang.' },
      }),
    ],
  },
];

export const topicById = (id: string | null) => TOPICS.find((t) => t.id === id);

/** One extra question per room that works differently from picking or judging. */
export const SPECIAL: Record<string, { kind: 'order'; q: string; steps: string[]; why: string } | { kind: 'sound'; targets: string[]; q: string }> = {
  kuliner: { kind: 'order', q: 'Urutkan garis besar memasak arsik.', steps: FOODS.arsik.steps!, why: 'Bumbu dihaluskan, dilumurkan dan didiamkan, lalu dimasak pelan sampai kuahnya hampir habis.' },
  bunyi: { kind: 'sound', targets: ['aramba', 'garantung', 'hasapi'], q: 'Dengarkan bunyinya, lalu ketuk alat yang menurutmu memainkannya.' },
};
