import Ikon from './Ikon.jsx'
import FotoBukti from './FotoBukti.jsx'
import BadgeStatus from './BadgeStatus.jsx'

// Props: laporan (objek laporan), onPilih (fungsi saat kartu diklik). Tanpa state.
// Jika laporan tanpa foto, area foto tidak ditampilkan (sesuai wireframe).
function ItemLaporan({ laporan, onPilih }) {
  return (
    <li>
      <button className="kartu-laporan" onClick={() => onPilih(laporan.id)}>
        {laporan.foto && <FotoBukti foto={laporan.foto} />}
        <span className="laporan-isi">
          <span className="laporan-judul">{laporan.judul}</span>
          <span className="laporan-tanggal">Dilaporkan {laporan.tanggal}</span>
          <BadgeStatus status={laporan.status} />
        </span>
        <Ikon nama="chevron" />
      </button>
    </li>
  )
}

export default ItemLaporan
