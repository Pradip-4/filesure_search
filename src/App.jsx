import { useEffect, useMemo, useState } from 'react'
import Papa from 'papaparse'
import SearchBar from './components/SearchBar'
import Filters from './components/Filters'
import ResultsTable from './components/ResultsTable'
import CompanyDetails from './components/CompanyDetails'
import EmptyState from './components/EmptyState'
import { buildIndex, searchCompanies, normalise } from './utils/search'

// Get each value once, in A to Z order
const unique = (list, key) => [...new Set(list.map((item) => item[key]))].sort()

export default function App() {
  const [companies, setCompanies] = useState([])
  const [message, setMessage] = useState('Loading companies…')
  const [query, setQuery] = useState('')
  const [state, setState] = useState('')
  const [status, setStatus] = useState('')
  const [limit, setLimit] = useState(25)
  const [selected, setSelected] = useState(null)

  useEffect(() => {
    Papa.parse('/companies.csv', {
      download: true,
      header: true,
      skipEmptyLines: true,
      complete: (result) => {
        setCompanies(result.data)
        setMessage('')
      },
      error: () => setMessage('Could not load the company list.'),
    })
  }, [])

  const index = useMemo(() => buildIndex(companies), [companies])
  const states = useMemo(() => unique(companies, 'state'), [companies])
  const statuses = useMemo(() => unique(companies, 'status'), [companies])

  // First search, then filter
  const matches = useMemo(() => searchCompanies(index, query), [index, query])
  const tooShort = query.trim().length === 1
const results = tooShort ? [] : matches.filter(
  ({ company }) =>
    (!state || company.state === state) && (!status || company.status === status),
)
const approximate = results.length > 0 &&
  matches.every((m) => m.matched === 'similar spelling' || m.score > 2)

const nameCounts = useMemo(() => {
  const counts = new Map()
  companies.forEach((c) => {
    const key = normalise(c.name)
    counts.set(key, (counts.get(key) || 0) + 1)
  })
  return counts
}, [companies])

  // Go back to the first 25 rows after any change
  const change = (setter) => (value) => {
    setter(value)
    setLimit(25)
  }

  const clearAll = () => {
    setQuery('')
    setState('')
    setStatus('')
    setLimit(25)
  }

  return (
    <main>
      <h1>FileSure company search</h1>
      <SearchBar value={query} onChange={change(setQuery)} />
      <Filters
        states={states}
        statuses={statuses}
        state={state}
        status={status}
        onState={change(setState)}
        onStatus={change(setStatus)}
        onClear={clearAll}
        canClear={Boolean(query || state || status)}
      />

      <p aria-live="polite">
  {message ||
    (query.trim()
      ? `${results.length} companies found`
      : `Showing ${results.length} companies. Type a name, old name or CIN to search.`)}
</p>
{approximate && (
  <p className="notice">No exact match. Showing close spellings, so check the CIN and state.</p>
)}

{results.length > 0 && (
  <ResultsTable results={results.slice(0, limit)} nameCounts={nameCounts} onSelect={setSelected} />
)}

{!message && results.length === 0 && (
  <EmptyState
    index={index}
    query={query}
    hidden={tooShort ? 0 : matches.length}
    onPick={change(setQuery)}
    onClearFilters={() => { setState(''); setStatus('') }}
  />
)}

{selected && <CompanyDetails company={selected} onClose={() => setSelected(null)} />}

      {results.length > limit && (
        <button onClick={() => setLimit(limit + 25)}>Show more</button>
      )}
    </main>
  )
}