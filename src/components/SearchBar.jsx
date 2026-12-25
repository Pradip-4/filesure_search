export default function SearchBar({ value, onChange }) {
  return (
    <div className="search">
      <label htmlFor="q">Search by company name, old name or company number</label>
      <input
        id="q"
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="e.g. Aarohan Foods"
        autoComplete="off"
        spellCheck="false"
        maxLength={100}
      />
      {value.length >= 100 && <p>Search is limited to 100 characters. Try just the main words.</p>}
    </div>
  )
}