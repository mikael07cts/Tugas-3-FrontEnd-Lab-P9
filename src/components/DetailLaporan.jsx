import Ikon from './Ikon.jsx'
import FotoBukti from './FotoBukti.jsx'
import BadgeStatus from './BadgeStatus.jsx'
import { tahapProgres } from '../data/data.js'

// Props: laporan (objek laporan yang dipilih), onKembali (fungsi kembali ke daftar).
// Tanpa state: tahap progres dihitung dari laporan.status.
function DetailLaporan({ laporan, onKembali }) {
  const tahapSekarang = tahapProgres.indexOf(laporan.status)

  return (
    <>
      <button className="tombol-kembali" onClick={onKembali}>
        <Ikon nama="kembali" />
        Kembali ke status laporan
      </button>
      <h1 className="judul-halaman">Detail Laporan</h1>

      <article className="kartu-detail">
        {laporan.foto && <FotoBukti foto={laporan.foto} ukuran="besar" />}

        <div className="detail-atas">
          <div>
            <h2 className="detail-judul">{laporan.judul}</h2>
            <p className="laporan-tanggal">Dilaporkan {laporan.tanggal}</p>
          </div>
          <BadgeStatus status={laporan.status} />
        </div>

        <dl className="detail-rincian">
          <div>
            <dt>Jenis fasilitas</dt>
            <dd>{laporan.jenis}</dd>
          </div>
          <div>
            <dt>Deskripsi</dt>
            <dd>{laporan.deskripsi}</dd>
          </div>
        </dl>

        <h3 className="progres-judul">Progres penanganan</h3>
        <ol className="progres">
          {tahapProgres.map((tahap, i) => (
            <li
              key={tahap}
              className={i === tahapSekarang ? 'tahap sekarang' : 'tahap'}
            >
              <span className="titik" />
              {tahap}
            </li>
          ))}
        </ol>
      </article>
    </>
  )
}

export default DetailLaporan
