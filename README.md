# RuangNusantara: Jelajah Budaya Sumatera Utara

Website belajar interaktif tentang budaya **33 kabupaten dan kota di Sumatera Utara**. Pengunjung dapat menjelajahi
peta 3D, membuka halaman tiap daerah, lalu belajar lewat permainan 3D, jalur belajar, dan kuis.

Website ini bisa dipakai penuh **tanpa login**. Akun bersifat opsional: jika Supabase diatur, poin dan kemajuan belajar
bisa disimpan per akun.

## Daftar isi

- [Cara menjalankan](#cara-menjalankan)
- [Fitur Jelajah](#fitur-jelajah)
- [Fitur Belajar](#fitur-belajar)
- [Poin, lencana, dan kemajuan](#poin-lencana-dan-kemajuan)
- [Halaman lainnya](#halaman-lainnya)
- [Akun dan database](#akun-dan-database-opsional)
- [Teknologi](#teknologi)
- [Untuk pengembang](#untuk-pengembang)
- [Keterbatasan](#keterbatasan)
- [Kredit](#kredit)

## Cara menjalankan

Siapkan [Node.js](https://nodejs.org) versi 20.19 ke atas di seri 20, atau 22.12 ke atas.

```bash
npm install       # cukup sekali, untuk memasang kebutuhan project
npm run dev       # menjalankan website di komputer
```

Buka **http://localhost:5173** di browser. Untuk menghentikannya, tekan `Ctrl + C` di terminal.

## Fitur Jelajah

Menu **Jelajah** (`#/explore`) adalah peta Sumatera Utara satu layar penuh. Ini pintu utama menuju 33 daerah.
Setiap daerah punya satu miniatur landmark di atas peta.

### Alur menjelajah

1. **Cari daerah** dengan menggeser peta, atau pakai kotak pencarian.
2. **Pilih daerah.** Dengan mouse: arahkan untuk melihat ringkasan, lalu klik. Di layar sentuh: ketuk daerahnya,
   lalu pilih **Jelajahi**.
3. Kamera bergerak mendekat, lalu **halaman daerah** terbuka.

### Tombol di peta

| Tombol | Fungsi |
| --- | --- |
| `＋` `－` | Memperbesar dan memperkecil (bisa juga dengan gulir atau cubit) |
| `⌂` | Kembali melihat seluruh provinsi |
| **Batas** | Menampilkan atau menyembunyikan batas wilayah |
| **2D / 3D** | Berganti antara peta datar dan peta 3D |
| **Jalur** (kiri atas) | Menyorot daerah menurut tema: bangunan, situs, kuliner, seni, cerita, bahasa, atau bentang alam |
| **Jejak Budaya** (kiri bawah, tidak tampil di layar kecil) | Jalan pintas ke empat diorama rinci |
| **Ikon lonceng** (kanan atas) | Membuka catatan temuan |
| `?` | Bantuan singkat |

Jalur tema hanya menunjukkan daerah yang **sudah punya materi** di website ini. Itu bukan batas persebaran
budayanya. Jika **Danau Toba** dipilih, ceritanya muncul di panel samping.

Tanpa peta pun bisa: menu **Wilayah** (`#/wilayah`) menampilkan daftar semua daerah lengkap dengan pencarian
dan saringan tema.

### Isi halaman daerah

Daftar isi di sisi halaman membantu melompat antarbagian.

| Bagian | Isinya |
| --- | --- |
| Mengenal daerah | Gambaran geografi, masyarakat, dan bahasa. Ada tombol narasi suara komputer |
| Jelajah 3D | Model landmark yang bisa diputar. Buka **titik bernomor** untuk membaca penjelasannya. Tersedia tur terpandu, suasana pagi/siang/senja, dan layar penuh |
| Tempat dan landmark | Kartu tempat; pilih satu untuk melihat foto dan ceritanya |
| Sejarah | Linimasa yang dibaca satu peristiwa demi satu peristiwa |
| Warisan budaya dan Kuliner | Pilih kartu tradisi atau makanan untuk melihat rinciannya |
| Tradisi dan kehidupan | Cerita singkat kehidupan warga |
| Lainnya | Arsitektur, seni dan bahasa, cerita daerah, dan istilah lokal |
| Galeri | Foto yang bisa disaring dan diperbesar |
| Kuis pemahaman | Soal singkat dari materi daerah itu, disertai penjelasan |

**Isi tiap daerah tidak sama.** Bagian tanpa materi tidak ditampilkan. Tempat, cerita, tradisi, dan makanan
**hanya muncul jika sudah punya foto**. Foto objek sejenis atau dari tempat lain tidak diberi tanda khusus, jadi
**baca keterangan di bawah foto**.

Sumber ditandai dengan nomor di samping teks. Klik nomornya, atau buka **Sumber & Kredit**.

## Fitur Belajar

Menu **Belajar** (`#/learn`) punya empat tab:

| Tab | Cocok untuk |
| --- | --- |
| **Arena 3D** (tampil pertama) | Belajar sambil bermain di ruang 3D |
| **Jalur jelajah** | Mengikuti satu tema secara berurutan |
| **Modul mendalam** | Membaca materi lebih panjang, lalu ujian |
| **Kemajuan dan lencana** | Melihat pencapaian |

### Arena 3D

Pilih satu dari lima ruang:

| Ruang | Isinya |
| --- | --- |
| Halaman Rumah Adat | 4 bangunan adat |
| Panggung Bunyi | 6 alat musik yang bisa dibunyikan |
| Ruang Pamer Benda | 4 benda budaya |
| Pasar Rasa | 6 makanan, dengan foto di lapak 3D |
| Meja Miniatur Wilayah | 6 miniatur landmark |

Tiap ruang diawali **pengantar dan tujuan belajar**. Permainan boleh dimainkan dalam urutan apa pun, tetapi
urutan di tabel ini disarankan:

| Permainan | Cara bermain | Tersedia di |
| --- | --- | --- |
| **Jelajah** | Pilih tiap objek, baca penjelasannya, jawab pertanyaan mini | Semua ruang |
| **Buru Objek** | Baca misi, lalu temukan objek yang dimaksud | Semua ruang |
| **Pasangkan** | Seret label ke objek. Bisa juga ketuk label, lalu ketuk objeknya | Semua ruang |
| **Tebak 3D** | Putar satu objek, lalu pilih namanya | Semua ruang |
| **Rakit** | Susun bagian rumah adat. Bagian hanya bisa dipasang jika tumpuannya sudah ada | Rumah Adat |
| **Cari Bagian** | Baca petunjuk, lalu ketuk bagian model yang cocok | Rumah Adat, Bunyi, Benda |
| **Kuis Ruang** | Jawab dengan memilih objek 3D atau menilai benar/keliru. Panggung Bunyi punya soal tebak bunyi, Pasar Rasa punya soal susun langkah | Semua ruang |

**Kontrol:** geser untuk memutar, gulir atau cubit untuk memperbesar. Objek bisa dipilih langsung atau lewat
**tombol bernomor**.

**Jika salah menjawab,** muncul petunjuk. Di Buru Objek dan soal pilih objek pada Kuis Ruang, tombol bantuan
tersedia setelah dua kali salah memilih objek (nilainya berkurang). Soal benar/keliru hanya dijawab sekali,
lalu penjelasannya ditampilkan.

**Mode 2D:** jika perangkat terasa berat, tekan tombol **Mode 2D**. Ruang akan berubah menjadi papan kartu. Mode
ini juga dipakai otomatis jika 3D tidak dapat ditampilkan. Bila perangkat diatur untuk mengurangi gerakan,
animasi dikurangi.

### Jalur jelajah

Delapan perjalanan bertema: sejarah, arsitektur, kuliner, alat musik, tradisi, Kepulauan Nias, kerajinan, serta
cerita dan sejarah. Di setiap **perhentian**, baca materinya, lalu jawab satu tantangan: pilihan ganda, memilih
di peta, mengurutkan, atau memilih foto. Perhentian boleh dilewati, dan setiap perhentian punya tautan untuk
membaca lebih lanjut.

### Modul mendalam

Delapan modul berisi tujuan belajar, materi, satu aktivitas, dan kuis.

- Nilai lulus: **70%**.
- Tiga modul pertama langsung terbuka. Modul lain terbuka setelah 1, 2, atau 3 modul diluluskan.
- Setelah **kedelapan modul lulus**, sertifikat belajar bisa dicetak atau disimpan sebagai PDF. Sertifikat ini
  catatan belajar mandiri, bukan kualifikasi resmi.

Penguncian hanya berlaku untuk modul. Arena 3D, jalur jelajah, dan halaman daerah tidak dikunci.

## Poin, lencana, dan kemajuan

Poin diberikan **sekali** untuk setiap hal baru.

| Aktivitas | Poin |
| --- | --- |
| Membuka halaman daerah | 20 |
| Menjelajahi artefak atau menandai cerita selesai | 15 |
| Menjawab perhentian jalur, membaca materi modul, atau menyelesaikan satu permainan | 10 |
| Menemukan titik budaya di model 3D atau objek di Arena | 5 |
| Melihat karya di galeri | 5 |
| Lulus kuis modul | 50 |

Skor di dalam permainan (misalnya 100 poin per misi) adalah **skor permainan itu saja**, terpisah dari poin di atas.

**Penguasaan ruang Arena** dihitung dari objek yang ditemukan (30%), permainan yang selesai (40%), dan nilai
terbaik Kuis Ruang (30%). Status **Mahir** membutuhkan penguasaan minimal 85% dan nilai kuis minimal 70%.

**Lencana ruang** diraih jika semua objek ditemukan, semua permainan selesai, dan Kuis Ruang minimal 70%. Ada juga
lencana untuk menjelajahi daerah, diorama, dan meluluskan modul.

> Tanpa login, kemajuan disimpan **di browser yang dipakai**: tidak berpindah ke perangkat lain, dan hilang jika data
> browser dihapus. Dengan akun, kemajuan tersimpan di akun. Tombol **Atur ulang kemajuan** juga menghapus data akun
> jika sedang masuk.

## Halaman lainnya

| Alamat | Isinya |
| --- | --- |
| `#/` | Beranda |
| `#/alat-musik` | 6 alat musik 3D yang bisa dimainkan |
| `#/artefak` | 9 model artefak 3D dengan titik informasi |
| `#/cultures` | Cerita dan linimasa |
| `#/gallery` | Galeri budaya |
| `#/about` | Keterangan, keterbatasan, dan kredit |
| `#/masuk` | Daftar dan masuk. Dibuka lewat tombol **Masuk** di menu atas |
| `#/admin` | Dashboard admin contoh (lihat di bawah) |

### Login dan admin contoh (demo)

**Akun demo** (Pengunjung dan Admin) dibuka lewat tombol **Pakai akun demo** di halaman Masuk. Akunnya tampil di
halaman dan sudah terisi. Akun demo hanya berjalan di browser dan tidak memakai database. Admin tetap contoh.

Dashboard admin menunjukkan bagaimana pengelolaan materi bisa terlihat. Isinya ringkasan materi, tabel 33 daerah dengan pencarian, daftar entri yang belum punya foto,
dan contoh formulir ubah.

> **Login admin ini bukan sistem yang aman.** Admin tidak memakai server, sehingga pemeriksaan akun terjadi di browser dan
> bisa dilewati. Perubahan hanya tersimpan sebagai draf di tab yang sedang dibuka, tidak mengubah website. Jangan
> memakai kata sandi sungguhan. Admin yang sebenarnya membutuhkan server, database, dan autentikasi.

Pengunjung tidak perlu login untuk memakai website.

## Akun dan database (opsional)

Akun memakai [Supabase](https://supabase.com) untuk **daftar dan login dengan email** serta **menyimpan poin dan
kemajuan per akun**. Materi website tidak disimpan di database.

1. Buat project di Supabase.
2. Jalankan isi [supabase/schema.sql](supabase/schema.sql) di **SQL Editor**. Isinya membuat tabel `progress` beserta
   aturan agar setiap orang hanya bisa membaca dan mengubah datanya sendiri.
3. Salin `.env.example` menjadi `.env.local`, lalu isi **Project URL** dan **publishable key**.
4. Di Supabase, buka **Authentication > URL Configuration**. Isi **Site URL** dan **Redirect URLs** dengan alamat
   website, misalnya `http://localhost:5173/`. Tautan konfirmasi email kembali ke alamat ini.
5. Jalankan ulang `npm run dev`.

> **Jangan pernah** menaruh `secret` atau `service_role` key di project ini. Publishable key memang terbaca di website
> yang sudah di-build; data pengguna dilindungi aturan akses di database.

Cara kerjanya:

- Kemajuan yang dikumpulkan sebelum login **dipindahkan ke akun baru** saat pertama kali masuk. Akun yang sudah
  punya data tidak ditimpa.
- Tiap akun disimpan terpisah, juga di komputer yang dipakai bergantian. Setelah **Keluar**, salinan akun dihapus
  dari browser jika sudah tersimpan.
- Jika koneksi gagal, data tetap ada di browser dan dikirim lagi.
- Jika dua perangkat dipakai **bersamaan**, simpanan yang paling akhir bisa menimpa yang lain.
- Poin dihitung di browser, jadi **jangan dipakai sebagai nilai resmi**.

Tanpa `.env.local`, halaman Masuk langsung menampilkan akun demo.

## Teknologi

| Teknologi | Dipakai untuk |
| --- | --- |
| **TypeScript** + **React** | Seluruh kode website |
| **Vite** | Menjalankan dan mem-build project |
| **Tailwind CSS** | Tampilan |
| **Three.js** (React Three Fiber, Drei) | Peta dan model 3D |
| **Framer Motion** | Animasi tampilan |

Huruf: Literata (judul) dan Source Sans 3 (teks), disimpan di dalam website.

## Untuk pengembang

```bash
npm run build      # cek tipe, lalu buat versi siap tayang di folder dist/
npm run preview    # mencoba hasil build
```

Isi folder `dist/` bisa ditaruh di hosting statis mana pun, baik di domain utama maupun subfolder. Alamat memakai
tanda `#`, sehingga server tidak perlu pengaturan khusus. Belum ada deployment otomatis, tes otomatis, atau lint
di repository ini.

### Struktur folder

```
src/pages        satu file untuk tiap halaman
src/components   bagian tampilan (map, exploration, region, learn, credits)
src/data         seluruh materi dan data foto
src/lib          alamat halaman, poin dan kemajuan, akun (supabase.ts), kuis, suara
src/three        scene dan model 3D
public           foto, audio, dan data medan peta
scripts          alat bantu yang dijalankan manual
docs             laporan cakupan gambar
```

### Mau mengubah sesuatu?

| Yang diubah | File di `src/data` (kecuali disebut lain) |
| --- | --- |
| Pengantar, sejarah, tempat, dan kehidupan tiap daerah | `area-content.ts`, `regional/{east,highland,west}.ts` |
| Makanan dan tradisi | `heritage.ts`, `heritage-more.ts` |
| Landmark tiap daerah | `landmarks.ts` |
| Ruang Arena 3D | `arena.ts` |
| Jalur jelajah | `journeys.ts` |
| Modul dan kuisnya | `modules.ts` |
| Alat musik | `instruments.ts` |
| Artefak 3D | `artifacts.ts` |
| Diorama dan titik temuannya | `dioramas.ts` |
| Zona dan jalur tema di peta | `pathways.ts` |
| Sumber rujukan | `sources.ts`, `landmark-sources.ts`, `research-sources.ts`, `wiki-sources.ts` |
| Foto | `gallery-photos.json`, `atlas-photos.json`, `landmark-photos.json`, `heritage-photos.json`, `photos.json` |
| Aturan foto di halaman daerah | `media.ts` |
| Poin | `src/lib/progress.tsx` |
| Huruf dan ukuran teks | `src/styles.css` (blok `@theme`) |

### Aturan isi

- Setiap pernyataan ditulis sebagai `fact(jenis, teks, ...idSumber)`. Jenisnya `history` (sejarah), `tradition`
  (tradisi), `folklore` (cerita rakyat), `interpretation` (penafsiran), atau `contemporary` (masa kini).
- Saat menautkan makanan atau tradisi ke daerah: pakai `daerah` hanya jika sumber menyebut daerah itu,
  `komunitas` jika dasarnya komunitas yang tinggal di sana, dan `luas` untuk praktik yang tidak khas satu daerah.
- Jangan mengisi satu daerah dengan materi daerah tetangga.
- Keterangan foto harus menyebut **apa yang benar-benar terlihat**. Nilai `relation` adalah `objek`, `wilayah`,
  `arsip`, `ilustrasi`, atau `komunitas`.
- Foto baru wajib punya pembuat, lisensi yang mengizinkan pemakaian ulang, dan tautan sumber.
- Di Arena, satu objek baru cukup satu entri di `arena.ts`. Permainan otomatis berlaku di mode 3D maupun 2D.
- Untuk teks, gunakan ukuran bawaan (`text-xs` sampai `text-7xl`). Hindari ukuran manual, huruf kapital paksa,
  dan jarak huruf lebar.

### Alat bantu

| Perintah | Fungsi |
| --- | --- |
| `node scripts/audit-content.mjs` | Jumlah materi per daerah dan masalah pada foto atau kredit |
| `node scripts/missing-pictures.mjs` | Daftar entri yang belum punya foto |
| `node scripts/image-report.mjs` | Memperbarui `docs/image-coverage.md` |
| `node scripts/image-audit.mjs` | Menghitung gambar yang ada di tiap daerah |
| `python scripts/header-images.py` | Membuat gambar latar header daerah yang belum ada |

## Keterbatasan

- Materi bersifat **pengantar dan belum ditinjau ahli**. Praktik adat dapat berbeda antardaerah dan antarkeluarga.
  Sebelum dipakai untuk pengajaran resmi, materi, kuis, dan petunjuk permainan perlu diperiksa ahli serta
  komunitas terkait.
- Banyak materi berasal dari ensiklopedia dan pers. Sebagian rujukan baru dilihat sebagai ringkasan pencarian.
  Status pemeriksaannya tercantum di panel **Sumber & Kredit**.
- Kelengkapan tiap daerah belum sama, dan banyak entri masih disembunyikan karena belum punya foto
  (lihat [docs/image-coverage.md](docs/image-coverage.md)).
- Model 3D disederhanakan dan **bukan replika**. Bunyi alat musik **dibuat komputer**. Rekaman asli yang tersedia
  hanya pelafalan kata.
- Batas wilayah di peta disederhanakan, bukan untuk keperluan hukum atau navigasi.

## Kredit

- **Batas wilayah:** geoBoundaries IDN ADM2 (BPS, WFP, OCHA ROAP), 2020, CC BY 3.0 IGO, disederhanakan dengan
  mapshaper.
- **Citra peta** (`public/terrain` dan `public/headers`): Sentinel-2 cloudless 2016 oleh EOX IT Services GmbH
  (https://s2maps.eu), memuat data Copernicus Sentinel 2016 dan 2017 yang dimodifikasi, CC BY 4.0. Halaman EOX saat
  ini mencantumkan CC BY 4.0, tetapi sebuah tulisan EOX tahun 2017 menyebut CC BY-SA 4.0. Pastikan di
  https://s2maps.eu sebelum pemakaian komersial atau skala besar. Edisi EOX yang lebih baru bersifat nonkomersial
  dan tidak dipakai.
- **Ketinggian:** AWS Terrain Tiles (Mapzen; SRTM dari USGS). Lihat dokumen atribusi Tilezen Joerd.
- **Huruf:** Literata dan Source Sans 3, SIL Open Font License.
- **Foto dan rekaman:** pembuat dan lisensinya tercantum di bawah foto, di panel **Sumber & Kredit**, di halaman
  **Tentang**, dan di file data foto. Ukuran foto diubah dari berkas aslinya.
