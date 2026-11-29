/** Highlands and the Lake Toba ring. */
import { place, topic, type Enrichment } from './types';

export const HIGHLAND: Record<string, Enrichment> = {
  dairi: {
    identity: 'Dataran tinggi kopi dengan satu-satunya tepian Danau Toba milik kabupaten di Silahisabungan; tanah asal komunitas Pakpak.',
    terrain: ['Pegunungan Bukit Barisan', 'Kebun kopi dataran tinggi', 'Tepi Danau Toba di Silahisabungan'],
    places: [
      place('Taman Wisata Iman', 'Wisata religi', 'Bukit Sitinjo, sekitar 10 km dari Sidikalang', 'Kawasan perbukitan sekitar 13 hektare di tanah ulayat marga Kudadiri, berisi rumah ibadah agama-agama resmi, permukiman, sungai, dan hutan pinus. Gagasannya dari Bupati M.P. Tumanggor lewat dialog dengan tokoh agama.', 'Dirancang sebagai ruang saling mengenal antarumat.', ['xTwi', 'sTwiGrid']),
      place('Silahisabungan (Tao Silalahi)', 'Tepi danau', 'Kecamatan Silahisabungan', 'Satu-satunya kecamatan Dairi di tepi Danau Toba. Warganya antara lain bertani bawang merah, padi, dan mangga, menangkap ikan, dan memelihara ikan.', 'Daerah asal marga-marga keturunan Silahisabungan; mayoritas warganya Batak Toba.', ['xSilahisabungan'], 'dairi/silahisabungan'),
      place('Kebun kopi Sidikalang', 'Lanskap pertanian', 'Sekitar Sidikalang', 'Kopi ditanam di dataran tinggi sekitar 1.500 mdpl. Data BPS yang dikutip mencatat sekitar 13.190 hektare kebun kopi pada 2020.', 'Sumber nama daerah yang paling dikenal orang luar.', ['xKopiSidikalang', 'wDairi'], 'own:0'),
    ],
    traditions: [['sisibah', 'daerah', 'Daftar warisan mencatat Genderang Sisibah dengan sebaran Dairi dan etnis Pakpak.'], ['ulos', 'komunitas', 'Adat warga Batak Toba yang juga tinggal di Dairi.']],
    foods: [['kopiSidikalang', 'daerah', 'Kopi dari Sidikalang.'], ['arsik', 'komunitas', 'Masakan komunitas Batak di tepian Toba.']],
    life: [
      topic('Hidup dari kopi', 'Kopi memberi hasil perkebunan tertinggi di kabupaten, di atas karet, kakao, dan kelapa menurut data 2020.', 'Satu tanaman membentuk nafkah sekaligus nama daerah.', ['wDairi'], 'dairi/kopi'),
      topic('Lima suak dan marga', 'Orang Pakpak mengenal lima suak menurut wilayah adatnya, antara lain Keppas, Pegagan, Simsim, dan Kelasen. Wilayah adat itu melampaui batas kabupaten sekarang.', 'Batas adat dan batas pemerintahan tidak sama.', ['wDairi', 'pakpakSuak']),
      topic('Pesta tugu keluarga', 'Keturunan satu leluhur berkumpul pada pesta tugu, seperti yang tampak pada pesta keturunan Raja Silahisabungan.', 'Marga dan leluhur menjadi alasan keluarga perantau pulang.', ['xSilahisabungan'], 'dairi/silalahi-pesta'),
    ],
  },
  'pakpak-bharat': {
    identity: 'Kabupaten perbukitan yang sebagian besar tanah adatnya milik Pakpak suak Simsim.',
    terrain: ['Perbukitan 700–1.500 mdpl', 'Banyak sungai', 'Hujan tinggi sepanjang tahun'],
    places: [
      place('Air Terjun Lae Pinang', 'Air terjun', 'Malum, Kecamatan Sitellu Tali Urang Jehe', 'Air terjun yang disebut setinggi sekitar 50 meter di lingkungan berhutan; masuk nominasi Anugerah Pesona Indonesia 2023 kategori “Surga Tersembunyi”.', 'Menunjukkan bentang perbukitan dan sungai Pakpak Bharat.', ['rPakpakWisata']),
      place('Air Terjun Lae Une', 'Air terjun', 'Buluh Tellang, Kecamatan Tinada', 'Aliran deras dengan kolam-kolam kecil di lingkungan yang masih terjaga.', 'Salah satu tujuan air yang dikenal di kabupaten.', ['rPakpakWisata']),
      place('Mejan marga', 'Peninggalan batu', 'Di antaranya arca mejan marga Boangmanalu', 'Mejan adalah arca atau tugu batu leluhur yang menandai identitas marga. Perlakukan sebagai peninggalan keluarga, bukan dekorasi.', 'Salah satu penanda paling khas warisan Pakpak; pesta mejan termasuk upacara tingkat tertinggi.', ['xSisibah', 'wPakpak'], 'own:0'),
      place('Penanda mejan marga Boangmanalu', 'Situs warisan', 'Kabupaten Pakpak Bharat', 'Prasasti yang menandai keberadaan mejan marga Boangmanalu.', 'Menunjukkan bahwa peninggalan ini dikenali atas nama sebuah marga.', ['wPakpak'], 'pakpak-bharat/mejan'),
    ],
    traditions: [['sisibah', 'komunitas', 'Adat orang Pakpak, komunitas mayoritas.']],
    foods: [['pelleng', 'daerah', 'Artikel kabupaten menyebut pelleng makanan khas masyarakatnya.']],
    life: [
      topic('Pertanian sebagai tulang punggung', 'Pertanian menyumbang sekitar 57 persen ekonomi kabupaten pada 2023. Industri kecil tersebar antara lain di Sitellu Tali Urang Jehe dan Kerajaan.', 'Kehidupan kabupaten masih sangat terikat pada lahan perbukitannya.', ['wPakpak']),
      topic('Pelleng pada saat penting', 'Pelleng dihidangkan pada upacara keluarga, melepas anak merantau, dan menyambut tamu istimewa. Dahulu juga diberikan kepada orang yang akan berangkat berperang.', 'Nasi kuning pedas menjadi cara menyampaikan restu dan semangat.', ['wPakpak', 'wPelleng'], 'heritage:pelleng'),
      topic('Musik yang menandai tingkat upacara', 'Kehadiran Genderang Sisibah mengesahkan upacara sukacita tingkat tertinggi dan disertai kurban kerbau. Ansambel yang lebih kecil memakai tujuh atau lima gendang.', 'Alat musik ikut menyatakan kedudukan sebuah acara.', ['xSisibah'], 'sisibah'),
    ],
  },
  karo: {
    identity: 'Dataran Tinggi Karo yang sejuk di antara Sinabung dan Sibayak: rumah siwaluh jabu, pasar sayur-buah Berastagi, dan pesta kerja tahun.',
    terrain: ['Dataran tinggi sampai 1.400 mdpl', 'Dua gunung api aktif', 'Hulu puluhan sungai', 'Ujung utara Danau Toba di Tongging'],
    places: [
      place('Desa Lingga', 'Permukiman tradisional', 'Sekitar 15 km dari Berastagi', 'Desa dengan rumah adat Karo yang diperkirakan berumur ratusan tahun. Satu rumah dihuni 6–8 keluarga berkerabat tanpa sekat dinding. Desa dibagi atas kesain yang dinamai menurut marga.', 'Cara melihat arsitektur sekaligus tata kekerabatan Karo.', ['xLingga', 'karoSpace'], 'karo/lingga'),
      place('Gunung Sibayak', 'Gunung api', 'Perbatasan Karo dan Deli Serdang', 'Gunung api aktif yang disebut orang Karo “gunung raja”; letusan terakhir sekitar 1881. Sering didaki dalam sehari dan menjadi lokasi berkemah. Periksa informasi resmi sebelum mendaki.', 'Penanda lanskap Berastagi.', ['xSibayak'], 'karo/sibayak'),
      place('Gunung Sinabung', 'Gunung api', 'Dataran Tinggi Karo', 'Lama tidak tercatat meletus, lalu aktif lagi sejak Agustus 2010 dan memaksa ribuan warga mengungsi. Ketinggiannya sekitar 2.451 meter.', 'Pengingat bahwa kesuburan dan risiko datang dari sumber yang sama.', ['xSinabung'], 'karo/sinabung'),
      place('Air Terjun Sipiso-piso', 'Bentang alam', 'Dekat Tongging, tepi utara Danau Toba', 'Air terjun tinggi yang jatuh ke arah Danau Toba dari tepi dataran tinggi, dialiri satu-satunya sungai Karo yang bermuara ke danau.', 'Tempat tampak jelas tepi kaldera Toba.', ['wKaro'], 'karo/sipisopiso'),
      place('Danau Lau Kawar', 'Danau pegunungan', 'Desa Kutagugung, kaki Sinabung', 'Danau sekitar 200 hektare yang dikelilingi hutan dan kebun sayur, dipakai berkemah dan memancing. Status gunung perlu diperiksa sebelum berkunjung.', 'Ruang alam di kawasan ekosistem Leuser.', ['xLauKawar'], 'karo/lau-kawar'),
      place('Taman Alam Lumbini', 'Tempat ibadah', 'Desa Dolat Rayat, dekat Berastagi', 'Pagoda keemasan setinggi sekitar 46,8 meter yang meniru Shwedagon di Myanmar, di kompleks pusat kegiatan Buddhis seluas sekitar 3 hektare, diresmikan 2010. Ini tempat ibadah; ikuti aturan pengunjung.', 'Lapisan keragaman agama di dataran tinggi Karo.', ['xLumbini'], 'karo/lumbini'),
      place('Museum Pusaka Karo', 'Museum', 'Jalan Perwira No. 1, Berastagi', 'Menempati bekas gereja Katolik dan diresmikan pada 2013 atas prakarsa Pastor Leo Joosten. Sekitar seribu koleksinya banyak berasal dari sumbangan dan titipan warga Karo.', 'Museum yang isinya dibangun bersama komunitasnya.', ['xMuseumKaro'], 'karo/museum'),
    ],
    traditions: [['merdangKaro', 'daerah', 'Ritus Karo yang tercatat sebagai warisan budaya.'], ['uisKaro', 'komunitas', 'Kain adat orang Karo.'], ['pisoSurit', 'komunitas', 'Lagu dan tari Karo.']],
    foods: [['terites', 'komunitas', 'Masakan orang Karo.'], ['andaliman', 'luas', 'Rempah dataran tinggi yang dipakai banyak komunitas Batak.']],
    life: [
      topic('Pasar sayur, buah, dan bunga', 'Pasar Buah dan Bunga Berastagi menjadi etalase hasil kebun dataran tinggi yang sejuk.', 'Iklim dan tanah vulkanik membentuk cara warga mencari nafkah.', ['wKaro'], 'karo/pasar'),
      topic('Kerja tahun: kampung berkumpul', 'Sesudah menanam padi, kampung merayakan kerja tahun selama beberapa hari. Tiap hari punya nama dan kegiatan, dan muda-mudi menari dalam gendang guro-guro aron. Jadwalnya berbeda antarkecamatan.', 'Kalender pertanian menjadi waktu pulang kampung dan mempererat kerabat.', ['xKerjaTahun']),
      topic('Satu rumah, banyak keluarga', 'Siwaluh jabu secara harfiah merujuk pada delapan keluarga. Penataan ruang di dalamnya mengikuti kedudukan kekerabatan.', 'Arsitektur menjadi cara hidup bersama.', ['karoSpace', 'karoHeritage'], 'pic:karo-house'),
    ],
  },
  simalungun: {
    identity: 'Tanah adat Simalungun yang luas dari kebun dan sawah sampai tepi Danau Toba di Parapat; lumbung padi, jagung, dan ubi provinsi.',
    terrain: ['Dataran tinggi dan rendah', 'Tepi Danau Toba di Parapat', 'Perkebunan teh dan sawit', '32 kecamatan'],
    places: [
      place('Rumah Bolon Pematang Purba', 'Istana kayu', 'Pematang Purba', 'Rumah besar kediaman penguasa Kerajaan Purba beserta bangunan pendampingnya. Bangunan beratap ijuk ini berdiri di atas tiang kayu.', 'Peninggalan paling dikenal dari kerajaan-kerajaan Simalungun.', ['simalungunOrnament', 'wSimalungun'], 'pic:simalungun-house'),
      place('Parapat', 'Kota tepi danau', 'Kecamatan Girsang Sipangan Bolon', 'Pintu penyeberangan ke Samosir dan tujuan wisata Danau Toba. Kecamatan ini punya objek wisata terbanyak di kabupaten.', 'Sisi Simalungun dari Danau Toba.', ['wSimalungun'], 'simalungun/parapat'),
      place('Kawasan Sei Mangkei', 'Lanskap industri perkebunan', 'Sei Mangkei', 'Kawasan Ekonomi Khusus yang berfokus pada industri sawit dan karet, terhubung ke Pelabuhan Kuala Tanjung. Ini bukan tempat wisata.', 'Menunjukkan wajah industri dari ekonomi perkebunan Simalungun.', ['wSimalungun']),
    ],
    traditions: [['haminjon', 'luas', 'Praktik petani hutan di Tano Batak; sumber kami tidak khusus menyebut Simalungun.'], ['pustaha', 'luas', 'Naskah berbagai komunitas Batak.']],
    foods: [['sasagun', 'luas', 'Camilan masyarakat Batak.'], ['andaliman', 'luas', 'Rempah dataran tinggi Batak.']],
    life: [
      topic('Lumbung pangan provinsi', 'Pada 2020 Simalungun menghasilkan padi, jagung, dan ubi kayu terbesar di Sumatra Utara, di samping karet, sawit, kopi, teh, dan aren.', 'Skala pertanian memberi bahan bagi pesta panen dan dapur warga.', ['wSimalungun']),
      topic('Rondang Bintang: pesta di bawah purnama', 'Pesta syukur ini diadakan sesudah panen raya atau sebagai ajang muda-mudi berkenalan, pada malam terang bulan. Sejak 1981 menjadi agenda wisata tahunan yang bergilir antarkecamatan.', 'Tradisi kampung berubah menjadi acara kabupaten tanpa melepas hubungan dengan panen.', ['xRondang']),
      topic('Acara adat di rumah keluarga', 'Foto memperlihatkan keluarga Simalungun dalam acara adat sesudah pernikahan. Susunan dan tata caranya mengikuti keluarga masing-masing.', 'Adat paling sering hidup di ruang keluarga, bukan panggung.', ['simalungunAdat'], 'simalungun/adat'),
    ],
  },
  'kota-pematangsiantar': {
    identity: 'Kota persimpangan di tengah Simalungun: museum adat tertua daerah, vihara dengan patung Kwan Im, becak motor BSA, dan toko roti legendaris.',
    terrain: ['400–500 mdpl', 'Terkurung wilayah Kabupaten Simalungun'],
    places: [
      place('Museum Simalungun', 'Museum', 'Jalan Sudirman No. 20, Siantar Barat', 'Gagasannya lahir dari rapat Harungguan raja-raja Simalungun pada 1937; bangunan dikerjakan 1939 dan diresmikan dengan upacara adat pada 1940. Dikelola yayasan sejak 1954.', 'Salah satu lembaga budaya tertua di provinsi, lahir dari prakarsa adat.', ['xMuseumSimalungun', 'rMuseumSimalungunRri'], 'kota-pematangsiantar/museum'),
      place('Vihara Avalokitesvara', 'Tempat ibadah', 'Jalan Pane, Siantar Selatan', 'Kompleks vihara dengan patung Dewi Kwan Im setinggi sekitar 22,8 meter yang berdiri sejak 2005. Hormati aturan berpakaian dan waktu ibadah.', 'Penanda keberadaan umat Buddha dan keluarga Tionghoa di kota.', ['wSiantar'], 'kota-pematangsiantar/avalokitesvara'),
      place('Toko Roti Ganda', 'Usaha kuliner legendaris', 'Jalan Sutomo, dengan cabang di Jalan Kartini', 'Toko keluarga sejak 1979 yang menjadi tempat singgah pembeli oleh-oleh.', 'Bagian dari ingatan perjalanan ke Danau Toba lewat Siantar.', ['xRotiGanda']),
    ],
    traditions: [['rondang', 'komunitas', 'Adat Simalungun, komunitas asli kawasan sekeliling kota.'], ['pustaha', 'luas', 'Naskah berbagai komunitas Batak.']],
    foods: [['rotiGanda', 'daerah', 'Toko roti asal Pematangsiantar.'], ['sasagun', 'luas', 'Camilan masyarakat Batak.']],
    life: [
      topic('Becak motor BSA', 'Sepeda motor BSA tua digandeng bak penumpang dan menjadi angkutan khas kota. Beca Siantar tercatat sebagai warisan budaya takbenda pada 2025.', 'Mesin lama dirawat bengkel setempat menjadi bagian dari wajah kota.', ['wbtbList', 'wSiantar'], 'own:0'),
      topic('Industri dan perdagangan', 'Pada 2023 pengolahan tembakau menjadi bagian terbesar industri kota, disusul makanan dan minuman; perdagangan menjadi sektor ekonomi terbesar.', 'Kota ini hidup dari mengolah dan menyalurkan hasil daerah sekelilingnya.', ['wSiantar']),
    ],
  },
  toba: {
    identity: 'Tepi selatan Danau Toba dengan Balige sebagai pusatnya: Museum Batak, bukit pandang, sawah, dan penenun.',
    terrain: ['900–2.200 mdpl', 'Tepi Danau Toba', 'Hulu Sungai Asahan', 'Rawan gempa'],
    places: [
      place('TB Silalahi Center dan Museum Batak', 'Museum', 'Balige, tepi selatan Danau Toba', 'Kompleks dengan Museum Batak yang dibuka untuk umum pada 2011. Koleksinya meliputi arca batu, naskah, senjata, perhiasan, dan alat tani, dilengkapi kampung rumah adat di luar ruang.', 'Salah satu pengantar terlengkap tentang kebudayaan Batak.', ['rTbSilalahi', 'wToba'], 'toba/museum'),
      place('Bukit Tarabunga', 'Bukit pandang', 'Dekat Balige', 'Perbukitan dengan pandangan lepas ke Danau Toba.', 'Cara memahami bentang selatan danau.', ['wToba'], 'toba/tarabunga'),
      place('Bukit Singgolom', 'Bukit pandang', 'Desa Lintong Nihuta', 'Titik pandang sekitar satu kilometer di atas permukaan danau; Pulau Samosir terlihat dari sini.', 'Salah satu tujuan favorit menurut dinas pariwisata kabupaten.', ['xSinggolom']),
      place('Air Terjun Sigura-gura', 'Bentang alam dan energi', 'Desa Pintu Pohan Dolok, Pintu Pohan Meranti', 'Air terjun hingga sekitar 250 meter di aliran Sungai Asahan, alirannya diatur bendungan di atasnya.', 'Titik tempat air Danau Toba juga dimanfaatkan untuk listrik.', ['xSigura']),
    ],
    traditions: [['gorga', 'komunitas', 'Ragam hias rumah Batak Toba.'], ['opera', 'komunitas', 'Pertunjukan Batak Toba.'], ['parmalim', 'luas', 'Sumber menyebut penghayat Malim tersebar antara lain di Toba.']],
    foods: [['tipatipa', 'daerah', 'Sumber menyebut asalnya dari Porsea.'], ['sangsang', 'komunitas', 'Masakan adat Batak.']],
    life: [
      topic('Sawah, kebun, dan keramba', 'Sebagian besar warga bertani; Toba sentra padi dan jagung, kopi tanaman rakyat terluas, dan ikan dibudidayakan di kolam, sawah, serta jaring apung selain ditangkap di danau.', 'Danau dan dataran tinggi sama-sama menjadi dapur.', ['wToba']),
      topic('Pasar bergilir', 'Pasar mingguan (onan) tersebar di hampir semua kecamatan dengan hari yang berbeda-beda. Foto arsip memperlihatkan los pasar di Balige.', 'Hari pasar mengatur ritme jual beli dan pertemuan antarkampung.', ['wToba'], 'own:0'),
      topic('Menenun sebagai industri rumah', 'Pada 2016 usaha sandang dan kulit merupakan jenis industri kecil terbanyak, terutama di Uluan dan Tampahan.', 'Tenun bukan hanya warisan; ia pekerjaan sehari-hari.', ['wToba'], 'pic:ulos-weaving'),
    ],
  },
  samosir: {
    identity: 'Pulau di tengah Danau Toba dan tepi baratnya, dipandang sebagai tanah leluhur orang Batak: huta berbatu, rumah bolon, ulos, dan Pusuk Buhit.',
    terrain: ['Pulau di danau kaldera', 'Perbukitan tepi barat', 'Sawah dan perladangan'],
    places: [
      place('Huta Siallagan', 'Kampung cagar budaya', 'Desa Siallagan Pinda Raya, Simanindo', 'Kampung marga Siallagan dengan deretan rumah adat dan Batu Parsidangan, kursi-meja batu tempat perkara diputuskan menurut adat. Ditata ulang dan diresmikan kembali pada 2022.', 'Memperlihatkan hukum adat dalam wujud ruang. Kisah hukumannya disampaikan pemandu sebagai penuturan.', ['xSiallagan', 'wSamosir'], 'samosir/siallagan'),
      place('Museum Huta Bolon Simanindo', 'Museum terbuka', 'Desa Simanindo', 'Rumah adat warisan keluarga Raja Sidauruk yang menjadi museum sejak 1969, dengan dua deret rumah berhadapan. Koleksinya antara lain parhalaan, pustaha laklak, tunggal panaluan, dan solu bolon (perahu besar). Pertunjukan tortor diadakan di halaman.', 'Tempat benda, rumah, dan tari ditampilkan dalam satu huta.', ['xSimanindo', 'wSamosir'], 'samosir/simanindo'),
      place('Tomok', 'Desa peninggalan', 'Pantai timur Pulau Samosir', 'Desa dermaga dengan makam batu Raja Sidabutar dan keluarganya, museum, dan pertunjukan Sigale-gale. Makam adalah tempat yang dihormati keluarga.', 'Pintu masuk banyak pengunjung dari Parapat.', ['xTomok']),
      place('Pusuk Buhit', 'Gunung dan situs cerita', 'Antara Sianjur Mulamula dan Pangururan', 'Puncak sekitar 1.972 mdpl di tepi barat danau. Dalam mitologi Batak diceritakan sebagai tempat asal Si Raja Batak.', 'Tempat bernilai sakral dalam cerita asal-usul; itu kisah tutur, bukan catatan sejarah.', ['xPusukBuhit'], 'samosir/pusuk-buhit'),
      place('Air Terjun Efrata', 'Bentang alam', 'Desa Sosor Dolok, Kecamatan Harian', 'Air terjun sekitar 26 meter dan lebar 12 meter di tengah lahan pertanian.', 'Contoh bentang alam tepi barat yang dekat kampung.', ['xEfrata'], 'samosir/efrata'),
    ],
    traditions: [['gorga', 'komunitas', 'Ragam hias rumah Batak Toba.'], ['pustaha', 'daerah', 'Pustaha laklak termasuk koleksi museum di Simanindo.'], ['parmalim', 'luas', 'Sumber menyebut penghayat Malim tersebar antara lain di Samosir.']],
    foods: [['sasagun', 'luas', 'Camilan masyarakat Batak.'], ['andaliman', 'luas', 'Bumbu masakan Batak.']],
    life: [
      topic('Sawah di antara tebing', 'Di Ronggur Ni Huta, petak sawah terhampar di dasar lembah yang diapit tebing, dengan rumah-rumah di tepinya, seperti terlihat pada foto. Kami belum punya sumber tertulis tentang cara warga mengelolanya.', 'Pariwisata bukan satu-satunya wajah pulau; lahan pangan tetap bagian dari lanskapnya.', ['wSamosir'], 'samosir/sawah'),
      topic('Kampung Ulos Huta Raja', 'Di Pangururan, kampung penenun ditata dan diresmikan pada 2022 bersama Huta Siallagan sebagai wisata adat.', 'Penenun mendapat ruang kerja sekaligus pengunjung; makna adat ulos tidak sama dengan suvenir.', ['wSamosir'], 'pic:ulos-weaving'),
      topic('Rumah dengan ukiran gorga', 'Rumah Batak Toba berhias gorga tiga warna masih terlihat di kampung-kampung.', 'Rumah menjadi penanda keluarga dan marga.', ['xGorga'], 'pic:gorga-house'),
    ],
  },
  'humbang-hasundutan': {
    identity: 'Dataran tinggi kemenyan dan kopi, dengan Lembah Bakkara sebagai pusat ingatan tentang Sisingamangaraja.',
    terrain: ['330–2.075 mdpl', '69% lahan miring atau terjal', 'Lembah Bakkara di tepi Toba', 'Hutan kemenyan'],
    places: [
      place('Lembah Bakkara dan situs Istana Sisingamangaraja', 'Situs sejarah', 'Bakkara, tepi Danau Toba', 'Lembah yang digambarkan sebagai pusat dinasti Sisingamangaraja. Dari sini Sisingamangaraja XII menyusun perlawanan terhadap Belanda. Beliau ditetapkan sebagai Pahlawan Nasional pada 1961.', 'Tempat sejarah politik dan keagamaan Batak abad ke-19 bertemu bentang alam.', ['bakkara', 'bakkaraMongabay'], 'humbang-hasundutan/bakkara'),
      place('Atap rumah adat di kompleks istana', 'Arsitektur', 'Kompleks istana, Bakkara', 'Bagian bangunan di situs istana. Kompleks yang terlihat sekarang adalah hasil pembangunan kembali.', 'Wujud yang bisa dilihat dari situs bersejarah ini.', ['bakkara'], 'own:0'),
      place('Aek Sipangolu', 'Air terjun', 'Kabupaten Humbang Hasundutan', 'Air terjun kecil setinggi sekitar 4,6 meter yang disebut sebagai salah satu air terjun terkenal di kabupaten.', 'Kecil ukurannya, tetapi dikenal luas.', ['wHumbahas'], 'humbang-hasundutan/sipangolu'),
      place('Air Terjun Aek Sipang', 'Bentang alam', 'Wilayah Kecamatan Pakkat', 'Air terjun dengan tinggi jatuh sekitar 125 meter, tertinggi di antara lokasi yang didata untuk potensi listrik.', 'Menunjukkan lereng curam yang membentuk kabupaten ini.', ['wHumbahas']),
    ],
    traditions: [['haminjon', 'daerah', 'Dolok Sanggul dan sekitarnya dikenal sebagai daerah kemenyan.'], ['sisibah', 'komunitas', 'Komunitas Pakpak di Pakkat, Parlilitan, dan Tarabintang.']],
    foods: [['andaliman', 'daerah', 'Andaliman tercatat sebagai komoditas kabupaten.']],
    life: [
      topic('Hutan kemenyan', 'Kemenyan disadap dengan melukai kulit batang lalu menunggu getahnya mengeras. Data 2007 yang dikutip mencatat sekitar 5.235 hektare lahan kemenyan. Sejumlah komunitas adat berjuang mempertahankan hutan kemenyan mereka.', 'Nafkah, hutan, dan hak adat saling terkait.', ['wHumbahas', 'rKemenyan', 'sHaminjon'], 'haminjon'),
      topic('Petani kopi dan cabai', 'Mayoritas warga bertani. Kopi menjadi komoditas terbesar, disusul sayur dan cabai; angka yang kami baca berasal dari 2007.', 'Ketinggian menentukan tanaman yang bisa hidup.', ['wHumbahas']),
      topic('Dua komunitas', 'Batak Toba menjadi mayoritas, sedangkan wilayah Pakkat, Parlilitan, dan Tarabintang punya komunitas Pakpak yang besar.', 'Satu kabupaten tidak berarti satu adat.', ['wHumbahas']),
    ],
  },
  'tapanuli-utara': {
    identity: 'Lembah Silindung dan kota Tarutung, daerah induk beberapa kabupaten di Toba, dikenal lewat Salib Kasih, air soda, ulos, dan kacang Sihobuk.',
    terrain: ['Lembah Silindung', 'Perbukitan', 'Tepi Danau Toba di Muara'],
    places: [
      place('Salib Kasih', 'Wisata rohani', 'Bukit Siatas Barita, sekitar 2 km dari Tarutung', 'Monumen yang dibangun sejak 1993 dan diresmikan 1997 untuk mengenang misionaris Jerman I.L. Nommensen, di tempat beliau diceritakan memandang Lembah Silindung. Nommensen tiba di Barus pada 1861.', 'Penanda sejarah penyebaran Kristen di Tano Batak.', ['xSalibKasih', 'salibKasih'], 'own:0'),
      place('Panatapan Huta Ginjang', 'Titik pandang', 'Desa Huta Ginjang, Kecamatan Muara', 'Titik untuk melihat Danau Toba dari ketinggian. Foto memperlihatkan jalan desa dan sawah di kawasan ini, bukan panorama danaunya.', 'Wajah Tapanuli Utara di tepi danau.', ['wTaput'], 'tapanuli-utara/huta-ginjang'),
      place('Pemandian Air Soda Sirara', 'Mata air', 'Kecamatan Tarutung', 'Kolam mata air yang airnya bergelembung seperti air soda. Klaim bahwa hanya ada dua tempat serupa di dunia tidak kami anggap terbukti.', 'Fenomena alam yang menjadi bagian identitas Tarutung.', ['wTaput'], 'tapanuli-utara/air-soda'),
      place('Sopo Partungkoan', 'Gedung budaya', 'Tarutung', 'Gedung kesenian dan kebudayaan daerah yang tercantum sebagai tempat wisata.', 'Ruang kegiatan budaya masa kini.', ['wTaput']),
    ],
    traditions: [['gorga', 'komunitas', 'Ragam hias rumah Batak Toba.'], ['opera', 'komunitas', 'Pertunjukan Batak Toba.']],
    foods: [['sihobuk', 'daerah', 'Berasal dari Desa Sihobuk.']],
    life: [
      topic('Kampung kacang sangrai pasir', 'Usaha kacang Sihobuk adalah industri rumah yang terpusat di sekitar Tarutung dan Sipoholon. Kemasannya seragam merah-putih dan produsen dibedakan lewat nama; toko berderet di jalan dari Bandara Silangit.', 'Satu teknik sederhana menopang banyak keluarga.', ['rSihobuk']),
      topic('Menenun ulos', 'Ulos ditenun dengan alat tradisional, dan kajian tentang ulos mencatat penggunaannya berbeda menurut acara.', 'Kain buatan tangan masuk ke hampir setiap peristiwa keluarga.', ['ulosTaput'], 'pic:ulos-weaving'),
      topic('Bahasa di perbatasan', 'Di Pangaribuan, Pahae, dan Garoga yang berbatasan dengan Tapanuli Selatan, bahasa Toba dan Angkola kerap bercampur.', 'Budaya tidak berhenti di garis batas.', ['wTaput']),
    ],
  },
};
