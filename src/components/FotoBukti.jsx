import Ikon from './Ikon.jsx'

// Props: foto ('contoh' = placeholder, alamat gambar = foto asli), ukuran ('kecil' | 'besar').
function FotoBukti({ foto, ukuran = 'kecil' }) {
  return (
    <div className={`foto foto-${ukuran}`}>
      {foto === 'contoh' ? (
        <Ikon nama="kamera" ukuran={ukuran === 'besar' ? 40 : 24} />
      ) : (
        <img src={foto} alt="Foto bukti kerusakan" />
      )}
    </div>
  )
}

export default FotoBukti
