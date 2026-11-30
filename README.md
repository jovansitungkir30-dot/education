# RuangNusantara

**Atlas budaya interaktif Sumatera Utara.** Jelajahi 33 kabupaten dan kota lewat peta 3D, lalu uji pemahaman lewat
permainan 3D, jalur belajar, dan kuis.

### 🌐 Buka website: [ruangnusantara.vercel.app](https://ruangnusantara.vercel.app/)

![Halaman beranda RuangNusantara](docs/screenshots/beranda.jpg)

## Tentang proyek

RuangNusantara mengajak pengunjung mengenal budaya Sumatera Utara dengan **menjelajah dan mencoba**, bukan hanya
membaca. Alurnya dua langkah:

1. **Jelajah:** pilih daerah di peta, lalu kenali tempat, sejarah, warisan budaya, dan kulinernya.
2. **Belajar:** mainkan, rakit, tebak, dan jawab kuis tentang budaya Sumatera Utara.

Website dapat dipakai **tanpa login**.

| 33 | 5 | 29 | 8 | 8 |
| :---: | :---: | :---: | :---: | :---: |
| kabupaten dan kota | ruang Arena 3D | permainan di Arena | jalur jelajah | modul mendalam |

## Coba dalam 3 menit

Buka **[ruangnusantara.vercel.app](https://ruangnusantara.vercel.app/)**. Tidak perlu memasang apa pun.


1. Klik **Jelajahi peta**, kemudian pilih **Karo**.
2. Di halaman daerah, buka **Jelajah 3D**. Putar modelnya dan buka titik bernomor.
3. Buka menu **Belajar**, masuk ke **Halaman Rumah Adat**, lalu coba **Rakit**.
4. Mainkan **Kuis Ruang**, lalu lihat tab **Kemajuan dan lencana**.

<details>
<summary>Menjalankan di komputer sendiri</summary>

Siapkan [Node.js](https://nodejs.org) versi 20.19 ke atas di seri 20, atau 22.12 ke atas.

```bash
npm install
npm run dev
```

Lalu buka **http://localhost:5173**.

</details>

## Fitur Jelajah

### Peta 3D Sumatera Utara

Peta satu layar penuh dengan miniatur landmark untuk setiap daerah.

![Peta 3D Sumatera Utara dengan miniatur landmark](docs/screenshots/peta.jpg)

- **Cari daerah** dengan menggeser peta atau memakai kotak pencarian.
- **Jalur tema** menyorot daerah menurut bangunan, situs, kuliner, seni, cerita, bahasa, atau bentang alam.
- Tersedia tampilan **2D dan 3D**, batas wilayah, serta daftar daerah di menu **Wilayah**.

Jalur tema hanya menunjukkan daerah yang sudah punya materi, bukan batas persebaran budayanya.

### Halaman tiap daerah

![Halaman daerah Kabupaten Karo](docs/screenshots/daerah.jpg)

| Bagian | Yang bisa dilakukan |
| --- | --- |
| Mengenal daerah | Membaca gambaran geografi, masyarakat, dan bahasa, atau mendengarkan narasi suara komputer |
| Jelajah 3D | Memutar model landmark, membuka titik bernomor, mengikuti tur, dan mengganti suasana pagi, siang, atau senja |
| Tempat dan sejarah | Membuka kartu tempat beserta fotonya dan menelusuri linimasa |
| Budaya dan kuliner | Mengenal tradisi, makanan, arsitektur, seni, bahasa, dan cerita daerah |
| Galeri dan kuis | Menyaring foto, lalu menjawab kuis disertai penjelasan |

Isi tiap daerah berbeda sesuai materi yang tersedia. Bagian tanpa materi tidak ditampilkan.

## Fitur Belajar

Menu **Belajar** berisi **Arena 3D**, **jalur jelajah**, **modul mendalam**, serta **kemajuan dan lencana**.

![Daftar ruang Arena 3D](docs/screenshots/arena.jpg)

### Arena 3D

| Ruang | Isinya |
| --- | --- |
| Halaman Rumah Adat | 4 bangunan adat |
| Panggung Bunyi | 6 alat musik yang bisa dibunyikan |
| Ruang Pamer Benda | 4 benda budaya |
| Pasar Rasa | 6 makanan |
| Meja Miniatur Wilayah | 6 miniatur landmark |

![Ruang 3D Halaman Rumah Adat](docs/screenshots/ruang.jpg)

| Permainan | Cara bermain |
| --- | --- |
| **Jelajah** | Pilih objek, baca penjelasannya, jawab pertanyaan mini |
| **Buru Objek** | Baca misi, lalu temukan objek yang dimaksud |
| **Pasangkan** | Seret atau ketuk label ke objek yang tepat |
| **Tebak 3D** | Putar objek, lalu tebak namanya |
| **Rakit** | Susun bagian rumah adat sesuai tumpuannya |
| **Cari Bagian** | Temukan bagian model berdasarkan petunjuk |
| **Kuis Ruang** | Jawab dengan memilih objek atau menilai benar atau keliru |

Rakit tersedia di ruang Rumah Adat. Cari Bagian tersedia di ruang Rumah Adat, Bunyi, dan Benda. Permainan lainnya
ada di semua ruang. Permainan bebas dimainkan dalam urutan apa pun, dan jawaban yang salah dibantu dengan petunjuk
atau penjelasan.

### Jalur jelajah dan modul

- **8 jalur jelajah** bertema, misalnya sejarah, arsitektur, kuliner, dan Kepulauan Nias. Tiap perhentian berisi
  materi dan satu tantangan.
- **8 modul mendalam** berisi tujuan belajar, materi, aktivitas, dan kuis dengan nilai lulus 70%. Modul terbuka
  bertahap. Setelah semua lulus, sertifikat belajar mandiri bisa dicetak. Ini bukan sertifikat resmi.

### Poin dan kemajuan

- **Poin** diberikan sekali untuk setiap hal baru, misalnya membuka daerah, menemukan objek, dan lulus kuis.
- **Penguasaan ruang** dihitung dari objek yang ditemukan (30%), permainan yang selesai (40%), dan nilai terbaik
  Kuis Ruang (30%).
- **Lencana** menandai pencapaian.

## Kemudahan penggunaan

- Bisa dibuka di komputer maupun ponsel.
- **Mode 2D** di Arena untuk perangkat yang terasa berat. Mode ini aktif otomatis jika 3D tidak dapat ditampilkan.
- Objek di Arena bisa dipilih langsung atau lewat tombol bernomor.
- Animasi dikurangi jika perangkat diatur untuk mengurangi gerakan.

## Sumber materi

Sumber ditandai dengan nomor di samping teks dan dirangkum di panel **Sumber & Kredit**, lengkap dengan status
pemeriksaannya. Foto mencantumkan pembuat dan lisensinya.

## Akun

- **Tanpa login:** kemajuan tersimpan di browser yang dipakai.
- **Akun demo:** tersedia di halaman **Masuk**, termasuk contoh **dashboard admin**. Ini hanya peragaan di browser,
  bukan sistem keamanan, dan perubahan admin tidak mengubah website.
- **Daftar dengan email (opsional):** untuk menyimpan poin dan kemajuan per akun memakai Supabase. Fitur ini perlu
  [diatur terlebih dahulu](docs/pengembang.md#akun-dan-database). Tanpa pengaturan itu, halaman Masuk menampilkan
  akun demo.

## Teknologi

| Teknologi | Dipakai untuk |
| --- | --- |
| TypeScript dan React | Seluruh kode website |
| Three.js (React Three Fiber, Drei) | Peta dan model 3D |
| Tailwind CSS | Tampilan |
| Framer Motion | Animasi |
| Vite | Menjalankan dan mem-build project |
| Supabase (opsional) | Akun serta penyimpanan poin dan kemajuan |

Model 3D dibuat langsung dengan kode, tanpa file model dari luar. Panduan teknis ada di
[docs/pengembang.md](docs/pengembang.md).

## Keterbatasan

- Materi bersifat **pengantar dan belum ditinjau ahli**. Praktik adat dapat berbeda antardaerah dan antarkeluarga.
- Banyak materi berasal dari ensiklopedia dan pers. Sebagian rujukan baru dilihat sebagai ringkasan pencarian.
- Kelengkapan tiap daerah belum sama. Sebagian entri disembunyikan karena belum punya foto.
- Foto objek sejenis atau dari tempat lain tidak diberi tanda khusus, sehingga keterangan foto perlu dibaca.
- Model 3D disederhanakan dan **bukan replika**. Bunyi alat musik **dibuat komputer**. Rekaman asli yang tersedia
  hanya pelafalan kata.
- Batas wilayah di peta disederhanakan, bukan untuk keperluan hukum atau navigasi.
- Poin dihitung di browser, sehingga bukan nilai resmi.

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
