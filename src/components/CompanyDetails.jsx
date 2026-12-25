import { useEffect, useRef } from 'react'
import { date, rupees } from '../utils/format'

export default function CompanyDetails({ company: c, onClose }) {
  const ref = useRef(null)
  useEffect(() => { if (!ref.current.open) ref.current.showModal() }, [])

  const rows = [
    ['CIN', c.company_number],
    ['Old name', c.old_name || 'None listed'],
    ['State', c.state],
    ['Incorporated', date(c.incorporated)],
    ['Status', c.status],
    ['Paid-up capital', rupees(c.paid_up_capital_inr)],
  ]

  return (
    <dialog ref={ref} onClose={onClose}>
      <h2>{c.name}</h2>
      <dl>
        {rows.map(([label, value]) => (
          <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
        ))}
      </dl>
      <button onClick={() => ref.current.close()}>Close</button>
    </dialog>
  )
}