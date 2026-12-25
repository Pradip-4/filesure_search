export default function Filters({
  states, statuses, state, status, onState, onStatus, onClear, canClear,
}) {
  return (
    <div className="filters">
      <label>
        State
        <select value={state} onChange={(e) => onState(e.target.value)}>
          <option value="">All states</option>
          {states.map((s) => <option key={s}>{s}</option>)}
        </select>
      </label>

      <label>
        Company status
        <select value={status} onChange={(e) => onStatus(e.target.value)}>
          <option value="">All statuses</option>
          {statuses.map((s) => <option key={s}>{s}</option>)}
        </select>
      </label>

      <button type="button" onClick={onClear} disabled={!canClear}>Clear all</button>
    </div>
  )
}