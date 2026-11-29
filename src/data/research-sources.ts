/**
 * References added while enriching the 33 area pages.
 * READ: the page text was retrieved and read. SEARCHED: only a web-search summary was seen.
 * `SEARCH_ONLY` keys are therefore shown with the weaker check label.
 */
import type { Source } from './sources';

const wiki = (title: string): Source => ({
  title,
  publisher: `Wikipedia bahasa Indonesia: ${title}`,
  url: `https://id.wikipedia.org/wiki/${encodeURI(title.replace(/ /g, '_'))}`,
  type: 'Ensiklopedia',
});

const page = (title: string, publisher: string, url: string, type: Source['type'] = 'Pers'): Source => ({ title, publisher, url, type });

export const READ_SOURCES = {
  wbtbList: wiki('Daftar Warisan Budaya Takbenda Indonesia'),

  // Places
  xPonot: wiki('Air Terjun Ponot'), xSungaiAsahan: wiki('Sungai Asahan'), xLimaLaras: wiki('Istana Niat Lima Laras'),
  xTwi: wiki('Taman Wisata Iman Dairi'), xSilahisabungan: wiki('Silahisabungan, Dairi'), xPutriHijau: wiki('Benteng Putri Hijau'),
  xBukitLawang: wiki('Bukit Lawang'), xAzizi: wiki('Masjid Azizi'), xMuseumDs: wiki('Museum Deli Serdang'), xLinting: wiki('Danau Linting'),
  xSinabung: wiki('Gunung Sinabung'), xSibayak: wiki('Gunung Sibayak'), xLingga: wiki('Lingga, Simpang Empat, Karo'),
  xLauKawar: wiki('Danau Lau Kawar'), xMuseumKaro: wiki('Museum Pusaka Karo'), xBahal: wiki('Candi Bahal'), xSipamutung: wiki('Candi Sipamutung'),
  xBawomataluo: wiki('Bawomataluo, Fanayama, Nias Selatan'), xOmoSebua: wiki('Omo Sebua'), xSorake: wiki('Sorake'),
  xHinako: wiki('Kepulauan Hinako'), xMuseumNias: wiki('Museum Pusaka Nias'), xTogiNdrawa: wiki('Tögi Ndrawa'),
  xSiallagan: wiki('Huta Siallagan'), xSimanindo: wiki('Museum Huta Bolon Simanindo'), xTomok: wiki('Tomok, Simanindo, Samosir'),
  xPusukBuhit: wiki('Pusuk Buhit'), xEfrata: wiki('Air Terjun Efrata'), xMuseumSimalungun: wiki('Museum Simalungun'),
  xMursala: wiki('Pulau Mursala'), xSalibKasih: wiki('Salib Kasih'), xSigura: wiki('Air Terjun Sigura-gura'),
  xSinggolom: wiki('Bukit Singgolom'), xMaimun: wiki('Istana Maimun'), xAlmashun: wiki('Masjid Raya Al-Mashun'),
  xVelangkanni: wiki('Graha Maria Annai Velangkanni'), xMuseumSumut: wiki('Museum Sumatera Utara'), xPoncan: wiki('Pulau Poncan'),
  xAhmadsyah: wiki('Masjid Raya Sultan Ahmadsyah'), xStasiunBinjai: wiki('Stasiun Binjai'), xLumbini: wiki('Taman Alam Lumbini'),

  // Traditions
  xGordang: wiki('Gordang Sambilan'), xFahombo: wiki('Fahombo'), xMaena: wiki('Maena'), xMoyo: wiki('Tari Moyo'),
  xFaluaya: wiki('Tari Faluaya'), xGubang: wiki('Tari Gubang'), xDulang: wiki('Tari Dulang'), xKerjaTahun: wiki('Kerja Tahun'),
  xErpangir: wiki('Erpangir ku lau'), xPisoSurit: wiki('Piso Surit'), xRondang: wiki('Rondang Bintang'), xHoli: wiki('Mangongkal holi'),
  xUis: wiki('Uis Gara'), xPustaha: wiki('Pustaha'), xOperaBatak: wiki('Opera Batak'), xMalim: wiki('Ugamo Malim'),
  xMarsialapari: wiki('Marsialapari'), xSisibah: wiki('Genderang sisibah'), xPestaTapai: wiki('Pesta Tapai'),
  xKetoprak: wiki('Ketoprak Dor'), xHoho: wiki('Hoho'), xBagasGodang: wiki('Bagas Godang'), xMangupa: wiki('Mangupa'),
  xMarpangir: wiki('Marpangir'), xGorga: wiki('Gorga'), xKemenyan: wiki('Kemenyan'), xKapur: wiki('Barus'),

  // Food
  xLemang: wiki('Lemang'), xHolat: wiki('Holat'), xBabae: wiki('Babae'), xHarinake: wiki('Harinake'), xToge: wiki('Toge Panyabungan'),
  xSasagun: wiki('Sasagun'), xTerites: wiki('Terites'), xHalua: wiki('Halua'), xSihobuk: wiki('Kacang sihobuk'),
  xTipatipa: wiki('Tipa tipa'), xSangsang: wiki('Sangsang'), xKopiSidikalang: wiki('Kopi Sidikalang'), xKopiMandailing: wiki('Kopi mandailing'),
  xRotiGanda: wiki('Roti Ganda'), xAlame: wiki('Alame'), xAndaliman: wiki('Andaliman'), xBubur: wiki('Bubur pedas'),
  xSotoMedan: wiki('Soto Medan'), xBika: wiki('Bika Ambon'), xPakkat: wiki('Pakkat'),

  // Pages opened directly
  rPakpakWisata: page('7 rekomendasi tempat wisata di Pakpak Bharat (2023)', 'detikSumut', 'https://www.detik.com/sumut/berita/d-6897718/7-rekomendasi-tempat-wisata-di-pakpak-bharat-cocok-untuk-weekend'),
  rDodolBengkel: page('KBA Bengkel Perbaungan, sentra oleh-oleh dodol', 'Good News From Indonesia', 'https://www.goodnewsfromindonesia.id/cerita-dari-kawan/inspirasi/kba-bengkel-perbaungan-sentra-oleh-oleh-dodol-medan-yang-berdaya-bersama-astra'),
  rSergaiKuliner: page('Punya cita rasa Melayu, ini 5 kuliner khas Serdang Bedagai', 'Merdeka.com', 'https://www.merdeka.com/sumut/penuh-dengan-cita-rasa-melayu-ini-5-kuliner-khas-serdang-bedagai.html'),
  rPalasTur: page('Wisata terintegrasi Palas digalakkan', 'detikSumut', 'https://www.detik.com/sumut/berita/d-7372643/wisata-terintegrasi-palas-digalakkan'),
  rBinjaiOleh: page('5 oleh-oleh unik dari Kota Binjai', 'detikSumut', 'https://www.detik.com/sumut/kuliner/d-7389426/5-rekomendasi-oleh-oleh-unik-dari-kota-binjai-yang-wajib-kamu-coba'),
  rSibolgaKuliner: page('5 makanan tradisional khas Sibolga', 'IDN Times', 'https://www.idntimes.com/food/dining-guide/masakan-tradisional-khas-sibolga-sumut-yang-wajib-dicoba-c1c2-01-3fz8h-wnpln0'),
  rNiasKuliner: page('Ragam kuliner khas Nias, hambae nititi hingga gowi nifufu', 'Good News From Indonesia', 'https://www.goodnewsfromindonesia.id/2021/10/11/ragam-kuliner-khas-nias-dengan-nama-unik-hambae-nititi-hingga-gowi-nifufu'),
  rLehedalo: page('Lehedalö nifange, rendang daun talas', 'Good News From Indonesia', 'https://www.goodnewsfromindonesia.id/2023/03/11/lehedalo-nifange'),
  rGurita: page('Cerita nelayan gurita dari ujung Nias (2025)', 'Mongabay Indonesia', 'https://mongabay.co.id/2025/04/01/cerita-nelayan-gurita-dari-ujung-nias/'),
  rFamato: page('Mengenal tradisi Famato Harimao masyarakat Nias Selatan', 'detikSumut', 'https://www.detik.com/sumut/budaya/d-7034393/mengenal-tradisi-famato-harimao-masyarakat-nias-selatan'),
  rGulaiMasam: page('Ikan gulai masam, sajian khas Tanjungbalai-Asahan', 'detikSumut', 'https://www.detik.com/sumut/kuliner/d-6110859/nikmatnya-ikan-gulai-masam-sajian-khas-tanjungbalai-asahan'),
  rAnyangDeli: page('Anyang Deli, salad ala masyarakat Melayu', 'Good News From Indonesia', 'https://www.goodnewsfromindonesia.id/indonesiana/opini/anyang-deli-salad-ala-masyarakat-melayu'),
  rAnyangPakis: page('Duo bubur pedas dan anyang pakis', 'Good News From Indonesia', 'https://www.goodnewsfromindonesia.id/2025/09/29/duo-bubur-pedas-dan-anyang-pakis-kuliner-khas-melayu-pesisir-timur-sumatera-utara'),
  rKotaKerang: page('Sejarah Tanjungbalai si Kota Kerang', 'detikSumut', 'https://www.detik.com/sumut/budaya/d-7400466/sejarah-tanjungbalai-si-kota-kerang'),
  rKotapinang: page('Jejak Kesultanan Kota Pinang', 'RRI', 'https://rri.co.id/medan/budaya/2494076/jejak-kesultanan-kota-pinang-warisan-melayu-yang-membentuk-labuhanbatu-selatan', 'Pemerintah / media publik'),
  rSiais: page('Danau Siais Tapsel', 'Good News From Indonesia', 'https://www.goodnewsfromindonesia.id/indonesiana/wisata/danau-siais-tapsel-keheningan-danau-terluas-kedua-di-balik-perbukitan-hijau-sumatra'),
  rTenunSipirok: page('Tenun Sipirok, keindahan warisan Tapanuli Selatan (2016)', 'VIVA', 'https://www.viva.co.id/arsip/779423-tenun-sipirok-keindahan-warisan-tapanuli-selatan'),
  rKemenyan: page('SD sampai sarjana dari hasil kemenyan', 'KPPN Balige, Kementerian Keuangan', 'https://djpb.kemenkeu.go.id/kppn/balige/id/data-publikasi/artikel/2921-sd-sampai-sarjana-dari-hasil-kemenyan-sd-sampai-sarjana-dari-hasil-kemenyan.html', 'Pemerintah / media publik'),
  rTbSilalahi: page('Batak Museum and the TB Silalahi Center', 'Indonesia Travel (Kementerian Pariwisata)', 'https://www.indonesia.travel/gb/en/travel-ideas/heritage/the-batak-museum-and-the-tb-silalahi-center-by-the-shores-of-lake-toba/', 'Pemerintah / media publik'),
  rSihobuk: page('Kacang Sihobuk, oleh-oleh khas Tapanuli Utara', 'Kontan', 'https://nasional.kontan.co.id/news/kacang-sihobuk-oleh-oleh-khas-tapanuli-utara-yang-semua-kemasannya-seragam'),
  rMuseumDsRri: page('Malay philosophy shapes Deli Serdang museum design', 'RRI', 'https://rri.co.id/en/tourism/2772992/malay-philosophy-shapes-daerah-deli-serdang-museums-design', 'Pemerintah / media publik'),
  rMuseumSimalungunRri: page('Simalungun Museum serves as a center of Batak cultural preservation', 'RRI', 'https://rri.co.id/en/tourism/2771671/simalungun-museum-serves-as-a-center-of-batak-cultural-preservation', 'Pemerintah / media publik'),
  rSidimpuan: page('Kabar baik daerahku: Kota Padangsidimpuan', 'Good News From Indonesia', 'https://www.goodnewsfromindonesia.id/2022/12/12/kabar-baik-daerahku-kota-padangsidimpuan'),
  rMpnRri: page('Museum Pusaka Nias, benteng pelestarian budaya', 'RRI', 'https://rri.co.id/gunung-sitoli/features/2630877/mpn-benteng-pelestarian-budaya-dan-identitas-suku-nias', 'Pemerintah / media publik'),
  rBawomataluoExpo: page('Menteri Kebudayaan membuka Bawomataluo Expo IV (2026)', 'RRI', 'https://rri.co.id/nias-selatan/asta-cita/2603524/menteri-kebudayaan-fadli-zon-buka-bawomataluo-expo-iv-secara-resmi', 'Pemerintah / media publik'),
  rTogiNdrawa: page('Cerita Gua Togi Ndrawa', 'Good News From Indonesia', 'https://www.goodnewsfromindonesia.id/2024/04/26/cerita-gua-togi-ndrawa-hunian-leluhur-orang-nias-dari-12000-tahun-lalu'),
} satisfies Record<string, Source>;

