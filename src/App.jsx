import { useState } from 'react'
import TabLaporan from './components/TabLaporan.jsx'
import FormBuatLaporan from './components/FormBuatLaporan.jsx'
import DaftarStatus from './components/DaftarStatus.jsx'
import DetailLaporan from './components/DetailLaporan.jsx'
import NavigasiBawah from './components/NavigasiBawah.jsx'
import { laporanAwal, menuNavigasi } from './data/data.js'
import './App.css'

function ringkas(teks, maks = 28) {
  return teks.length > maks ? teks.slice(0, maks).trim() + '...' : teks
}

function hariIni() {
  return new Date().toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

// Halaman Laporan Kerusakan KawanKos (wireframe Tugas 1).
// State: tab aktif, daftar laporan, dan id laporan yang sedang dibuka detailnya.
function App() {
  const [tab, setTab] = useState('buat')
  const [daftar, setDaftar] = useState(laporanAwal)
  const [terpilihId, setTerpilihId] = useState(null)

  const terpilih = daftar.find((laporan) => laporan.id === terpilihId)

  function tambahLaporan(data) {
    const baru = {
      id: Date.now(),
      judul: `${data.jenis}: ${ringkas(data.deskripsi)}`,
      tanggal: hariIni(),
      status: 'Menunggu',
      ...data,
    }
    setDaftar([baru, ...daftar])
    setTab('status')
  }

  return (
    <div className="layar">
      <main className="utama">
        {terpilih ? (
          <DetailLaporan
            laporan={terpilih}
            onKembali={() => setTerpilihId(null)}
          />
        ) : (
          <>
            <h1 className="judul-halaman">Laporan Kerusakan</h1>
            <TabLaporan tab={tab} onPilih={setTab} />
            {tab === 'buat' ? (
              <FormBuatLaporan onKirim={tambahLaporan} />
            ) : (
              <DaftarStatus daftar={daftar} onPilih={setTerpilihId} />
            )}
          </>
        )}
      </main>
      <NavigasiBawah menu={menuNavigasi} />
    </div>
  )
}

export default App
