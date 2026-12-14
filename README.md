# TAYO – Tanya-Tanya Yogyakarta

Website tanya jawab seputar Provinsi Daerah Istimewa Yogyakarta (wisata, sejarah, budaya, kuliner, transportasi, itinerary). Dibuat dengan HTML, CSS, dan JavaScript murni, tanpa backend dan tanpa build tool.

## Fitur
- Antarmuka chat bertema biru langit dengan ilustrasi Tugu Yogyakarta dan logo TAYO
- Contoh pertanyaan, tombol cepat, galeri 10 tempat terkenal, bantuan, dan reset percakapan
- Menu Ketentuan Penggunaan dan Hubungi Kami (WhatsApp dan Instagram)
- Kartu tempat dengan foto, alamat, dan tautan Google Maps
- Responsif untuk ponsel (sidebar menjadi laci geser)

## Struktur
```
index.html
css/style.css
js/data.js      <- isi pengetahuan (tempat & topik), edit di sini
js/app.js       <- logika chat dan antarmuka
assets/logo.jpeg
assets/tugu.svg
assets/places/  <- taruh foto tempat di sini
```

## Menambahkan foto tempat
Simpan foto dengan nama berikut di `assets/places/` (format .jpg, .jpeg, .png, atau .webp). Jika foto belum ada, otomatis tampil ilustrasi pengganti.

| Tempat | Nama file |
|---|---|
| Kawasan Wisata Malioboro | `malioboro.jpg` |
| Titik Nol Kilometer | `nol.jpg` |
| Kampung Wisata Taman Sari | `tamansari.jpg` |
| Keraton Ngayogyakarta Hadiningrat | `keraton.jpg` |
| Museum Benteng Vredeburg | `vredeburg.jpg` |
| Taman Pintar Yogyakarta | `tamanpintar.jpg` |
| Gembira Loka Zoo | `gembiraloka.jpg` |
| Alun-Alun Kidul | `alkid.jpg` |
| Tebing Breksi | `breksi.jpg` |
| Pantai Parangtritis | `parangtritis.jpg` |

Gunakan foto milik sendiri atau berlisensi bebas (misalnya Wikimedia Commons dengan mencantumkan atribusi). Disarankan lebar sekitar 1000 px agar ringan.

## Menjalankan lokal
Buka `index.html` di browser, atau jalankan server sederhana:
```bash
python -m http.server 8000
```
lalu buka http://localhost:8000

## Publikasi di GitHub Pages
```bash
git init
git add .
git commit -m "TAYO: Tanya-Tanya Yogyakarta"
git branch -M main
git remote add origin https://github.com/USERNAME/tayo.git
git push -u origin main
```
Di GitHub: **Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: main / (root) → Save**. Situs akan aktif di `https://USERNAME.github.io/tayo/`.

## Kontak
- WhatsApp: +62 838-6171-9422
- Instagram: [@frshaf_](https://www.instagram.com/frshaf_/)

## Catatan
Jawaban TAYO berasal dari basis pengetahuan statis di `js/data.js` (pencocokan kata kunci), bukan AI generatif. Cek jam buka dan tarif ke pengelola tempat.
