import Fuse from 'fuse.js'

const LEGAL = ['private', 'limited']

// Make text simple: small letters, no punctuation, Pvt = Private
export function normalise(text) {
  return (text || '')
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, ' ')
    .replace(/\bpvt\b/g, 'private')
    .replace(/\bltd\b/g, 'limited')
    .trim()
}

// Count typing mistakes: missing, extra, wrong or swapped letters
function typos(a, b) {
  const d = [...Array(a.length + 1)].map((_, i) => [i])
  for (let j = 1; j <= b.length; j++) d[0][j] = j
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + cost)
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1)
      }
    }
  }
  return d[a.length][b.length]
}

// How many mistakes are allowed for a word
const allowed = (word) => (word.length < 3 ? 0 : word.length < 8 ? 1 : 2)

// Split into words and ignore "Private Limited", even if misspelt
const words = (text) =>
  normalise(text)
    .split(' ')
    .filter((w) => w && !LEGAL.some((l) => typos(w, l) <= (w.length > 4 ? 2 : 0)))

export function buildIndex(companies) {
  const items = companies.map((company) => ({
    company,
    number: company.company_number.toLowerCase(),
    names: [
      { words: words(company.name), field: 'name' },
      { words: words(company.old_name), field: 'old name' },
    ].filter((n) => n.words.length),
  }))
  // Fuse.js is the backup for bigger mistakes
  const fuse = new Fuse(
    items.map(({ company, names }) => ({ company, text: names.map((n) => n.words.join(' ')) })),
    { keys: ['text'], threshold: 0.3, ignoreLocation: true },
  )
  return { items, fuse }
}

// Lower score is better. null means no match.
function score(query, name) {
  const joined = name.join('')
  const q = query.join('')
  if (joined === q) return 0

  let total = 0
  for (const word of query) {
    let best = Infinity
    for (const target of name) {
      if (word === target) best = 0
      else if (target.startsWith(word)) best = Math.min(best, 0.5)
      else {
        const n = typos(word, target)
        if (n <= allowed(word)) best = Math.min(best, n + 1)
      }
    }
    total += best
  }
  if (total !== Infinity) return 1 + total

  // Missing space, for example "aarohanfoods"
  if (q.length >= 6 && joined.includes(q)) return 2
  return null
}

export function searchCompanies(index, rawQuery) {
  const { items, fuse } = index
  if (!rawQuery.trim()) return items.map(({ company }) => ({ company, matched: null }))

  // Company number search (4 or more digits together)
  const compact = rawQuery.toLowerCase().replace(/[^a-z0-9]/g, '')
  if (/\d{4}/.test(compact)) {
    return items
      .filter((item) => item.number.includes(compact))
      .map(({ company }) => ({ company, matched: 'company number' }))
  }

  const query = words(rawQuery)
  if (!query.length) return []

  const hits = []
  for (const { company, names } of items) {
    let best = null
    for (const name of names) {
      const s = score(query, name.words)
      if (s === null) continue
      const extra = Math.max(0, name.words.length - query.length)
      if (!best || s < best.score) best = { company, matched: name.field, score: s, extra }
    }
    if (best) hits.push(best)
  }

  if (!hits.length) {
    return fuse
      .search(query.join(' '))
      .slice(0, 10)
      .map((r) => ({ company: r.item.company, matched: 'similar spelling' }))
  }

  // If some companies match as typed, hide the typo guesses
  const clean = hits.filter((h) => h.score < 2)
  return (clean.length ? clean : hits).sort(
    (a, b) =>
      a.score - b.score ||
      (a.matched === 'name' ? 0 : 1) - (b.matched === 'name' ? 0 : 1) ||
      a.extra - b.extra ||
      a.company.name.localeCompare(b.company.name),
  )
}