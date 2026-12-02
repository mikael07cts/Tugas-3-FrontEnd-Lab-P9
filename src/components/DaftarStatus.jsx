import ItemLaporan from './ItemLaporan.jsx'

// Props: daftar (array laporan), onPilih (fungsi saat laporan dipilih).
// Merender daftar dengan .map() dan key unik (id laporan). Tanpa state.
function DaftarStatus({ daftar, onPilih }) {
  if (daftar.length === 0) {
    return <p className="kosong">Belum ada laporan.</p>
  }

  return (
    <ul className="daftar-laporan">
      {daftar.map((laporan) => (
        <ItemLaporan key={laporan.id} laporan={laporan} onPilih={onPilih} />
      ))}
    </ul>
  )
}

export default DaftarStatus
