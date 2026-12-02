// Props: status ('Menunggu' | 'Diproses' | 'Selesai'). Tanpa state.
const kelasStatus = {
  Menunggu: 'badge badge-menunggu',
  Diproses: 'badge badge-diproses',
  Selesai: 'badge badge-selesai',
}

function BadgeStatus({ status }) {
  return <span className={kelasStatus[status]}>{status}</span>
}

export default BadgeStatus
