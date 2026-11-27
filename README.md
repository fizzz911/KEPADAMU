# UNTITLED — personal gift website

Website statis sederhana menggunakan **HTML, CSS, dan JavaScript**. Dibuat agar mudah diedit di Visual Studio Code dan bisa dipublikasikan gratis dengan GitHub Pages.

## 1. Buka di VS Code

1. Ekstrak folder `untitled-gift-site`.
2. Buka VS Code.
3. Pilih **File → Open Folder...** lalu pilih folder `untitled-gift-site`.
4. Untuk preview lokal, pasang ekstensi **Live Server** di VS Code, lalu klik kanan `index.html` → **Open with Live Server**.

## 2. Cara kerja opening dan musik

Saat website pertama kali dibuka, pengunjung akan melihat halaman pembuka dengan tombol **Open**. Ketika tombol itu ditekan, website terbuka dan musik mulai diputar.

Ini memang dibuat dengan satu kali sentuhan karena browser modern umumnya memblokir autoplay audio bersuara sebelum ada interaksi pengguna. Setelah musik berjalan, pengunjung bisa menghentikan atau memutarnya kembali melalui tombol player di bagian **Sound**.

## 3. Isi puisimu

Buka `index.html`, cari komentar `02 / POEM`.

Ganti:
- `[Judul puisi]`
- teks contoh di dalam `<div class="poem-text">`
- `[inisial / nama pena]`

Setiap bait sebaiknya berada dalam elemen `<p>...</p>`. Gunakan `<br>` untuk pindah baris dalam bait yang sama.

## 4. Pasang backsound

1. Siapkan file audio yang boleh kamu gunakan.
2. Letakkan di `assets/audio/`.
3. Ubah nama file menjadi **backsound.mp3** (huruf kecil, tanpa spasi).
4. Di `index.html`, ubah judul lagu dan nama penyanyi pada `#song-title` dan `#song-artist`.

Jika format file bukan MP3, ubah juga `src` dan `type` pada tag `<source>` (contoh: `.ogg` dengan `audio/ogg`).

## 5. Pasang 3–4 foto

Letakkan foto di `assets/images/` dan beri nama:
- `photo-01.jpg`
- `photo-02.jpg`
- `photo-03.jpg`
- `photo-04.jpg` (opsional)

Gunakan nama file persis seperti di atas, atau ubah `src` pada masing-masing tag `<img>` di `index.html`. Ganti juga `alt` dan caption agar sesuai dengan foto. Jika hanya memakai tiga foto, hapus blok `<figure>` keempat.

## 6. Ubah tampilan

Buka `style.css`. Warna utama ada di bagian `:root` paling atas:
- `--paper`: warna latar
- `--ink`: warna teks
- `--muted`: warna teks sekunder
- `--line`: warna garis pemisah
- `--soft`: warna bidang album

## 7. Publish gratis dengan GitHub Pages

1. Buat akun / masuk ke https://github.com
2. Klik **New repository**.
3. Beri nama repository, misalnya `untitled-gift`.
4. Pilih **Public** (GitHub Pages gratis untuk repository public).
5. Upload isi folder project ke repository. Pastikan `index.html` berada di root repository, sejajar dengan `style.css` dan `script.js`.
6. Buka **Settings → Pages**.
7. Pada **Build and deployment**, pilih **Deploy from a branch**.
8. Pilih branch `main` dan folder `/ (root)`, lalu klik **Save**.
9. Tunggu proses deployment. URL website akan muncul di halaman Pages, biasanya `https://USERNAME.github.io/untitled-gift/`.

Setelah mengubah file, commit dan push perubahan ke branch `main`; GitHub Pages akan memperbarui website.

## Struktur folder

```text
untitled-gift-site/
├── index.html
├── style.css
├── script.js
├── README.md
└── assets/
    ├── audio/
    │   └── backsound.mp3       # masukkan file lagumu di sini
    └── images/
        ├── photo-01.jpg        # foto 1
        ├── photo-02.jpg        # foto 2
        ├── photo-03.jpg        # foto 3
        └── photo-04.jpg        # foto 4 (opsional)
```

Folder media disiapkan untuk file personalmu. Tambahkan audio dan foto sendiri sebelum preview final dan sebelum publish.

## Sebelum QR code dicetak

- Uji URL GitHub Pages dari HP, bukan hanya dari laptop.
- Pastikan foto dan audio berhasil dimuat.
- Pastikan semua teks placeholder sudah diganti.
- Gunakan URL GitHub Pages final untuk membuat QR code.
- Ingat: repository public berarti source code dan file media yang diunggah dapat diakses publik. Jangan unggah foto atau audio yang harus benar-benar privat.