export const SEARCHED_SOURCES = {
  sNiasWisata: page('12 tempat wisata di Kepulauan Nias (2023)', 'Tribun Medan', 'https://medan.tribunnews.com/2023/12/27/12-tempat-wisata-di-kepulauan-nias-mulai-dari-pantai-hingga-air-terjun-yang-menawan'),
  sNiasPemkab: page('Portal resmi Pemerintah Kabupaten Nias: ragam pariwisata', 'Pemerintah Kabupaten Nias', 'https://niaskab.go.id/ragam', 'Pemerintah / media publik'),
  sPantaiSejarah: page('Dokumen daerah tentang kawasan Pantai Sejarah', 'PPID Kabupaten Batu Bara', 'https://ppid.batubarakab.go.id/storage/dokumen/KSV6VBJL78j6jbPByPS9VEn7bqWHCHrBErKCiy39.pdf', 'Pemerintah / media publik'),
  sPulauPandang: page('Kajian wisata Pulau Pandang', 'JOM Faperika, Universitas Riau', 'https://jom.unri.ac.id/index.php/JOMFAPERIKA/article/download/21066/20388', 'Akademik'),
  sSongket: page('Jejak sejarah sosial kerajinan songket Batu Bara', 'Yupa: Historical Studies Journal, Universitas Mulawarman', 'https://jurnal.fkip.unmul.ac.id/index.php/yupa/article/view/1916', 'Akademik'),
  sKotapinangJurnal: page('Artikel tentang Kesultanan Kota Pinang dan Istana Bahran', 'Jurnal Unimed', 'https://jurnal.unimed.ac.id/2012/index.php/ph/article/view/75893/30352', 'Akademik'),
  sSikambang: page('Sikambang (kesenian)', 'Ensiklopedia Universitas STEKOM', 'https://p2k.stekom.ac.id/ensiklopedia/Sikambang_(kesenian)', 'Ensiklopedia'),
  sFamasulo: page('Kajian etnografi famasulö di Sirombu', 'Jurnal Umbara, Universitas Padjadjaran', 'https://journals.unpad.ac.id/umbara/article/download/38507/17923', 'Akademik'),
  sBolaNafo: page('Kajian bewewö bola nafo, Mandrehe Barat', 'Jurnal Antropologi Sumatera, Unimed', 'https://jurnal.unimed.ac.id/2012/index.php/jas/article/view/66762/28101', 'Akademik'),
  sTawar: page('Tepung tawar dalam perkawinan Melayu Rantauprapat', 'Jurnal Antropologi Sumatera, Unimed', 'https://jurnal.unimed.ac.id/2012/index.php/jas/article/view/8627/7175', 'Akademik'),
  sBinjaiCagar: page('Pemkot Binjai tetapkan lima bangunan sebagai cagar budaya', 'ANTARA Sumut', 'https://sumut.antaranews.com/berita/460113/pemkot-binjai-tetapkan-lima-bangunan-sebagai-cagar-budaya', 'Pemerintah / media publik'),
  sTwiGrid: page('Taman Wisata Iman Sitinjo', 'InfoKomputer', 'https://infokomputer.grid.id/read/123087117/peran-smart-city-untuk-mendorong-eksistensi-taman-wisata-iman-sitinjo'),
  sMusthafawiyah: page('Pesantren Musthafawiyah', 'NU Online', 'https://nu.or.id/pesantren/pesantren-musthafawiyah-pesantren-nu-tertua-di-sumatera-ueboV'),
  sMuseumNiasSites: page('Cultural heritage sites: Southern and Northern Nias', 'Museum Pusaka Nias', 'https://museum-nias.org/en/cultural-sites-south/', 'Lembaga warisan budaya'),
  sHaminjon: page('Merawat kebun, menjaga hutan kemenyan', 'Mongabay Indonesia', 'https://mongabay.co.id/2023/04/03/merawat-kebun-menjaga-hutan-kemenyan-desa-simardangiang/amp/'),
  sIndahanTukkus: page('Kajian sajian adat perkawinan Angkola', 'Jurnal Unimed', 'https://jurnal.unimed.ac.id/2012/index.php/jas/article/view/31698/17547', 'Akademik'),
  sAnyangBabiat: page('Kajian adat Batak Angkola di Padang Bolak', 'Digital Library Universitas Negeri Medan', 'https://digilib.unimed.ac.id/id/eprint/6951/3/3.%20NIM.%208116152006%20ABSTRACT.pdf', 'Akademik'),
} satisfies Record<string, Source>;
