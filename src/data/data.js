// Data contoh dari wireframe halaman Laporan Kerusakan KawanKos.
// foto: 'contoh' = tempat foto (placeholder), alamat gambar = foto yang diunggah, null = tanpa foto.

export const laporanAwal = [
  {
    id: 1,
    judul: 'AC tidak dingin',
    tanggal: '27 Oktober 2026',
    status: 'Menunggu',
    jenis: 'AC',
    deskripsi: 'AC menyala tetapi udara tidak dingin sejak dua hari lalu.',
    foto: 'contoh',
  },
  {
    id: 2,
    judul: 'Keran kamar mandi bocor',
    tanggal: '22 Oktober 2026',
    status: 'Diproses',
    jenis: 'Keran',
    deskripsi: 'Keran di kamar mandi menetes terus walau sudah ditutup rapat.',
    foto: 'contoh',
  },
  {
    id: 3,
    judul: 'Lampu kamar mati',
    tanggal: '10 Oktober 2026',
    status: 'Selesai',
    jenis: 'Lampu',
    deskripsi: 'Lampu kamar mati total sejak kemarin malam.',
    foto: null,
  },
]

export const opsiFasilitas = [
  'AC',
  'Lampu',
  'Keran / Air',
  'Listrik',
  'WiFi',
  'Pintu',
  'Kasur',
  'Lemari',
]

export const tahapProgres = ['Menunggu', 'Diproses', 'Selesai']

export const menuNavigasi = [
  { id: 'beranda', label: 'Beranda', ikon: 'home' },
  { id: 'tagihan', label: 'Tagihan & Riwayat', ikon: 'receipt' },
  { id: 'laporan', label: 'Laporan Kerusakan', ikon: 'wrench' },
  { id: 'info', label: 'Informasi & Pengumuman', ikon: 'bell' },
  { id: 'profil', label: 'Profil', ikon: 'user' },
]
