# Tema Nurul Bayan — catatan singkat

- `css/style.css`  : CSS dasar lama (tidak diubah, kompatibel dengan semua halaman & render JS).
- `css/theme.css`  : SATU-SATUNYA tempat mengubah tampilan (token warna/huruf, header, hero, kartu, footer, mode gelap).
- `js/ui-extras.js`: bilah info atas (tanggal WIB), navigasi bawah di HP, tombol kembali ke atas.
- `js/main.js`     : animasi huruf/acak pada judul dimatikan (penyebab judul terpotong).
- Data & render tidak diubah: js/konten.js, artikel.js, videos.js, promo-config.js dan *-render.js.
- Admin (`admin-artikel.html`) tidak ada di menu/footer/sitemap; noindex, Disallow di robots.txt,
  header X-Robots-Tag + no-store di netlify.toml. Situs statis tidak bisa memakai kata sandi sungguhan;
  untuk proteksi penuh gunakan Netlify password protection atau Cloudflare Access.
