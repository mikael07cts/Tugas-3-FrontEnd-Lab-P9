// Props: tab (tab aktif: 'buat' | 'status'), onPilih (fungsi saat tab diklik).
const daftarTab = [
  { id: 'buat', label: 'Buat Laporan' },
  { id: 'status', label: 'Status Laporan' },
]

function TabLaporan({ tab, onPilih }) {
  return (
    <div className="tablist" role="tablist" aria-label="Laporan kerusakan">
      {daftarTab.map((t) => (
        <button
          key={t.id}
          role="tab"
          aria-selected={t.id === tab}
          className={t.id === tab ? 'tab aktif' : 'tab'}
          onClick={() => onPilih(t.id)}
        >
          {t.label}
        </button>
      ))}
    </div>
  )
}

export default TabLaporan
