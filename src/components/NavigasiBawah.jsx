import { useState } from 'react'
import Ikon from './Ikon.jsx'

// Props: menu (array { id, label, ikon }).
// State: aktif (id menu terpilih), awalnya 'laporan' karena ini halaman Laporan Kerusakan.
function NavigasiBawah({ menu }) {
  const [aktif, setAktif] = useState('laporan')

  return (
    <nav className="navigasi" aria-label="Navigasi utama">
      {menu.map((item) => (
        <button
          key={item.id}
          className={item.id === aktif ? 'nav-item aktif' : 'nav-item'}
          onClick={() => setAktif(item.id)}
        >
          <Ikon nama={item.ikon} />
          <span>{item.label}</span>
        </button>
      ))}
    </nav>
  )
}

export default NavigasiBawah
