import { useState } from 'react'
import Ikon from './Ikon.jsx'
import { opsiFasilitas } from '../data/data.js'

// Props: onKirim (fungsi yang dipanggil dengan data laporan saat form valid).
// State: jenis, deskripsi, foto (berkas yang dipilih), pesanError.
// Semua input dikendalikan React (controlled input).
function FormBuatLaporan({ onKirim }) {
  const [jenis, setJenis] = useState('')
  const [deskripsi, setDeskripsi] = useState('')
  const [foto, setFoto] = useState(null)
  const [pesanError, setPesanError] = useState('')

  function pilihFoto(e) {
    const berkas = e.target.files[0]
    if (berkas) {
      setFoto({ nama: berkas.name, url: URL.createObjectURL(berkas) })
    }
  }

  function kirim(e) {
    e.preventDefault()
    if (!jenis.trim() || !deskripsi.trim()) {
      setPesanError('Jenis fasilitas dan deskripsi masalah wajib diisi.')
      return
    }
    setPesanError('')
    onKirim({
      jenis: jenis.trim(),
      deskripsi: deskripsi.trim(),
      foto: foto ? foto.url : null,
    })
  }

  return (
    <form className="form" onSubmit={kirim}>
      <label className="field">
        <span className="label">Jenis Fasilitas</span>
        <input
          className="input"
          list="daftar-fasilitas"
          placeholder="Pilih dari daftar atau ketik sendiri"
          value={jenis}
          onChange={(e) => setJenis(e.target.value)}
        />
        <datalist id="daftar-fasilitas">
          {opsiFasilitas.map((opsi) => (
            <option key={opsi} value={opsi} />
          ))}
        </datalist>
      </label>

      <label className="field">
        <span className="label">Deskripsi Masalah</span>
        <textarea
          className="input textarea"
          placeholder="Ceritakan kerusakan yang kamu temukan"
          value={deskripsi}
          onChange={(e) => setDeskripsi(e.target.value)}
        />
      </label>

      <div className="field">
        <span className="label">
          Foto Bukti <span className="opsional">(opsional)</span>
        </span>
        <label className="unggah">
          <input type="file" accept="image/*" onChange={pilihFoto} hidden />
          {foto ? (
            <>
              <img className="unggah-pratinjau" src={foto.url} alt="Pratinjau foto" />
              <span className="unggah-teks">{foto.nama}</span>
            </>
          ) : (
            <>
              <Ikon nama="kamera" />
              <span className="unggah-teks">Ketuk untuk unggah foto</span>
            </>
          )}
        </label>
      </div>

      {pesanError && (
        <p className="pesan-error" role="alert">
          {pesanError}
        </p>
      )}

      <button className="tombol-utama" type="submit">
        Kirim Laporan
      </button>
    </form>
  )
}

export default FormBuatLaporan
