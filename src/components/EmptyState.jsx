import { searchCompanies } from '../utils/search'

// Suggest names using one word of the query at a time
function suggest(index, query) {
  const names = query
    .split(/\s+/)
    .filter((w) => w.length > 3 && !/^(private|limited)$/i.test(w))
    .flatMap((w) => searchCompanies(index, w).slice(0, 3).map((r) => r.company.name))
  return [...new Set(names)].slice(0, 4)
}

export default function EmptyState({ index, query, hidden, onPick, onClearFilters }) {
  const text = query.trim()
  const compact = text.replace(/[^a-z0-9]/gi, '')
  let title = 'No company found'
  let tip = 'Check the spelling, use fewer words or search by CIN.'
  let ideas = []

  if (text.length === 1) {
    title = 'Keep typing'
    tip = 'Enter at least 2 characters.'
  } else if (hidden > 0) {
    title = 'No match with these filters'
    tip = `${hidden} found without filters.`
  } else if (/^[ul]?\d{1,3}$/i.test(compact)) {
    tip = 'To search by CIN, enter at least 4 digits in a row.'
  } else if (/\d{4}/.test(compact)) {
    tip = 'Check each character of the CIN. Search by name or CIN, not both together.'
  } else if (/^(\W|private|pvt|limited|ltd)*$/i.test(text)) {
    tip = 'Add a distinctive part of the name, not only "Private Limited".'
  } else {
    ideas = suggest(index, text)
  }

  return (
    <div className="empty">
      <h2>{title}</h2>
      <p>{tip}</p>
      {hidden > 0 && <button onClick={onClearFilters}>Remove filters</button>}
      {ideas.length > 0 && (
        <>
          <p>Try one of these:</p>
          {ideas.map((name) => <button key={name} onClick={() => onPick(name)}>{name}</button>)}
        </>
      )}
    </div>
  )
}