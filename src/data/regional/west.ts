/** Southern Tapanuli, the west coast, and Nias. */
import { place, topic, type Enrichment } from './types';

export const WEST: Record<string, Enrichment> = {
  'mandailing-natal': {
    identity: 'Tanah Mandailing dari Gunung Sorik Marapi sampai pantai Natal: Bagas Godang, Gordang Sambilan, kopi, dan pesantren Purba Baru.',
    terrain: ['0–2.145 mdpl', 'Gunung Sorik Marapi', 'Sungai Batang Gadis', 'Pantai barat di Natal'],
    places: [
      place('Bagas Godang Panyabungan Tonga', 'Rumah adat', 'Panyabungan Kota', 'Salah satu kompleks rumah besar raja yang masih ada. Kompleks Bagas Godang lazimnya punya balai musyawarah dan halaman luas untuk prosesi adat.', 'Pusat tata adat Mandailing dalam wujud bangunan.', ['xBagasGodang', 'wMadina'], 'mandailing-natal/bagas-godang'),
      place('Gunung Sorik Marapi dan air panas Sibanggor', 'Gunung api', 'Puncak Sorik Marapi dan Sibanggor Tonga', 'Gunung api dengan beberapa pemandian air panas belerang di kakinya. Kawasan panas bumi: ikuti peringatan setempat.', 'Membentuk tanah, air, dan permukiman Mandailing Julu.', ['wMadina'], 'mandailing-natal/sorik-marapi'),
      place('Pesantren Musthafawiyah', 'Pendidikan bersejarah', 'Purba Baru, Lembah Sorik Marapi', 'Didirikan Syekh Musthafa Husein pada 1912 di Tano Bato, lalu pindah ke Purba Baru setelah banjir 1915.', 'Salah satu pesantren tertua dan paling berpengaruh di Sumatra Utara.', ['sMusthafawiyah'], 'mandailing-natal/musthafawiyah'),
      place('Tano Bato', 'Sejarah kopi', 'Panyabungan Selatan', 'Lokasi pembibitan kopi kolonial sekitar 1840 dan gudang pengumpulan hasil sebelum dikirim ke pelabuhan.', 'Titik awal cerita Kopi Mandailing, yang lahir dari sistem tanam paksa.', ['xKopiMandailing']),
      place('Pantai Natal', 'Pesisir barat', 'Natal', 'Kawasan pantai dan pelabuhan lama; pada 1833 menjadi pintu masuk Belanda ke Mandailing.', 'Sisi pesisir yang dihuni juga komunitas Pesisir keturunan Minangkabau.', ['wMadina', 'xKopiMandailing']),
    ],
    traditions: [['gordang', 'daerah', 'Ansambel khas Mandailing.'], ['marpangir', 'daerah', 'Sumber menyebutnya tradisi di Mandailing.'], ['mangupa', 'komunitas', 'Adat Angkola dan Mandailing.'], ['bagasGodang', 'komunitas', 'Arsitektur Mandailing dan Angkola.']],
    foods: [['toge', 'daerah', 'Penganan khas Panyabungan.'], ['alame', 'daerah', 'Dikenal sebagai dodol Mandailing; perajin di Panyabungan disebut.'], ['kopiMandailing', 'daerah', 'Kopi dari pegunungan Mandailing.']],
    life: [
      topic('Gotong royong bergiliran di sawah', 'Dalam marsialapari, sekelompok orang bekerja di sawah satu anggota hari ini dan di sawah anggota lain besok, sampai semua mendapat giliran; juga dipakai saat pesta.', 'Tenaga dipertukarkan, bukan diupah.', ['xMarsialapari']),
      topic('Berbuka di Panyabungan', 'Menjelang berbuka, penjual Toge Panyabungan dan pakkat (pucuk rotan bakar) bermunculan di jalan dan pasar.', 'Bulan puasa menghidupkan makanan khas.', ['xToge', 'xPakkat']),
      topic('Memasak alame bersama', 'Menjelang Idulfitri, adonan alame diaduk lama, biasanya bergantian dua orang agar tidak gosong. Bagi perajin di Panyabungan, ini juga mata pencaharian dengan pasar sampai Malaysia.', 'Dapur keluarga sekaligus usaha.', ['xAlame']),
    ],
  },
  'tapanuli-selatan': {
    identity: 'Jantung tanah Angkola mengelilingi Padangsidimpuan, dengan tenun Sipirok, salak, danau, dan hutan Batang Toru.',
    terrain: ['Bukit Barisan', 'Hutan Batang Toru', 'Gunung Lubuk Raya dan Sibualbuali', 'Berpantai di Samudra Hindia'],
    places: [
      place('Sipirok', 'Kota tenun', 'Ibu kota kabupaten', 'Kota berhawa sejuk, dikenal lewat kerajinan tenun dan panorama pegunungan; sumber air panas ada di sekitar Gunung Sibualbuali.', 'Pusat pemerintahan dan kerajinan Angkola.', ['wTapsel', 'sipirokTenun'], 'tapanuli-selatan/sipirok'),
      place('Danau Siais', 'Danau', 'Kecamatan Angkola Sangkunur', 'Disebut danau terluas kedua di Sumatra Utara, sekitar dua jam dari Padangsidimpuan, dengan lahan berkemah. Warga desa menyewakan perahu, kolam pancing, dan warung.', 'Contoh wisata yang dikelola melibatkan warga.', ['rSiais'], 'tapanuli-selatan/siais'),
      place('Pemandian Aek Sijorni', 'Wisata air', 'Kabupaten Tapanuli Selatan', 'Aliran air bertingkat yang tercantum sebagai objek wisata.', 'Salah satu tujuan alam yang dikenal di kawasan Tabagsel.', ['wTapsel']),
      place('Hutan Batang Toru', 'Kawasan hutan', 'Sekitar Batang Toru', 'Kawasan resapan air dengan flora dan fauna yang disebut langka. Terancam perambahan.', 'Penyangga air dan keanekaragaman hayati daerah.', ['wTapsel']),
    ],
    traditions: [['mangupa', 'daerah', 'Upacara masyarakat Angkola-Mandailing di Tapanuli Selatan.'], ['bagasGodang', 'komunitas', 'Rumah besar Angkola dan Mandailing.']],
    foods: [['holat', 'komunitas', 'Disebut dahulu disajikan bagi raja di Tapanuli Selatan; asal yang disebut sumber lain adalah Padang Bolak.'], ['alame', 'komunitas', 'Penganan Mandailing yang juga dikenal di Tapanuli bagian selatan.']],
    life: [
      topic('Petani dan pekebun', 'Mata pencaharian utama bertani dan berkebun: kopi, padi, salak, karet, kakao, kulit manis, kemiri, cabai, dan bawang.', 'Salak menjadi ikon yang juga memberi julukan pada kota tetangganya.', ['wTapsel']),
      topic('Tenun Sipirok', 'Tenun Sipirok dipakai pada acara resmi dan adat, dijual di toko pasar tradisional Sipirok, dengan sebagian motif yang rumit. Kajian terbaru membahas motif dan maknanya dalam ulos Angkola.', 'Kerajinan hidup lewat pasar setempat.', ['rTenunSipirok', 'sipirokTenun'], 'pic:angkola-tortor'),
      topic('Larangan kawin semarga', 'Masyarakat Angkola mengikuti garis ayah, mengenal marga seperti Siregar dan Harahap, dan melarang perkawinan semarga.', 'Marga menata hubungan keluarga sehari-hari.', ['wTapsel']),
    ],
  },
  'kota-padangsidimpuan': {
    identity: 'Kota Salak di lembah yang dikelilingi Bukit Barisan, persimpangan lama pedagang antara Sibolga, Padang Bolak, dan Mandailing.',
    terrain: ['Cekungan lembah', 'Gunung Lubuk Raya', 'Sungai Batang Ayumi'],
    places: [
      place('Tugu Salak', 'Ikon kota', 'Pusat kota', 'Tugu berbentuk salak yang menjadi tempat bersantai warga dari sore hingga malam.', 'Penanda julukan Kota Salak.', ['wSidimpuan'], 'own:0'),
      place('Pasar Batu', 'Pasar bersejarah', 'Pusat kota', 'Dikenal juga sebagai Pajak Batu dan disebut sebagai pasar tertua di kota.', 'Sejak dulu kota ini persinggahan pedagang, antara lain pedagang ikan dan garam dari Sibolga.', ['wSidimpuan', 'rSidimpuan']),
      place('Bukit (Tor) Simarsayang', 'Bukit pandang', 'Pinggir kota', 'Puncak bukit yang dikenal warga di antara perbukitan pengurung kota.', 'Cara melihat bentuk lembah kota.', ['wSidimpuan']),
    ],
    traditions: [['mangupa', 'komunitas', 'Adat Angkola, penduduk asli kota.'], ['bagasGodang', 'komunitas', 'Rumah besar Angkola dan Mandailing.']],
    foods: [['ikanSale', 'daerah', 'Disebut ciri utama masakan Padangsidimpuan.'], ['sasagun', 'komunitas', 'Camilan Batak yang juga disebut sebagai penganan tradisional kota.']],
    life: [
      topic('Kebun salak di kaki gunung', 'Dahulu kebun salak terpusat di kaki Tor Sanggarudang, lalu sejak akhir 1970-an meluas ke kaki Lubuk Raya. Buahnya juga diolah menjadi aneka penganan.', 'Julukan kota berakar pada kebun warga di sekelilingnya.', ['wSidimpuan']),
      topic('Poken, pasar sepekan sekali', 'Selain pasar tetap, ada pasar tradisional (poken) yang buka sehari dalam seminggu, antara lain Lubuk Raya, Pijor Koling, dan Hutaimbaru.', 'Hari pasar menghubungkan kampung pinggir kota dengan pembeli.', ['wSidimpuan']),
    ],
  },
  'padang-lawas': {
    identity: 'Dataran Sungai Barumun dengan gugusan biaro bata peninggalan Buddha yang dikaitkan dengan Kerajaan Pannai.',
    terrain: ['Dataran rendah Barumun', 'Padang terbuka', 'Perbukitan di barat'],
    places: [
      place('Candi Sipamutung', 'Situs arkeologi', 'Desa Siparau, Barumun Tengah, tepi Sungai Barumun', 'Biaro Buddha terbesar di kompleks Padang Lawas, dari bata. Halamannya berpagar bata berukuran sekitar 74 × 74 meter dengan satu candi induk setinggi sekitar 13 meter, enam perwara, dan 16 stupa. Diperkirakan dari abad ke-11.', 'Bukti utama jaringan keagamaan dan dagang di pedalaman Sumatra.', ['xSipamutung', 'sipamutung'], 'own:0'),
      place('Candi Tandihat', 'Situs arkeologi', 'Desa Tandihat, Barumun Tengah', 'Bagian dari gugusan percandian Padang Lawas yang tercantum sebagai objek wisata budaya.', 'Menunjukkan bahwa situsnya tersebar, bukan satu bangunan.', ['wPalas']),
      place('Candi Sangkilon', 'Situs arkeologi', 'Desa Sangkilon, Lubuk Barumun', 'Biaro lain dalam gugusan yang sama. Kami belum punya rincian bangunannya.', 'Memperluas peta peninggalan di sepanjang Barumun.', ['wPalas']),
      place('Pemandian Air Panas Paringgonan', 'Mata air panas', 'Desa Paringgonan, Ulu Barumun', 'Aek Milas yang tercantum sebagai wisata alam.', 'Ruang rekreasi warga di hulu Barumun.', ['wPalas']),
    ],
    traditions: [['marsialapari', 'komunitas', 'Adat Angkola dan Mandailing yang banyak di wilayah ini.'], ['mangupa', 'komunitas', 'Adat Angkola-Mandailing.'], ['dalihan', 'komunitas', 'Kerangka kekerabatan komunitas Batak setempat.']],
    foods: [['alame', 'daerah', 'Dilombakan sebagai dodol khas Padang Lawas.'], ['holat', 'luas', 'Berakar di Padang Bolak dan disebut dinikmati juga di Padang Lawas.']],
    life: [
      topic('Adat dan agama berdampingan', 'Kegiatan wisata terpadu di Siparau memadukan markobar adat, tor-tor oleh pelajar, dan memasak alame, dengan semboyan setempat “Tano Adat Digomgom Ibadat”.', 'Warga menghidupkan situs purbakala dengan budaya mereka yang sekarang; candi dan adat itu berasal dari masa berbeda.', ['rPalasTur']),
    ],
  },
  'padang-lawas-utara': {
    identity: 'Padang Bolak, hamparan luas dengan Candi Bahal dan asal sajian holat berkuah serutan kayu balakka.',
    terrain: ['Padang terbuka', 'Sungai di dataran Barumun', 'Perbukitan di Dolok'],
    places: [
      place('Candi Bahal I, II, dan III', 'Situs arkeologi', 'Desa Bahal, Portibi', 'Tiga biaro bata merah dalam satu garis, aliran Buddha Vajrayana, diduga dari sekitar abad ke-11 dan dikaitkan dengan Kerajaan Pannai. Bahal I terbesar dengan relief sosok yaksa berkepala hewan yang menari; di Bahal II pernah ditemukan arca Heruka.', 'Gugusan candi paling dikenal di Sumatra Utara.', ['xBahal', 'bahalSpasial'], 'own:0'),
      place('Suaka Satwa Barumun Nagari', 'Konservasi', 'Desa Batu Nanggar, Batang Onang', 'Kawasan suaka satwa yang tercantum sebagai objek wisata.', 'Ruang perlindungan satwa di kawasan Padang Lawas.', ['wPaluta']),
      place('Danau Tao', 'Danau', 'Desa Batang Onang Baru, Batang Onang', 'Danau yang tercantum sebagai objek wisata kabupaten.', 'Bentang air di kawasan yang didominasi padang.', ['wPaluta']),
      place('Air Terjun Sihorbo', 'Bentang alam', 'Desa Sipiongot, Kecamatan Dolok', 'Air terjun yang tercantum dalam daftar wisata kabupaten, di wilayah perbukitan Dolok.', 'Wajah berbukit kabupaten di Dolok.', ['wPaluta']),
    ],
    traditions: [['mangupa', 'komunitas', 'Adat Angkola-Mandailing.'], ['bagasGodang', 'komunitas', 'Rumah besar Angkola dan Mandailing.']],
    foods: [['anyangBabiat', 'daerah', 'Disebut sebagai sajian adat Padang Bolak.'], ['alame', 'komunitas', 'Penganan komunitas di Tapanuli bagian selatan.']],
    life: [
      topic('Holat dari kayu setempat', 'Serutan kulit dalam pohon balakka memberi kuah holat rasa sepat-gurih. Hidangan ini menyebar dari Padang Bolak sampai Padangsidimpuan, Rantauprapat, dan Medan.', 'Pengetahuan tentang tumbuhan hutan menjadi inti rasa daerah.', ['xHolat']),
      topic('Sajian adat yang berubah', 'Kajian perkawinan adat di Padang Bolak mencatat sebagian keluarga tidak lagi menyajikan anyang babiat dan minuman cuka karena pertimbangan agama.', 'Adat ditafsirkan ulang oleh keluarga yang menjalankannya.', ['sAnyangBabiat']),
    ],
  },
  'tapanuli-tengah': {
    identity: 'Pesisir barat sepanjang sekitar 200 km dengan Barus, pelabuhan kuno kamper dan jejak Islam awal, serta gugusan pulau.',
    terrain: ['Garis pantai ±200 km', 'Pulau-pulau kecil', 'Perbukitan Bukit Barisan', 'Hujan sangat tinggi'],
    places: [
      place('Kompleks Makam Mahligai', 'Situs arkeologi', 'Barus', 'Pemakaman kuno dengan nisan berinskripsi yang dikaji sebagai jejak Islam di Barus. Penanggalan awal Islam di sini masih diperdebatkan. Ziarah dan adab makam perlu dihormati.', 'Sumber penting untuk sejarah pelabuhan Barus.', ['mahligai'], 'tapanuli-tengah/mahligai'),
      place('Barus', 'Kota pelabuhan lama', 'Pesisir utara kabupaten', 'Nama Barus lekat dengan kamper, getah pohon Dryobalanops aromatica yang sejak lama diperdagangkan ke Timur Tengah.', 'Menempatkan pesisir ini dalam jaringan dagang Samudra Hindia.', ['xKapur', 'wTapteng'], 'own:0'),
      place('Pulau Mursala', 'Pulau', 'Kecamatan Tapian Nauli, sekitar 22,5 km dari Pandan', 'Pulau sekitar 8.000 hektare, berbukit, berpantai pasir dan batu; dicapai dengan kapal melintasi Teluk Tapanuli. Foto menunjukkan pulau kecil di gugusan Mursala Kalimantung.', 'Gugusan pulau paling dikenal di Tapanuli Tengah.', ['xMursala'], 'tapanuli-tengah/mursala'),
      place('Pulau Poncan', 'Pulau', 'Sekitar 7 km dari Sibolga', 'Pulau wisata di teluk. Asal namanya diceritakan dari istilah dagang masa penjajahan; itu penjelasan tutur, bukan hasil kajian bahasa.', 'Bagian sejarah dagang Teluk Tapanuli.', ['xPoncan']),
    ],
    traditions: [['gordang', 'komunitas', 'Dibawa komunitas Mandailing; tidak khas seluruh pesisir.']],
    foods: [['ikanPacak', 'komunitas', 'Masakan Pesisir Sibolga yang wilayahnya dikelilingi Tapanuli Tengah.'], ['miGomak', 'luas', 'Penyebarannya mencakup Sibolga dan sekitarnya.'], ['arsik', 'komunitas', 'Masakan komunitas Batak Toba, mayoritas penduduk.']],
    life: [
      topic('Keramba di laut', 'Selain menangkap ikan, sebagian warga membudidayakannya di keramba apung.', 'Laut dekat pantai ikut menjadi lahan nafkah.', ['wTapteng'], 'tapanuli-tengah/keramba'),
      topic('Budaya Pesisir', 'Orang Pesisir menuturkan bahasa berdialek Minangkabau dan punya kesenian Sikambang, yang dikaji sebagai penanda identitas dan lazim tampil pada pernikahan.', 'Laut menghubungkan komunitas Pesisir dengan pantai barat yang lebih luas.', ['wTapteng', 'sikambang', 'sSikambang']),
    ],
  },
  'kota-sibolga': {
    identity: 'Kota pelabuhan kecil di Teluk Tapian Nauli, tempat bahasa dan kesenian Pesisir bertemu perikanan laut.',
    terrain: ['0–200 mdpl', 'Pantai, lereng, dan gunung berdekatan', 'Pulau Poncan, Sarudik, dan Panjang'],
    places: [
      place('Teluk Tapian Nauli dari Tor Simarbarimbing', 'Panorama', 'Perbukitan di atas kota', 'Dari bukit terlihat kota yang terjepit antara lereng dan teluk, dengan pulau-pulau kecil di depannya.', 'Cara terbaik memahami mengapa kota ini hidup dari laut.', ['wSibolga'], 'own:0'),
      place('Pelabuhan perikanan', 'Pelabuhan', 'Pantai kota', 'Tempat kapal ikan bersandar. Hasil utamanya antara lain kerapu, tuna, kakap, kembung, layang, dan teri.', 'Urat nadi ekonomi kota.', ['wSibolga'], 'own:1'),
      place('Pasar utama Sibolga', 'Pasar', 'Pusat kota', 'Pasar induk kota. Foto 2013 memperlihatkan keramaiannya.', 'Tempat hasil laut dan hasil darat dari sekitar teluk bertemu.', ['wSibolga'], 'kota-sibolga/pasar'),
      place('Tangga Seratus', 'Landmark kota', 'Bukit dekat pusat kota', 'Tangga menuju titik pandang kota yang menjadi pilihan landmark atlas ini. Kami belum punya foto tangganya yang terverifikasi.', 'Penanda hubungan kota dengan lerengnya.', ['tanggaDetik', 'tanggaGnfi']),
    ],
    traditions: [['gordang', 'komunitas', 'Dibawa komunitas Mandailing di kota; bukan khas Pesisir.']],
    foods: [['ikanPacak', 'daerah', 'Disebut makanan khas Sibolga.'], ['arsik', 'komunitas', 'Masakan komunitas Batak yang tinggal di kota.']],
    life: [
      topic('Kota nelayan', 'Perikanan menjadi potensi ekonomi utama, didukung perdagangan, jasa, dan industri maritim.', 'Jadwal melaut dan musim memengaruhi isi pasar dan dapur.', ['wSibolga']),
      topic('Bahaso Baiko dan Sikambang', 'Bahasa sehari-hari warga disebut Batak Pesisir (bahaso Baiko), ragam Melayu yang dipengaruhi bahasa Batak dan Minangkabau. Sikambang hadir dalam acara penting; sebagian pegiat khawatir minat generasi muda menurun.', 'Bahasa dan musik memperlihatkan perjumpaan panjang di pelabuhan.', ['wSibolga', 'sikambang', 'sSikambang']),
    ],
  },
  nias: {
    identity: 'Kabupaten di tengah-timur Pulau Nias, bagian dari tanah Ono Niha dengan rumah adat, megalit, dan Tari Maena.',
    terrain: ['Pulau Nias, Samudra Hindia', 'Perbukitan dan sungai', 'Rawan gempa'],
    places: [
      place('Pantai Bozihona', 'Pantai', 'Desa Bozihona, Kecamatan Idanogawo', 'Disebut sebagai salah satu pantai yang dikenal di kabupaten ini. Keterangan yang kami lihat baru ringkasan pencarian, sehingga uraiannya singkat.', 'Wajah pesisir timur Kabupaten Nias.', ['sNiasWisata']),
      place('Air Terjun Handro-handro', 'Air terjun', 'Kabupaten Nias (kecamatannya perlu dicek ulang)', 'Tercantum pada portal pemerintah kabupaten sebagai objek wisata. Sumber berbeda soal kecamatannya, dan halaman portalnya belum bisa kami buka penuh.', 'Bagian pedalaman kabupaten.', ['sNiasPemkab']),
      place('Lanskap Pulau Nias dan gempa 2005', 'Konteks wilayah', 'Pulau Nias', 'Gempa besar 28 Maret 2005 merusak berat pulau ini, termasuk bangunan dan kehidupan warga.', 'Pemulihan sesudah gempa membentuk Nias masa kini dan membuat ketahanan rumah adat kayu diperhatikan.', ['niasQuake']),
    ],
    traditions: [['hoho', 'komunitas', 'Tradisi lisan Ono Niha.'], ['omoHada', 'komunitas', 'Arsitektur Ono Niha; bentuknya berbeda antarbagian pulau.']],
    foods: [['gowi', 'luas', 'Pangan Nias; sumber tidak membatasinya pada kabupaten ini.'], ['hambaeNititi', 'luas', 'Lauk Nias lintas wilayah.'], ['lehedalo', 'luas', 'Masakan Nias lintas wilayah.'], ['harinake', 'luas', 'Sumber menyebut Nias Utara dan Barat; di sini dicatat sebagai masakan Pulau Nias.']],
    life: [
      topic('Umbi sebagai pangan pokok', 'Gowi nifufu, tumbukan umbi berkelapa, berperan sebagai pengganti nasi ketika beras mahal atau terbatas.', 'Kondisi pulau memengaruhi isi piring.', ['rNiasKuliner']),
      topic('Menari bersama lewat Maena', 'Siapa pun boleh ikut Maena. Seorang pemimpin membawakan syair dan semua menyahut bagian ulangannya, terutama pada pesta pernikahan.', 'Tarian menjadi cara menyambut dan merangkul tamu.', ['xMaena'], 'heritage:maena'),
    ],
  },
  'nias-selatan': {
    identity: 'Wilayah desa-desa batu di perbukitan seperti Bawomataluo, dikenal lewat lompat batu, tari perang, dan ombak Sorake.',
    terrain: ['Perbukitan', 'Pantai selancar Teluk Lagundri', 'Kepulauan Batu'],
    places: [
      place('Desa Bawomataluo', 'Permukiman tradisional', 'Kecamatan Fanayama, di atas 324 mdpl', 'Desa dengan jalan batu lebar, deretan rumah adat, rumah besar raja (omo nifolasara), megalit, dan batu lompat. Diusulkan masuk daftar tentatif Warisan Dunia UNESCO pada 2009. Ini desa yang dihuni, bukan museum.', 'Salah satu permukiman adat paling utuh di Indonesia; menggelar pekan budaya, termasuk Bawomataluo Expo IV pada 2026.', ['xBawomataluo', 'rBawomataluoExpo'], 'pic:nias-house'),
      place('Omo Sebua', 'Arsitektur adat', 'Desa-desa adat Nias Selatan', 'Rumah kepala desa dengan tiang kayu besar dan atap curam yang bisa mencapai sekitar 16 meter. Dahulu akses masuknya sempit untuk pertahanan, dan konstruksinya dikenal tahan gempa.', 'Puncak keterampilan pertukangan kayu Nias.', ['xOmoSebua']),
      place('Pantai Sorake', 'Selancar', 'Kecamatan Luahagundre Maniamolo', 'Pantai di sebelah Lagundri yang terkenal di kalangan peselancar; ombak terbaik disebut antara April dan September dan lomba internasional pernah digelar. Foto menunjukkan pantai saat surut.', 'Membuat Nias Selatan dikenal di dunia selancar.', ['xSorake'], 'nias-selatan/sorake'),
      place('Desa Hilinawalö', 'Permukiman tradisional', 'Kabupaten Nias Selatan', 'Nama ini merujuk beberapa desa adat; Museum Pusaka Nias mencatat rumah adat, rumah besar, dan megalit di sana. Kami baru melihat ringkasan halamannya.', 'Mengingatkan bahwa warisan tidak hanya ada di Bawomataluo.', ['sMuseumNiasSites']),
    ],
    traditions: [['faluaya', 'daerah', 'Tari perang yang tercatat dari Nias Selatan.'], ['famato', 'daerah', 'Upacara masyarakat Maenamölö di Nias Selatan.'], ['hoho', 'komunitas', 'Hoho mengiringi tari perang dan daur hidup.']],
    foods: [['gowi', 'luas', 'Pangan Nias lintas wilayah.'], ['lehedalo', 'luas', 'Masakan Nias lintas wilayah.']],
    life: [
      topic('Lompat batu hari ini', 'Anak laki-laki berlatih sejak muda untuk melompati batu setinggi sekitar dua meter. Dahulu penanda kedewasaan, kini lebih banyak hadir sebagai pertunjukan dan kebanggaan desa.', 'Latihan fisik, kehormatan, dan ekonomi wisata kini bertemu di halaman desa.', ['xFahombo'], 'heritage:fahombo'),
      topic('Babae, dari hidangan bangsawan ke pelestarian', 'Dahulu babae hanya disajikan pada pesta tertentu dan disebut milik meja bangsawan. Warga Desa Hilisataro menghidupkannya kembali. Kacangnya ditanam khusus berbulan-bulan sebelum pesta.', 'Pesta direncanakan sampai ke ladang.', ['xBabae']),
    ],
  },
  'nias-utara': {
    identity: 'Sisi utara dan barat laut Nias yang diapit Samudra Hindia, dengan pantai karang Tureloto dan ombak Afulu.',
    terrain: ['Pesisir Samudra Hindia', 'Danau dan air terjun di Alasa', 'Hamparan karang'],
    places: [
      place('Pantai Tureloto', 'Pantai karang', 'Desa Balefadoro Tuho, Lahewa', 'Pantai berair jernih dan relatif tenang dengan batu karang di sepanjang tepi. Airnya disebut membuat perenang mudah mengapung.', 'Pantai paling dikenal di Nias Utara. Jangan menginjak atau mengambil karang.', ['wNiut']),
      place('Pantai Turedawola', 'Selancar', 'Desa Afulu, Kecamatan Afulu', 'Pantai untuk berselancar dan berenang. Pada 2023 digelar lomba selancar memperingati hari jadi kabupaten.', 'Pusat kegiatan selancar utara.', ['wNiut']),
      place('Danau Megoto', 'Danau', 'Desa Ononamolo Tumula, Alasa', 'Satu-satunya objek wisata danau di kabupaten, berair jernih yang warnanya sesekali berubah, juga dipakai memelihara ikan.', 'Air tawar yang menopang rekreasi dan perikanan.', ['wNiut']),
      place('Air Terjun Luaha Ndroi', 'Air terjun', 'Desa Fulolo, Alasa', 'Air terjun berair jernih di kawasan sejuk.', 'Bagian pedalaman dari kabupaten pesisir.', ['wNiut']),
    ],
    traditions: [['hoho', 'komunitas', 'Tradisi lisan Ono Niha.'], ['omoHada', 'komunitas', 'Rumah adat Ono Niha; bentuk utara berbeda dari selatan.']],
    foods: [['gowi', 'luas', 'Pangan Nias lintas wilayah.'], ['hambaeNititi', 'luas', 'Lauk Nias lintas wilayah.'], ['lehedalo', 'luas', 'Masakan Nias lintas wilayah.']],
    life: [
      topic('Pertanian dan perikanan', 'Pertanian, kehutanan, dan perikanan menjadi penyumbang ekonomi terbesar pada 2024. Industri kecilnya, sekitar 354 unit, terutama olahan makanan, minuman, dan kerajinan rumah.', 'Sebagian besar keluarga masih bertumpu pada alam.', ['wNiut']),
      topic('Selancar sebagai agenda daerah', 'Lomba selancar di Afulu dijadikan bagian perayaan hari jadi kabupaten.', 'Ombak masuk ke dalam identitas daerah masa kini.', ['wNiut']),
    ],
  },
  'nias-barat': {
    identity: 'Sisi barat Nias yang menghadap Samudra Hindia, dengan Kepulauan Hinako, desa megalit, dan nelayan gurita.',
    terrain: ['Pantai barat samudra', 'Delapan pulau kecil Hinako', 'Terumbu karang'],
    places: [
      place('Kepulauan Hinako', 'Gugusan pulau', 'Kecamatan Sirombu', 'Delapan pulau kecil, antara lain Hinako, Bawa, Asu, Imana, dan Bogi, berpantai putih, berkarang, dan ditanami kelapa. Sebagian tak berpenghuni. Ombak Pulau Bawa dikenal dunia selancar sejak liputan 1994.', 'Identitas bahari Nias Barat.', ['wNibar', 'xHinako']),
      place('Rumah adat dan megalit Sisarahili', 'Permukiman tradisional', 'Desa Sisarahili', 'Rumah adat beratap rumbia berdampingan dengan arca batu.', 'Warisan arsitektur dan batu yang hidup di tengah kampung.', ['wNibar', 'sMuseumNiasSites'], 'nias-barat/sisarahili'),
      place('Situs Onolimbu', 'Rumah adat dan megalit', 'Desa Onolimbu, Sirombu', 'Disebut sebagai lokasi rumah adat dan peninggalan megalit. Keterangan yang kami lihat baru ringkasan.', 'Tujuan budaya di pesisir Sirombu.', ['sMuseumNiasSites']),
      place('Pelabuhan nelayan Sirombu', 'Pesisir', 'Sirombu', 'Tempat nelayan mendaratkan tangkapan dan penghubung ke pulau-pulau.', 'Gerbang laut Nias Barat.', ['rGurita', 'wNibar']),
    ],
    traditions: [['famasulo', 'daerah', 'Kajiannya berlokasi di Sirombu.'], ['bolaNafo', 'daerah', 'Dikaji di Desa Fadorosifulubanua, Mandrehe Barat.'], ['hoho', 'komunitas', 'Tradisi lisan Ono Niha.']],
    foods: [['guritaNias', 'daerah', 'Hasil tangkapan nelayan Nias Barat.'], ['gowi', 'luas', 'Pangan Nias lintas wilayah.'], ['lehedalo', 'luas', 'Masakan Nias lintas wilayah.']],
    life: [
      topic('Berburu gurita dengan hati-hati', 'Nelayan gurita berangkat dengan sampan ke Samudra Hindia dan berupaya memakai alat yang tidak merusak terumbu, tempat gurita hidup. Mereka membutuhkan bantuan pengiriman dan pemasaran.', 'Menjaga karang berarti menjaga nafkah.', ['rGurita']),
      topic('Tolong-menolong', 'Kajian 2024 menggambarkan tolo-tolo sebagai kebiasaan saling bantu yang masih dijalankan di Fadorosifulubanua.', 'Kerja bersama menjadi jaring pengaman warga.', ['sBolaNafo']),
    ],
  },
  'kota-gunungsitoli': {
    identity: 'Gerbang Pulau Nias lewat bandara dan pelabuhan, rumah Museum Pusaka Nias dan gua berjejak manusia purba.',
    terrain: ['0–800 mdpl', 'Pesisir timur Nias', 'Perbukitan sempit rawan longsor'],
    places: [
      place('Museum Pusaka Nias', 'Museum', 'Jalan Yos Sudarso No. 134-A', 'Koleksinya dikumpulkan Pastor Johannes Hämmerle sejak 1972; pendirian museum disepakati ordo Kapusin pada 1990 dan kini dikelola Yayasan Pusaka Nias. Kegiatannya meluas ke pendidikan, penelitian, lingkungan, dan wisata berkelanjutan.', 'Pusat utama pelestarian budaya Nias, benda maupun takbenda.', ['xMuseumNias', 'rMpnRri'], 'own:0'),
      place('Gua Tögi Ndrawa', 'Situs arkeologi', 'Desa Lölöwönu Niko’otanö', 'Gua dengan jejak hunian manusia yang disebut sampai sekitar 12.000 tahun lalu. Cerita asal namanya terkait tempat persembunyian pendatang pada masa Jepang dan beredar dalam beberapa versi.', 'Salah satu bukti penting masa awal hunian Nias.', ['xTogiNdrawa', 'rTogiNdrawa']),
      place('Desa Adat Tumöri', 'Permukiman tradisional', 'Gunungsitoli Barat', 'Sekitar sepuluh rumah adat yang dapat dijangkau kira-kira 30 menit dari Bandara Binaka. Rumah-rumah ini tempat tinggal warga.', 'Contoh rumah adat Nias bagian utara yang dekat kota.', ['wGunungsitoli'], 'kota-gunungsitoli/tumori'),
      place('Taman Ya’ahowu', 'Ruang kota pesisir', 'Jalan Lagundri, pusat kota', 'Taman tepi laut yang dinamai dengan salam khas Nias.', 'Ruang berkumpul warga menghadap laut.', ['wGunungsitoli']),
    ],
    traditions: [['hoho', 'komunitas', 'Tradisi lisan Ono Niha.'], ['omoHada', 'daerah', 'Rumah adat masih ada di Tumöri.']],
    foods: [['gowi', 'luas', 'Pangan Nias lintas wilayah.'], ['hambaeNititi', 'luas', 'Lauk Nias lintas wilayah.'], ['lehedalo', 'luas', 'Masakan Nias lintas wilayah.']],
    life: [
      topic('Pasar di pintu masuk pulau', 'Kota ini punya pelabuhan dan bandara yang menjadi pintu masuk Pulau Nias. Foto memperlihatkan los pasarnya yang ramai.', 'Barang dan orang dari seluruh pulau bertemu di sini.', ['wGunungsitoli'], 'kota-gunungsitoli/pasar'),
      topic('Salam Ya’ahowu', 'Ya’ahowu menjadi salam khas Nias yang juga dipakai sebagai nama pesta dan taman. Ya’ahowu tercatat sebagai warisan budaya takbenda pada 2025.', 'Salam sehari-hari mengandung doa baik bagi lawan bicara.', ['wbtbList', 'wGunungsitoli']),
      topic('Pertanian dan laut', 'Sebagian besar warga bekerja di pertanian, perkebunan, kehutanan, perikanan, dan perdagangan. Padi sawah tanaman pangan terbesar; banyak yang menanam ubi jalar untuk daunnya sebagai pakan ternak. Data ini dari sekitar 2012.', 'Status kota tidak menghapus akar agraris.', ['wGunungsitoli']),
    ],
  },
};
