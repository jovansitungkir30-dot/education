# Panduan pengembang

Kembali ke [README](../README.md).

## Menjalankan dan mem-build

```bash
npm install        # cukup sekali
npm run dev        # menjalankan di komputer, http://localhost:5173
npm run build      # cek tipe, lalu buat versi siap tayang di folder dist/
npm run preview    # mencoba hasil build
```

Isi folder `dist/` bisa ditaruh di hosting statis mana pun, baik di domain utama maupun subfolder. Alamat memakai
tanda `#`, sehingga server tidak perlu pengaturan khusus. Belum ada deployment otomatis, tes otomatis, atau lint
di repository ini.

## Akun dan database

Akun bersifat opsional. [Supabase](https://supabase.com) dipakai untuk **daftar dan login dengan email** serta
**menyimpan poin dan kemajuan per akun**. Materi website tidak disimpan di database.

1. Buat project di Supabase.
2. Jalankan isi [supabase/schema.sql](../supabase/schema.sql) di **SQL Editor**. Isinya membuat tabel `progress`
   beserta aturan agar setiap orang hanya bisa membaca dan mengubah datanya sendiri.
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
- Tombol **Atur ulang kemajuan** juga menghapus data akun jika sedang masuk.

## Admin contoh

Dashboard di `#/admin` hanya peragaan. Admin tidak memakai server, sehingga pemeriksaan akun terjadi di browser dan
bisa dilewati. Perubahan hanya tersimpan sebagai draf di tab yang sedang dibuka. Jangan memakai kata sandi
sungguhan. Admin yang sebenarnya membutuhkan server, database, dan autentikasi.

## Struktur folder

```
src/pages        satu file untuk tiap halaman
src/components   bagian tampilan (map, exploration, region, learn, credits)
src/data         seluruh materi dan data foto
src/lib          alamat halaman, poin dan kemajuan, akun (supabase.ts), kuis, suara
src/three        scene dan model 3D
public           foto, audio, dan data medan peta
scripts          alat bantu yang dijalankan manual
docs             panduan, laporan cakupan gambar, dan screenshot
```

## Mau mengubah sesuatu?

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

## Aturan isi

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

## Alat bantu

| Perintah | Fungsi |
| --- | --- |
| `node scripts/audit-content.mjs` | Jumlah materi per daerah dan masalah pada foto atau kredit |
| `node scripts/missing-pictures.mjs` | Daftar entri yang belum punya foto |
| `node scripts/image-report.mjs` | Memperbarui `docs/image-coverage.md` |
| `node scripts/image-audit.mjs` | Menghitung gambar yang ada di tiap daerah |
| `python scripts/header-images.py` | Membuat gambar latar header daerah yang belum ada |
