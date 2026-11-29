/** East coast and lowland areas. */
import { place, topic, type Enrichment } from './types';

export const EAST: Record<string, Enrichment> = {
  asahan: {
    identity: 'Daerah yang membentang dari jeram dan air terjun di hulu Sungai Asahan sampai pesisir Selat Malaka, dengan jejak Kesultanan Asahan dan perkebunan kolonial.',
    terrain: ['Pesisir Selat Malaka', 'Sungai Asahan', 'Perbukitan di barat', '0–1.000 mdpl'],
    places: [
      place('Air Terjun Ponot', 'Bentang alam', 'Desa Tangga, Kecamatan Aek Songsongan', 'Air terjun tiga tingkat dengan tinggi sekitar 250 meter di Sungai Ponot, anak Sungai Asahan, pada ketinggian sekitar 500 mdpl. Debitnya deras dan dasarnya dipenuhi batu besar.', 'Penanda alam paling dikenal dari wilayah hulu Asahan.', ['xPonot', 'wAsahan'], 'own:0'),
      place('Jeram Sungai Asahan', 'Sungai dan petualangan', 'Sekitar Desa Tangga, Aek Songsongan', 'Sungai sepanjang sekitar 147 kilometer ini keluar dari Danau Toba, melewati Porsea, dan bermuara di Selat Malaka dekat Tanjungbalai. Jeram di bagian hulunya dikenal pegiat arung jeram.', 'Sungai yang menghubungkan dataran tinggi Toba dengan pesisir; di hilirnya banjir kerap terjadi.', ['xSungaiAsahan', 'asahanJeram'], 'own:1'),
      place('Pelabuhan Bagan Asahan', 'Pesisir', 'Desa Bagan Asahan, Kecamatan Tanjung Balai', 'Pelabuhan di kawasan muara yang tercantum dalam daftar tempat wisata kabupaten. Perhatikan bahwa Kecamatan Tanjung Balai di sini bagian Kabupaten Asahan, bukan Kota Tanjungbalai.', 'Sisi pesisir Asahan, tempat sungai bertemu laut.', ['wAsahan']),
      place('Air Terjun Simonang-monang', 'Bentang alam', 'Desa Batu Anam, Kecamatan Rahuning', 'Salah satu dari beberapa air terjun yang tercantum dalam daftar objek wisata kabupaten. Daftar itu hanya memuat nama dan desanya.', 'Menunjukkan bahwa wilayah berbukit Asahan punya banyak air terjun selain Ponot.', ['wAsahan']),
    ],
    traditions: [
      ['sinandong', 'daerah', 'Namanya dalam daftar warisan budaya takbenda menyebut Asahan.'],
      ['tepungTawar', 'komunitas', 'Ritus Melayu; kajian yang kami lihat berlokasi di Rantauprapat, bukan di Asahan.'],
    ],
    foods: [
      ['gulaiMasam', 'daerah', 'Sumber menyebutnya sajian khas Tanjungbalai-Asahan.'],
      ['anyangPakis', 'luas', 'Hidangan Melayu pesisir timur yang juga disebut dijumpai di Asahan.'],
      ['buburPedas', 'komunitas', 'Hidangan Melayu pesisir timur.'],
    ],
    life: [
      topic('Perkebunan sebagai warisan kolonial', 'Pada akhir abad ke-19 Sumatra Timur menjadi salah satu kawasan perkebunan asing paling intensif. Asahan berubah ketika perusahaan kereta api Deli memperluas jalurnya dan investor membuka kebun karet, tembakau, dan teh. Sejumlah perusahaan perkebunan masih beroperasi.', 'Kebun skala besar adalah salah satu lapisan sejarah yang masih terlihat di bentang alam kabupaten.', ['wAsahan']),
      topic('Nelayan dan lahirnya Gubang', 'Gubang berkembang di kalangan Melayu Asahan, terutama nelayan. Namanya dikaitkan dengan “gebeng”, perahu dalam dialek setempat, dan legenda lisannya bercerita tentang nelayan yang menunggu angin di laut.', 'Pekerjaan di laut menjadi sumber cerita dan gerak kesenian.', ['xGubang'], 'heritage:gubang'),
      topic('Hulu, pesisir, dan banyak komunitas', 'Orang Melayu Asahan banyak tinggal di pesisir. Komunitas Batak banyak di bagian selatan, termasuk Batak Pardembanan di Bandar Pasir Mandoge, sementara kota Kisaran juga dihuni keluarga Tionghoa.', 'Bentang alam yang beragam berjalan beriringan dengan masyarakat yang majemuk.', ['wAsahan']),
    ],
  },
  'batu-bara': {
    identity: 'Pesisir Melayu yang dikenal lewat tenun songket, Istana Niat Lima Laras, dan Pesta Tapai menjelang Ramadan.',
    terrain: ['Dataran pantai Selat Malaka', 'Iklim pesisir 24–34 °C'],
    places: [
      place('Istana Niat Lima Laras', 'Bangunan bersejarah', 'Tanjung Tiram, di kawasan perkampungan nelayan', 'Istana Kerajaan Lima Laras yang pembangunannya berawal dari niat (nazar) Datuk Matyoeda. Bangunannya punya anjungan ke empat arah, 28 pintu, dan 66 pasang jendela. Lantai bawah beton berornamen Tionghoa dipakai bermusyawarah; lantai atas dari kayu menjadi tempat tinggal keluarga.', 'Peninggalan utama kerajaan Melayu pesisir di Batu Bara. Kisah nazarnya terkait larangan berdagang dari pemerintah kolonial.', ['xLimaLaras', 'limaLaras']),
      place('Pantai Sejarah', 'Pesisir', 'Desa Perupuk, Kecamatan Lima Puluh Pesisir', 'Kawasan pantai dengan konservasi tanaman tepi laut. Namanya dikaitkan dengan masa pendudukan Jepang, ketika lokasi ini dipakai sebagai pertahanan. Keterangan ini baru kami lihat sebagai ringkasan pencarian.', 'Tempat ingatan perang dan wisata pesisir bertemu; sebagian pantai di Batu Bara dikelola masyarakat.', ['sPantaiSejarah']),
      place('Pulau Pandang', 'Pulau', 'Selat Malaka, sekitar 15 mil laut dari Tanjung Tiram', 'Pulau berpantai batu besar yang dicapai dengan perahu motor sekitar dua jam. Keterangan ini baru kami lihat sebagai ringkasan pencarian.', 'Bagian laut dari wilayah Batu Bara.', ['sPulauPandang']),
      place('Desa Dahari Selebar', 'Pasar budaya musiman', 'Kecamatan Talawi', 'Di tepi jalan desa inilah pedagang Pesta Tapai berjualan selama sekitar sebulan sebelum Ramadan.', 'Tempat tradisi pasar yang dituturkan sudah berlangsung sejak sekitar 1760-an.', ['xPestaTapai'], 'batu-bara/dahari'),
    ],
    traditions: [
      ['tenunBatuBara', 'daerah', 'Kerajinan dan nama warisannya menyebut Batu Bara.'],
      ['tepungTawar', 'komunitas', 'Ritus Melayu; kajian yang kami lihat berlokasi di Rantauprapat.'],
    ],
    foods: [
      ['lemang', 'daerah', 'Lemang dijajakan di Pesta Tapai.'],
      ['anyangPakis', 'luas', 'Hidangan Melayu pesisir timur; bukan milik khusus Batu Bara.'],
      ['buburPedas', 'komunitas', 'Hidangan Melayu pesisir timur.'],
    ],
    life: [
      topic('Pasar yang datang setiap menjelang Ramadan', 'Selama kira-kira sebulan sampai sehari sebelum puasa, jalan Desa Dahari Selebar menjadi deretan kedai tapai ketan, tapai ubi, lemang, dan penganan Melayu.', 'Kalender ibadah, dapur rumah, dan perdagangan bertemu dalam satu keramaian tahunan.', ['xPestaTapai'], 'pestaTapai'),
      topic('Menenun songket', 'Songket Batu Bara ditenun dengan tangan sehingga satu kain memerlukan waktu lama. Kainnya lekat dengan busana pengantin Melayu, tetapi jumlah penenun yang menyusut membuat regenerasi menjadi persoalan.', 'Kerajinan rumah menghubungkan nafkah dengan identitas Melayu pesisir.', ['sSongket', 'wbtbList'], 'tenunBatuBara'),
    ],
  },
  'deli-serdang': {
    identity: 'Wilayah bekas Kesultanan Deli dan Serdang yang mengelilingi Medan: dari tambak dan kampung nelayan di pesisir sampai mata air panas di kaki pegunungan.',
    terrain: ['Pantai timur', 'Dataran rendah berkebun', 'Perbukitan Sibolangit', 'Danau vulkanik kecil'],
    places: [
      place('Benteng Putri Hijau', 'Situs arkeologi', 'Desa Deli Tua, Kecamatan Namorambe', 'Benteng tanah di lahan sekitar 1.500 × 400 meter yang memanfaatkan kontur sungai. Dindingnya selebar 4–5 meter dan sisa parit masih ada. Penelitian menemukan keramik Tiongkok, tembikar, dan uang dirham Aceh, serta menunjukkan situs dipakai sejak sekitar abad ke-8 sampai ke-17.', 'Diperkirakan sebagai pusat Kerajaan Aru; tafsir tentang kerajaan ini masih dikaji. Ditetapkan sebagai cagar budaya provinsi pada 2019.', ['xPutriHijau', 'putriHijauBerita']),
      place('Museum Daerah Deli Serdang', 'Museum', 'Tanjung Garbus I, Lubuk Pakam', 'Museum tiga lantai berkonsep “Itik Pulang Petang” dari filosofi Melayu: sejarah dan dua kesultanan di lantai bawah, koleksi Kesultanan Serdang di lantai dua, serta masa setelah kemerdekaan di lantai tiga. Dibangun sejak 2001.', 'Tempat paling ringkas untuk mengenal dua kesultanan dan komunitas daerah ini.', ['xMuseumDs', 'rMuseumDsRri'], 'own:0'),
      place('Danau Linting', 'Danau vulkanik', 'Desa Durian IV Mbelang, Kecamatan STM Hulu', 'Danau bergaris tengah sekitar 240 meter dengan air toska yang dipengaruhi belerang. Airnya hangat dan berbau belerang, sehingga tidak dipakai berenang. Kedalamannya belum terukur pasti.', 'Jejak aktivitas vulkanik di wilayah perbukitan Deli Serdang.', ['xLinting'], 'deli-serdang/linting'),
      place('Kawasan Sibolangit', 'Pegunungan dan air', 'Kecamatan Sibolangit', 'Data 2024 yang dikutip mencatat 44 lokasi wisata di kecamatan ini, terbanyak di kabupaten, antara lain Air Terjun Dwi Warna, mata air panas, dan Lau Mentar.', 'Pintu pegunungan antara Medan dan Dataran Tinggi Karo.', ['wDeliSerdang']),
    ],
    traditions: [
      ['tepungTawar', 'komunitas', 'Ritus Melayu; kajian yang kami lihat berlokasi di Rantauprapat.'],
      ['ketoprakDor', 'komunitas', 'Kesenian orang Jawa Deli di Sumatra Timur; bukan khusus satu kabupaten.'],
      ['uisKaro', 'komunitas', 'Komunitas Karo termasuk penduduk lama wilayah ini.'],
    ],
    foods: [['anyangPakis', 'luas', 'Anyang Deli adalah variasi anyang Melayu Deli.']],
    life: [
      topic('Laut, sungai, dan kolam', 'Pada 2024 tercatat ribuan nelayan laut dan lebih dari sepuluh ribu pembudidaya ikan. Pantai Labu menjadi penghasil ikan laut terbesar, sedangkan Biru-Biru menonjol pada ikan kolam.', 'Pesisir dan pedalaman sama-sama hidup dari air, dengan cara yang berbeda.', ['wDeliSerdang']),
      topic('Industri rumahan', 'Usaha kecil mengisi sebagian besar industri: keripik ubi, opak, gula aren, tenun, gerabah, anyaman bambu, dan sulaman.', 'Hasil kebun diolah menjadi sumber nafkah keluarga.', ['wDeliSerdang']),
      topic('Dua kesultanan dan penduduk dari banyak asal', 'Deli Serdang pernah berada di bawah Kesultanan Deli dan Serdang. Kini warganya antara lain Jawa, Melayu, berbagai komunitas Batak termasuk Karo, Tionghoa, Minangkabau, Nias, Aceh, dan Tamil.', 'Lagu dan tari daerah yang dicatat pun datang dari Melayu Deli dan Karo.', ['wDeliSerdang']),
    ],
  },
  langkat: {
    identity: 'Pusat Kesultanan Langkat di Tanjung Pura sekaligus gerbang Taman Nasional Gunung Leuser lewat Bukit Lawang dan Tangkahan.',
    terrain: ['Pesisir timur', 'Perkebunan', 'Hutan hujan Leuser', 'Berbatasan dengan Aceh'],
    places: [
      place('Masjid Azizi', 'Tempat ibadah bersejarah', 'Tanjung Pura', 'Masjid Kesultanan Langkat yang mulai dibangun pada 1889 atas perintah Sultan Abdul Aziz. Arsitekturnya disebut mengilhami Masjid Zahir di Kedah, Malaysia.', 'Peninggalan paling nyata Kesultanan Langkat di pusat budaya Melayunya.', ['xAzizi', 'azizi'], 'own:0'),
      place('Bukit Lawang', 'Ekowisata', 'Kecamatan Bohorok', 'Kampung di tepi Sungai Bahorok, di lingkup Taman Nasional Gunung Leuser. Pusat rehabilitasi orangutan didirikan pada 1973. Banjir bandang 2003 menghancurkan kawasan ini dan menewaskan 239 orang; kawasan dibuka kembali pada 2004.', 'Mengajarkan hubungan antara hutan, satwa, dan keselamatan warga; banjir itu dikaitkan dengan pembalakan liar.', ['xBukitLawang'], 'langkat/bukit-lawang'),
      place('Tangkahan', 'Ekowisata', 'Tepi Taman Nasional Gunung Leuser', 'Kawasan sungai dan hutan yang disebut sebagai tujuan ekowisata andalan kabupaten, dikenal antara lain karena gajah Sumatra.', 'Contoh wisata alam yang bertumpu pada pemandu dan pengelolaan setempat. Menjaga jarak dari satwa tetap penting.', ['wLangkat'], 'langkat/tangkahan'),
    ],
    traditions: [
      ['dulang', 'daerah', 'Sumber menyebutnya tari Melayu di Kabupaten Langkat.'],
      ['tepungTawar', 'komunitas', 'Ritus Melayu; kajian yang kami lihat berlokasi di Rantauprapat.'],
      ['ketoprakDor', 'komunitas', 'Warisan orang Jawa Deli di Sumatra Timur.'],
    ],
    foods: [
      ['halua', 'daerah', 'Sumber menyebut halua kudapan khas Melayu Langkat.'],
      ['anyangPakis', 'luas', 'Anyang dikenal luas di pesisir timur Melayu.'],
    ],
    life: [
      topic('Manisan untuk hari raya', 'Halua dibuat dari pepaya, gelugur, kolang-kaling, cabai, wortel, dan aneka buah serta sayur lain. Ia disebut hidangan wajib pada hari raya, Isra Mikraj, dan Maulid Nabi.', 'Hasil kebun diawetkan menjadi suguhan yang menandai hari penting.', ['xHalua'], 'heritage:halua'),
      topic('Kebun dan hutan', 'Pertanian, kehutanan, dan perikanan menjadi penyumbang terbesar ekonomi kabupaten pada 2024; sawit dan karet termasuk komoditas ekspor utama.', 'Kebun yang luas berdampingan dengan taman nasional, sehingga batas keduanya penting.', ['wLangkat'], 'langkat/karet'),
      topic('Dedeng, suara orang Melayu Langkat', 'Dedeng dikaji sebagai tradisi vokal Melayu Langkat dan tercatat sebagai warisan budaya takbenda pada 2024.', 'Tradisi lisan menyimpan cara bertutur yang tidak tergantikan oleh teks.', ['wbtbList']),
    ],
  },
  'serdang-bedagai': {
    identity: 'Pesisir dan kebun di bekas wilayah Serdang, dikenal lewat Masjid Raya Sulaimaniyah, pulau-pulau pantai timur, dan dodol Pasar Bengkel.',
    terrain: ['Pantai timur', 'Dataran rendah', 'Pulau kecil di Selat Malaka'],
    places: [
      place('Masjid Raya Sulaimaniyah', 'Tempat ibadah bersejarah', 'Perbaungan', 'Masjid peninggalan Kesultanan Serdang, yang pusat pemerintahannya berada di Perbaungan. Foto yang kami punya memperlihatkan papan keterangan di lokasi, bukan bangunan utuhnya.', 'Penanda sejarah Kesultanan Serdang di wilayah ini.', ['sulaimaniyah', 'wDeliSerdang'], 'own:0'),
      place('Replika Istana Kesultanan Serdang', 'Bangunan budaya', 'Perbaungan', 'Bangunan tiruan istana, bukan istana asli. Tercantum dalam daftar wisata religi dan budaya kabupaten.', 'Cara masa kini membayangkan kembali pusat kesultanan.', ['wSergai']),
      place('Pulau Berhala', 'Pulau terluar', 'Selat Malaka', 'Pulau kecil yang tercantum sebagai wisata alam kabupaten. Jangan tertukar dengan pulau bernama sama di Sabah, Malaysia.', 'Bagian laut dari wilayah Serdang Bedagai.', ['wSergai'], 'serdang-bedagai/berhala'),
      place('Pasar Bengkel', 'Sentra oleh-oleh', 'Desa Bengkel, Perbaungan', 'Deretan toko di tepi jalan yang hampir semuanya menjual dodol, ditambah halua, keripik, dan penganan lain.', 'Contoh bagaimana satu kampung dikenal lewat satu olahan.', ['rDodolBengkel'], 'dodolBengkel'),
      place('Pantai Sialang Buah', 'Pesisir', 'Pesisir timur kabupaten', 'Salah satu dari deretan pantai yang tercantum dalam daftar wisata alam kabupaten.', 'Mewakili garis pantai panjang di sisi Selat Malaka.', ['wSergai']),
    ],
    traditions: [['tepungTawar', 'komunitas', 'Ritus Melayu; kajian yang kami lihat berlokasi di Rantauprapat.']],
    foods: [
      ['dodolBengkel', 'daerah', 'Dodol Pasar Bengkel di Perbaungan.'],
      ['anyangPakis', 'daerah', 'Anyang disebut sebagai kuliner khas Serdang Bedagai.'],
      ['gulaiLomak', 'daerah', 'Disebut sebagai kuliner khas Serdang Bedagai.'],
      ['buburPedas', 'daerah', 'Bubur podas disebut sebagai pasangan anyang di sini.'],
    ],
    life: [
      topic('Pasar dodol dan jalan tol', 'Banyak keluarga di Desa Bengkel bergantung pada dodol. Setelah jalan tol dibuka, kendaraan yang singgah berkurang dan sebagian toko tutup.', 'Perubahan jalur transportasi langsung mengubah nafkah dan kebiasaan membeli oleh-oleh.', ['rDodolBengkel'], 'dodolBengkel'),
      topic('Kampung budaya', 'Daftar wisata kabupaten menyebut Kampung Budaya Melayu di Tanjung Beringin, serta kampung budaya Jawa dan Banjar.', 'Menunjukkan beberapa komunitas yang hidup berdampingan, tanpa satu pun mewakili seluruh kabupaten.', ['wSergai']),
    ],
  },
  labuhanbatu: {
    identity: 'Daerah aliran Sungai Bilah dan Barumun dengan Rantauprapat sebagai pusatnya, tempat jejak Kerajaan Bilah dan Panai.',
    terrain: ['Sungai Bilah dan Barumun', 'Muara dan pesisir Panai', 'Perkebunan', 'Air terjun di perbukitan'],
    places: [
      place('Masjid Agung Rantauprapat', 'Tempat ibadah', 'Jalan Ahmad Yani, Rantauprapat', 'Masjid utama kota yang dalam kajian dikaitkan dengan sejarah Kesultanan Bilah. Kajian itu baru kami lihat sebagian, sehingga riwayat rincinya tidak kami uraikan.', 'Landmark kota dan pintu masuk untuk mengenal Kesultanan Bilah.', ['rantauprapat', 'bilahSejarah'], 'own:0'),
      place('Labuhan Bilik', 'Kota sungai lama', 'Kawasan Panai di muara', 'Permukiman tepi air yang foto arsipnya memperlihatkan deretan rumah dan perahu. Satu sumber menyebut peninggalan lamanya masih bisa dilihat.', 'Mengingatkan bahwa sungai dahulu menjadi jalan utama perdagangan.', ['wLabuhanbatu'], 'labuhanbatu/labuhan-bilik'),
      place('Air Terjun Linggahara', 'Bentang alam', 'Kecamatan Rantau Selatan', 'Juga disebut Air Terjun Baru; tercantum sebagai objek wisata kabupaten.', 'Ruang alam yang dekat dengan pusat kabupaten.', ['wLabuhanbatu']),
      place('Pulau Sikantan', 'Pulau sungai', 'Desa Tanjung Sarang Elang, Panai Hulu', 'Pulau di aliran sungai yang tercantum sebagai objek wisata. Kami belum menemukan sumber yang cukup untuk menguraikannya lebih jauh.', 'Bagian dari bentang sungai di kawasan Panai.', ['wLabuhanbatu']),
    ],
    traditions: [['tepungTawar', 'daerah', 'Kajian yang kami lihat berlokasi di Rantauprapat.']],
    foods: [['anyangPakis', 'daerah', 'Sumber menyebut anyang pakis berasal dari Melayu Labuhanbatu.'], ['buburPedas', 'komunitas', 'Pasangan anyang pada tradisi Melayu pesisir timur.']],
    life: [
      topic('Melayu pesisir dan pendatang', 'Orang Melayu disebut penduduk asli dan banyak tinggal di kecamatan Panai serta Bilah Hilir. Menurut sensus 2010 yang dikutip, komunitas Batak dan Jawa kini jumlahnya jauh lebih besar.', 'Adat Melayu tetap menjadi rujukan di tengah masyarakat yang berubah.', ['wLabuhanbatu']),
      topic('Berbagi bubur pedas saat Ramadan', 'Di pesisir timur, bubur pedas lazim dibagikan dan disantap saat berbuka bersama anyang pakis.', 'Satu hidangan menjadi alasan berkumpul.', ['rAnyangPakis'], 'heritage:buburPedas'),
    ],
  },
  'labuhanbatu-selatan': {
    identity: 'Bekas pusat Kesultanan Kotapinang di pedalaman pantai timur, kini daerah perkebunan yang berbatasan dengan Tapanuli bagian selatan.',
    terrain: ['Dataran pedalaman', 'Aliran sungai', 'Perkebunan'],
    places: [
      place('Istana Bahran', 'Puing istana', 'Jalan Istana, Kotapinang', 'Sisa istana penguasa Kotapinang: tangga dan lengkung beton yang kini tinggal reruntuhan. Foto arsip memperlihatkan bentuknya ketika masih utuh.', 'Bukti paling nyata Kesultanan Kota Pinang, yang menurut keturunannya berdiri sejak sekitar abad ke-16 atau ke-17.', ['bahran', 'rKotapinang', 'sKotapinangJurnal'], 'own:0'),
      place('Pemandian Pandayangan Indah (Sampuran)', 'Wisata air', 'Desa Ulumahuam, Kecamatan Silangkitang', 'Pemandian alam yang tercantum dalam daftar objek wisata kabupaten.', 'Ruang rekreasi air warga.', ['wLabusel']),
      place('Danau Simatahari', 'Danau buatan', 'Desa Padangri, Kecamatan Kotapinang', 'Danau buatan yang tercantum dalam daftar objek wisata.', 'Contoh ruang wisata yang dibentuk manusia di dekat ibu kota.', ['wLabusel']),
      place('Pusat Pelatihan Gajah', 'Konservasi', 'Desa Bukit Tujuh, Kecamatan Torgamba', 'Tercantum sebagai objek wisata. Kami belum menemukan keterangan tentang pengelolaan atau keadaannya sekarang.', 'Terkait hubungan manusia dengan satwa di kawasan perkebunan.', ['wLabusel']),
    ],
    traditions: [
      ['tepungTawar', 'komunitas', 'Ritus Melayu; kajian yang kami lihat berlokasi di Rantauprapat.'],
      ['marsialapari', 'komunitas', 'Adat Angkola dan Mandailing, komunitas yang banyak di wilayah ini dan tetangganya.'],
    ],
    foods: [['anyangPakis', 'komunitas', 'Hidangan Melayu pesisir timur.'], ['alame', 'komunitas', 'Penganan komunitas Mandailing.']],
    life: [
      topic('Mengingat kesultanan', 'Keturunan Kesultanan Kota Pinang dan pegiat budaya mendorong sejarahnya diajarkan kepada generasi muda, sementara istananya tinggal puing.', 'Ingatan keluarga menjadi sumber penting, tetapi tetap perlu diperiksa dengan arsip.', ['rKotapinang'], 'labuhanbatu-selatan/istana-arsip'),
      topic('Adat yang saling memengaruhi', 'Sebuah kajian mencatat perkawinan warga Mandailing di Kotapinang dipengaruhi kuat budaya Melayu, sampai manortor dengan gordang sambilan tidak lagi dijalankan sebagian orang.', 'Adat berubah ketika komunitas hidup lama di lingkungan budaya lain.', ['wLabusel']),
    ],
  },
  'labuhanbatu-utara': {
    identity: 'Wilayah Kualuh, bekas Kesultanan Kualuh, dari muara di timur sampai air terjun dan bukit kapur di pedalaman.',
    terrain: ['Aliran Sungai Kualuh', 'Dataran perkebunan', 'Bukit kapur dan gua'],
    places: [
      place('Masjid peninggalan Kesultanan Kualuh', 'Tempat ibadah bersejarah', 'Kawasan Kualuh', 'Masjid yang dikaji sebagai peninggalan Kesultanan Kualuh. Kami baru membaca abstraknya, dan belum punya foto bangunannya.', 'Landmark yang menghubungkan daerah ini dengan sejarah kesultanan.', ['kualuh', 'wLabura']),
      place('Gua Tapak Tilas', 'Gua', 'Desa Kuala Beringin, Kualuh Hulu', 'Gua yang tercantum dalam daftar tempat wisata kabupaten.', 'Bagian dari bentang batu di pedalaman.', ['wLabura']),
      place('Air Terjun Tombak Tampayan', 'Bentang alam', 'Pindoan, Kecamatan Na IX-X', 'Salah satu dari beberapa air terjun di Na IX-X yang tercantum dalam daftar wisata.', 'Kecamatan Na IX-X menjadi pusat air terjun, bukit, dan gua kabupaten ini.', ['wLabura']),
      place('Bukit Kapur dan Gua Kaca', 'Bentang batuan', 'Desa Meranti Omas, Na IX-X', 'Dua lokasi berdekatan yang tercantum dalam daftar wisata kabupaten.', 'Menunjukkan wajah pedalaman yang berbeda dari pesisir.', ['wLabura']),
    ],
    traditions: [['tepungTawar', 'komunitas', 'Ritus Melayu; kajian yang kami lihat berlokasi di Rantauprapat.']],
    foods: [['anyangPakis', 'komunitas', 'Hidangan Melayu pesisir timur.'], ['buburPedas', 'komunitas', 'Hidangan Melayu pesisir timur.']],
    life: [
      topic('Hidup di wilayah pemekaran yang majemuk', 'Kabupaten ini dibentuk pada 2008 dengan ibu kota Aek Kanopan. Penduduknya mencakup komunitas Melayu, Batak, Jawa, dan lainnya.', 'Materi budaya khusus kabupaten ini masih sedikit; yang tampil di atas sebagian besar berasal dari komunitas yang lebih luas.', ['wLabura']),
    ],
  },
  'kota-binjai': {
    identity: 'Kota di antara Medan dan Langkat yang dijuluki Kota Rambutan, dengan stasiun peninggalan jalur kereta Deli.',
    terrain: ['Dataran rendah sekitar 28 mdpl', 'Sungai Bingai dan Mencirim'],
    places: [
      place('Stasiun Binjai', 'Warisan transportasi', 'Jalan Ikan Paus, Binjai Timur', 'Dahulu bernama Stasiun Timbang Langkat dan menjadi persimpangan jalur ke Besitang dan Kuala. Kedua jalur itu kini tidak aktif; reaktivasi jalur ke Besitang direncanakan.', 'Peninggalan jaringan kereta masa kolonial dan termasuk bangunan yang ditetapkan sebagai cagar budaya kota.', ['xStasiunBinjai', 'sBinjaiCagar'], 'own:0'),
      place('Masjid Raya Binjai', 'Tempat ibadah bersejarah', 'Pusat kota', 'Termasuk lima bangunan yang ditetapkan Pemerintah Kota Binjai sebagai cagar budaya lewat keputusan wali kota 2021.', 'Salah satu peninggalan yang dilindungi secara resmi.', ['sBinjaiCagar']),
      place('Pusat Pasar Tavip', 'Pasar tradisional', 'Kecamatan Binjai Kota', 'Pasar tradisional terbesar di kota, melayani penjual dan pembeli dari Binjai dan Langkat.', 'Simpul dagang tempat hasil kebun sekitar dipertemukan dengan warga kota.', ['wBinjai']),
    ],
    traditions: [['tepungTawar', 'komunitas', 'Ritus Melayu; kajian yang kami lihat berlokasi di Rantauprapat.']],
    foods: [['rambutan', 'daerah', 'Buah yang memberi julukan kota.'], ['anyangPakis', 'komunitas', 'Hidangan Melayu pesisir timur.']],
    life: [
      topic('Musim rambutan di teras rumah', 'Banyak rumah punya pohon rambutan. Ketika musim tiba, buahnya diikat dan dijual di depan rumah atau di trotoar.', 'Julukan kota lahir dari kebiasaan sehari-hari, bukan hanya dari kebun besar.', ['rBinjaiOleh'], 'own:4'),
      topic('Kota dagang dan industri', 'Perdagangan dan jasa berpusat di Binjai Kota, industri di Binjai Utara yang juga punya kawasan minyak dan gas, sementara timur dan selatan lebih agraris. Data ekonomi ini relatif lama.', 'Pembagian ruang kota memperlihatkan peralihan dari kota perkebunan.', ['wBinjai']),
    ],
  },
  'kota-medan': {
    identity: 'Kota terbesar di Sumatra: istana Melayu Deli, rumah saudagar Tionghoa, kuil dan gereja bergaya India, serta dapur dari banyak komunitas.',
    terrain: ['Dataran miring ke utara, 2,5–37,5 mdpl', 'Sungai Deli dan Babura', 'Pelabuhan Belawan'],
    places: [
      place('Istana Maimun', 'Istana', 'Jalan Brigjen Katamso, Medan Maimun', 'Istana Kesultanan Deli yang dibangun 1888–1891 atas perintah Sultan Ma’moen Al Rasyid, dengan rancangan Theodoor van Erp. Dua lantai, 30 ruangan, memadukan unsur Melayu, Islam, Spanyol, India, Belanda, dan Italia.', 'Ikon kota dan penanda Kesultanan Deli.', ['xMaimun'], 'kota-medan/maimun'),
      place('Masjid Raya Al-Mashun', 'Tempat ibadah bersejarah', 'Berdekatan dengan Istana Maimun', 'Dibangun 1906–1909, berdenah segi delapan, memadukan gaya Timur Tengah, India, dan Spanyol. Dibiayai Kesultanan Deli bersama Deli Maatschappij dan pengusaha Tjong A Fie.', 'Satu rangkaian dengan istana, dan memperlihatkan siapa saja penyandang dana di Medan masa itu.', ['xAlmashun'], 'kota-medan/al-mashun'),
      place('Rumah Tjong A Fie', 'Rumah bersejarah', 'Jalan Ahmad Yani, Kesawan', 'Rumah keluarga saudagar Tjong A Fie di kawasan Kesawan, disebut dalam daftar bangunan bersejarah kota.', 'Jejak peran orang Tionghoa dalam pertumbuhan Medan.', ['wMedanKota'], 'pic:tjong-a-fie'),
      place('Kawasan Kesawan', 'Kawasan kota tua', 'Medan Barat', 'Deretan bangunan lama, termasuk gedung London Sumatra dan ruko yang mengingatkan pada Penang dan Singapura. Malam hari sebagian menjadi pusat jajanan.', 'Wajah kota dagang masa perkebunan yang masih dipakai.', ['wMedanKota'], 'kota-medan/kesawan'),
      place('Museum Negeri Sumatera Utara', 'Museum', 'Jalan H.M. Joni No. 51', 'Batu pertamanya diletakkan Presiden Soekarno pada 1954, diresmikan 1982. Koleksinya mencakup prasejarah dan warisan berbagai komunitas Sumatra Utara; hingga 2005 tercatat 6.799 koleksi.', 'Tempat melihat kebudayaan seluruh provinsi dalam satu gedung.', ['xMuseumSumut'], 'kota-medan/museum'),
      place('Graha Maria Annai Velangkanni', 'Tempat ibadah', 'Jalan Sakura III', 'Gereja Katolik bergaya India-Mughal yang dibuka 2005, dengan menara tujuh tingkat bergaya gopuram dan miniatur rumah adat Karo dan Toba di gerbangnya.', 'Perjumpaan devosi asal Tamil Nadu dengan unsur lokal.', ['xVelangkanni'], 'kota-medan/velangkanni'),
    ],
    traditions: [
      ['tepungTawar', 'komunitas', 'Ritus Melayu; kajian yang kami lihat berlokasi di Rantauprapat.'],
      ['ketoprakDor', 'komunitas', 'Warisan orang Jawa Deli di Sumatra Timur.'],
      ['opera', 'luas', 'Pertunjukan keliling Batak; disebut di sini sebagai kesenian lintas daerah.'],
    ],
    foods: [['anyangPakis', 'komunitas', 'Anyang Deli adalah variasi Melayu Deli yang mudah ditemui di sekitar Medan.']],
    life: [
      topic('Makanan langka yang muncul saat Ramadan', 'Anyang Deli disebut makin jarang, kecuali pada bulan puasa ketika pedagang berjualan di halaman Istana Maimun menjelang berbuka.', 'Ruang bersejarah menjadi pasar musiman yang menjaga resep tetap beredar.', ['rAnyangDeli']),
      topic('Adat Melayu Deli dalam pernikahan', 'Foto ini memperlihatkan pengantin berbusana Melayu Deli saling menyuapi manisan. Tata cara tiap keluarga dapat berbeda, dan kami tidak menguraikan urutan upacaranya tanpa sumber.', 'Busana dan suapan menjadi cara terlihat bagaimana adat hadir di kota modern.', ['wMedanKota'], 'kota-medan/pengantin-melayu'),
      topic('Dapur banyak komunitas', 'Satu kota menyajikan masakan Batak, Minangkabau, Aceh, Tionghoa, India, dan Melayu. Daerah sekitar Jalan Zainul Arifin dikenal sebagai permukiman warga keturunan India; sumber yang kami baca masih memakai sebutan lama “Kampung Keling”.', 'Keragaman Medan paling mudah dikenali di meja makan.', ['wMedanKota']),
    ],
  },
  'kota-tanjungbalai': {
    identity: 'Kota pelabuhan di pertemuan Sungai Silau dan Sungai Asahan yang dijuluki Kota Kerang.',
    terrain: ['Pesisir datar 0–3 mdpl', 'Pertemuan Sungai Silau dan Asahan', 'Pelabuhan Teluk Nibung'],
    places: [
      place('Masjid Raya Sultan Ahmadsyah', 'Tempat ibadah bersejarah', 'Tanjungbalai', 'Masjid Kesultanan Asahan yang dibangun atas gagasan Sultan Ahmadsyah; sumber menyebut pengerjaan sekitar 1884–1886. Dahulu juga berfungsi sebagai bagian dari kerajaan, kini cagar budaya.', 'Disebut lebih tua daripada Masjid Raya Al-Mashun di Medan.', ['xAhmadsyah', 'ahmadsyah']),
      place('Pelabuhan Teluk Nibung', 'Pelabuhan', 'Kecamatan Teluk Nibung', 'Disebut pelabuhan tertua kedua di Sumatra Utara setelah Belawan, ramai sejak masa kolonial karena dekat Malaysia, Singapura, dan Thailand.', 'Menjelaskan mengapa kota ini lama menjadi kota dagang.', ['wTanjungbalai']),
      place('Water Front Sungai Asahan', 'Ruang tepi sungai', 'Ujung kota, di tepi Sungai Asahan', 'Ruang terbuka tepi sungai yang tercantum sebagai objek wisata kota. Foto arsip memperlihatkan kota dan sungainya pada masa lalu.', 'Tempat melihat hubungan kota dengan sungainya.', ['wTanjungbalai'], 'own:1'),
    ],
    traditions: [['tepungTawar', 'komunitas', 'Ritus Melayu; kajian yang kami lihat berlokasi di Rantauprapat.']],
    foods: [
      ['gulaiMasam', 'daerah', 'Sajian khas Tanjungbalai-Asahan.'],
      ['anyangPakis', 'daerah', 'Termasuk makanan khas yang disebut untuk Tanjungbalai.'],
      ['buburPedas', 'komunitas', 'Satu kajian mengaitkan asalnya dengan Melayu Tanjungbalai-Asahan.'],
    ],
    life: [
      topic('Kota Kerang yang kerangnya berkurang', 'Julukan itu lahir dari hasil kerang yang dulu melimpah. Produksinya disebut menurun jauh karena ekosistem yang tidak lagi mendukung. Perayaan hari jadi kota dikenal sebagai Pesta Kerang.', 'Identitas kota terikat pada kesehatan perairannya.', ['rKotaKerang', 'wTanjungbalai']),
      topic('Berbalas pantun di pernikahan', 'Berbalas pantun masih menjadi bagian upacara perkawinan Melayu di kota ini.', 'Kemahiran bertutur menjadi bagian dari tata cara menyambut keluarga.', ['wTanjungbalai']),
    ],
  },
  'kota-tebing-tinggi': {
    identity: 'Kota persimpangan lintas Sumatra yang dikenal sebagai Kota Lemang dan, sejak 2025, lewat mi rebusnya dalam daftar warisan budaya.',
    terrain: ['Dataran rendah', 'Empat sungai, antara lain Sungai Padang dan Bahilang'],
    places: [
      place('Deretan penjual lemang', 'Sentra kuliner', 'Jalan K.H. Ahmad Dahlan (dikenal sebagai Jalan Tjong A Fie), seberang Masjid Raya', 'Pusat penjualan lemang kota, tempat ruas bambu berisi ketan dibakar dan dijajakan.', 'Wajah paling mudah dikenali dari julukan Kota Lemang.', ['wTebing']),
      place('Stasiun Tebing Tinggi', 'Warisan transportasi', 'Pusat kota', 'Stasiun di persimpangan jalur kereta. Foto memperlihatkan peron dan emplasemennya.', 'Kota ini tumbuh sebagai simpul jalan dan rel lintas Sumatra.', ['wTebing'], 'own:1'),
      place('Masjid Raya Nur Addin', 'Tempat ibadah', 'Pusat kota', 'Masjid raya kota. Kami hanya memiliki foto menaranya.', 'Patokan kawasan pusat kota dan sentra lemang.', ['wTebing'], 'own:2'),
    ],
    traditions: [['tepungTawar', 'komunitas', 'Ritus Melayu; kajian yang kami lihat berlokasi di Rantauprapat.']],
    foods: [['mieRebusTebing', 'daerah', 'Namanya dalam daftar warisan menyebut Tebing Tinggi.']],
    life: [
      topic('Dari lemang ke kue kacang', 'Lemang batok melekat pada kota; sejak sekitar 2005 kue kacang juga menjadi oleh-oleh, banyak dijual di Pasar Mini.', 'Identitas kuliner kota terus bertambah, tidak berhenti pada satu makanan.', ['wTebing'], 'own:0'),
      topic('Halua pada acara adat dan Lebaran', 'Halua, manisan Melayu dari pepaya, cabai, paria, dan bahan lain, disebut tetap hadir pada upacara adat dan hari raya walau bukan barang dagangan utama.', 'Resep rumah bertahan karena dibutuhkan pada hari tertentu.', ['wTebing', 'xHalua']),
    ],
  },
};
