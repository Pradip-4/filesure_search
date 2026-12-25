import { date, badge } from '../utils/format'
import { normalise } from '../utils/search'

export default function ResultsTable({ results, nameCounts, onSelect }) {
  return (
    <table>
      <thead>
        <tr><th>Company</th><th>State</th><th>Incorporated</th><th>Status</th><th></th></tr>
      </thead>
      <tbody>
        {results.map(({ company: c, matched }) => {
          const same = nameCounts.get(normalise(c.name))
          return (
            <tr key={c.company_number}>
              <td>
                <strong>{c.name}</strong>
                {same > 1 && <span className="same">{same} companies have this name</span>}
                <div className="muted">CIN: {c.company_number}</div>
                {c.old_name && <div className="muted">Formerly: {c.old_name}</div>}
                {matched && <div className="match">Matched {matched}</div>}
              </td>
              <td data-label="State">{c.state}</td>
              <td data-label="Incorporated">{date(c.incorporated)}</td>
              <td data-label="Status"><span className={badge(c.status)}>{c.status}</span></td>
              <td><button className="link" onClick={() => onSelect(c)}>View details</button></td>
            </tr>
          )
        })}
      </tbody>
    </table>
  )
}