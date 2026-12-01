# Portofolio Digital Interaktif v2 (Siap Deploy — 2 Foto Resmi)

Website portofolio multi-halaman bertema **Putih, Biru Langit, dan Navy** dengan integrasi kedua foto resmimu, tanpa tombol upload demo sehingga aman dan profesional saat langsung di-deploy.

## Struktur Folder
```text
portofolio-digital-interaktif-v2/
├── index.html          # 4 Halaman: Beranda, Tentang Saya, Project Saya, Pengalaman
├── css/
│   └── style.css       # Gaya editorial biru-putih, teks 3 lapis, & animasi tumpukan foto
├── js/
│   ├── data.js         # PUSAT DATA (Edit nama lengkap, email, proyek, & pengalaman di sini)
│   └── app.js          # Logika routing, parallax 3D, dual-photo stack, filter, & Ctrl+K
├── assets/
│   ├── foto-biru.jpg   # Foto seragam biru langit (potongan 3:4 rapi)
│   └── foto-putih.jpg  # Foto seragam putih tersenyum (potongan 3:4 rapi)
└── README.md
```

## Cara Mengganti Nama Lengkap & Biodata
1. Ekstrak file `.zip` ini terlebih dahulu ke folder biasa.
2. Buka folder di **VS Code**, lalu buka file **`js/data.js`**.
3. Ubah teks di bagian paling atas:
   ```js
   fullName: "Nama Asli Kamu",
   email: "emailaslikamu@gmail.com",
   whatsappNumber: "6281234567890",
   ```
4. Simpan dengan **`Ctrl + S`**, lalu buka `index.html` di browser (atau tekan `Ctrl + F5` untuk muat ulang).

## Cara Deploy Gratis ke GitHub Pages
1. Buat repositori baru di GitHub.
2. Unggah seluruh isi folder `portofolio-digital-interaktif-v2` (pastikan `index.html`, `css/`, `js/`, dan `assets/` berada di root repositori).
3. Buka **Settings > Pages**, pilih branch `main` dan folder `/ (root)`, lalu klik **Save**.

## Pembaruan v3 (Interaktif Halus + Responsif)
File baru, file lama tidak diubah: `css/extras.css` dan `js/extras.js`.
Untuk kembali ke tampilan v2, hapus dua baris `extras` di `index.html`.

- Beranda: pita teknologi berjalan, chip Python/Flask/PWA/Tailwind melayang (klik untuk filter proyek), peran bergantian, foto berganti otomatis, geser untuk ganti foto di HP.
- Semua halaman: bar progres scroll, latar lembut bergerak, cahaya mengikuti kursor (desktop), kartu muncul saat di-scroll, sorotan di dalam kartu.
- Tentang Saya: angka statistik menghitung naik, meter level skill.
- Ctrl + K: bisa dinavigasi dengan panah atas/bawah dan Enter.
- Responsif: navigasi muat di layar 360px, tombol pencarian tersedia di HP, tinggi layar dinamis (dvh), area aman notch, HP landscape, dan mode kurangi animasi.

Mau mengatur chip melayang atau teks peran? Ubah `profile.roles` di `js/data.js` (opsional) atau daftar `floatChips` di `js/extras.js`.
"# portofoliosatria" 
