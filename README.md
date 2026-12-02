# KawanKos - Laporan Kerusakan (Tugas 3 di FrontEnd Lab PT M9)

Implementasi halaman **Laporan Kerusakan** dari wireframe Tugas 1 (Figma "Wireframe Prototype FrontEnd Aplikasi KawanKos") memakai Vite + React. Mencakup tiga tampilan: Buat Laporan, Status Laporan, dan Detail Laporan.

## Menjalankan

```bash
npm install
npm run dev
```

## Pohon komponen

```
App                         (state: tab, daftar, terpilihId)
├── TabLaporan              (props: tab, onPilih)
├── FormBuatLaporan         (props: onKirim; state: jenis, deskripsi, foto, pesanError)
├── DaftarStatus            (props: daftar, onPilih -> daftar ber-key)
│   └── ItemLaporan         (props: laporan, onPilih)
│       ├── FotoBukti       (props: foto, ukuran)
│       └── BadgeStatus     (props: status)
├── DetailLaporan           (props: laporan, onKembali)
└── NavigasiBawah           (props: menu; state: aktif)
```
