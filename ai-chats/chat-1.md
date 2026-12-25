companies
61.1 kB

I received a take-home assignment from FileSure. Here are the requirements given by the company:
I need to build a company search website using their dataset of 600 fictional Indian companies.
The website must:

Search companies by name, old name and company number.
Find companies even when users make spelling mistakes.
Show enough company details to distinguish similar companies.
Filter companies by state and company status.
Show a clear message when no results are found and suggest what users can try next.
Allow users to download the company list as a CSV file.
Work properly on both mobile and desktop.
Be deployed online using a free hosting service.

The company will judge the design, layout, typography, colours, spacing, responsiveness and overall user experience.
I have uploaded the companies.csv file containing the 600 company records.
First, carefully understand these requirements and inspect my actual CSV file. Tell me what features we need, React and javascript are best, and how we should complete this project. suggest roadmap

Checking the CSV and filing the assignment notes.

I'll start by inspecting your CSV, so the plan fits what's actually in the data.

This is very doable without a backend or database. The hard part is that many of the companies look alike.

What your CSV contains

It has 600 rows and 7 columns: company_number, name, old_name, state, incorporated, status and paid_up_capital_inr.

Finding	What it means for the website
Company numbers are all unique, 21 characters	Use them to identify each company
Only 424 distinct names; 308 rows share a name with another row (up to 5 each)	A name alone isn't enough to tell companies apart
16 rows share name, state and status with another row	Always show the company number and incorporation date too
Only 90 companies have an old name	Show "Formerly …" when there is one
Old names use both "Pvt Ltd" and "Private Limited"	Search should treat them as the same
Some old names match another company's current name	Label results "matched current name" or "matched old name"
10 states, 4 statuses (Active, Amalgamated, Strike Off, Under Liquidation)	Simple dropdowns or chips work
Features

Required

One search box for name, old name and company number
Typo tolerance, with exact matches ranked first
State and status filters, a result count and "Clear filters"
Results showing name, old name, number, state, status, incorporation date, paid-up capital (such as ₹1.42 crore) and Private or Public
A no-results screen that suggests close names, checking the spelling or removing a filter
CSV download of the current results (all 600 when nothing is filtered)

Worth adding: sorting, pagination, highlighted matches, a copy button for company numbers and filters saved in the URL.

Skip: login, database, admin panel and AI chat. None were asked for.

Are React and JavaScript the best choice?

They're a good choice, though not the only one. Plain JavaScript could do this, but React makes search, filters and results easier to keep in sync.

I suggest React + JavaScript + Vite, with Fuse.js for fuzzy search, Papa Parse for CSV, plain CSS (or Tailwind if you know it) and Vercel for free hosting. Use TypeScript only if you're already comfortable with it.

Design direction

Make it feel like a clear business registry: a prominent search box, a table on desktop and stacked cards on mobile. Use a cool white background, navy text, one blue accent and coloured status labels that also include the status in words. IBM Plex Sans would suit it well.

Roadmap
Setup: create the Vite project, push it to GitHub and load the CSV.
Search: normalise case, punctuation and "Pvt Ltd", then rank exact, partial and fuzzy matches. Treat company numbers as exact or partial matches, so a wrong number doesn't silently return another company.
Filters and results: combine search with filters, then add sorting and pagination.
Empty state and download: add suggestions and CSV export.
Design: style mobile first, then desktop. Check keyboard use and contrast.
Test: try typos, old names, partial numbers, duplicate names and filter combinations on a real phone.
Deploy: publish on Vercel and write a short README explaining your decisions and trade-offs.

Deploy a rough version right after step 2, so hosting problems don't surprise you at the end. Also learn how the search ranking works, since they may ask you about it.

When is the submission deadline? That decides how many of the extras to include.

I want this website to look professional, like a real company website, not a basic college project. Design a clean and modern company search page for FileSure. It should be easy to use for CAs, lawyers and business owners. Suggest the layout, colours, fonts, search bar, filters and results table. Make sure it looks good on mobile also.

I'll design the search page for desktop and mobile, using real records from your CSV.

I created a desktop and mobile design for FileSure. It shows a misspelled search, "Arohan foods", returning real records from your CSV. It's a visual mockup, so search and filters don't work yet.

Layout: a navy header, then a large search area with filters, then results. The search box comes first because that's what CAs, lawyers and business owners are there to do.
Colours: navy #14213D, blue #0B5C8E for actions, and a pale grey #F5F7F9 background. Status labels have their own colours and always include the status in words.
Font: IBM Plex Sans, with evenly spaced digits in the table so figures are easy to compare.
Search bar: one box for name, old name and company number, with a short hint below it.
Filters: a state dropdown and status chips on desktop, and two dropdowns on mobile.
Results table: company name, number and old name sit together, followed by state, incorporation date, capital and status. On mobile, each row becomes a card.

The no-results screen isn't drawn yet. I'd add it next, with close name suggestions and a "Clear filters" button.

Now help me create the project from scratch using React and Vite. I am using VS Code on Windows. Give me the exact terminal commands and folder structure. Explain each step in simple language. Don't skip any important steps.

Run each step in order and check its result before moving on. At the end you'll have a running app that loads all 600 companies.

1. Install the tools

Install these with the default options, then restart VS Code:

Node.js (LTS version) from nodejs.org. It runs the project tools. Vite needs version 20.19+ or 22.12+. vite
Git from git-scm.com. It saves versions of your code and sends them to GitHub.
2. Open the terminal

In VS Code, press Ctrl + ` . Click the small arrow next to + and choose Command Prompt. The commands below are written for it.

bat
node -v
npm -v
git --version

Each should print a version number.

3. Create the project
bat
cd %USERPROFILE%\Documents
npm create vite@latest filesure-search -- --template react

If it asks to install create-vite, type y. If it asks to install and start now, choose No. For any other question, keep the default.

bat
cd filesure-search
code .

This opens the project folder in VS Code. Open a Command Prompt terminal again in that window. If code isn't recognised, use File → Open Folder.

4. Install the packages
bat
npm install
npm install fuse.js papaparse

The first installs React and Vite. The second adds typo-tolerant search (Fuse.js) and CSV reading (Papa Parse).

5. Add your data and folders

This assumes companies.csv is in Downloads:

bat
copy "%USERPROFILE%\Downloads\companies.csv" public\
mkdir src\components
mkdir src\utils
Folder structure

We'll add the files marked "later" as we build each feature.

text
filesure-search/
├─ public/
│  └─ companies.csv
├─ src/
│  ├─ components/        (later)
│  │  ├─ SearchBar.jsx
│  │  ├─ Filters.jsx
│  │  ├─ ResultsTable.jsx
│  │  ├─ EmptyState.jsx
│  │  └─ DownloadButton.jsx
│  ├─ utils/             (later)
│  │  ├─ search.js
│  │  ├─ format.js
│  │  └─ downloadCsv.js
│  ├─ App.jsx            main screen
│  ├─ main.jsx           starts React
│  └─ index.css          styles
├─ index.html
├─ package.json          list of packages
└─ vite.config.js
6. Test that the data loads

Replace everything in src/App.jsx with:

jsx
import { useEffect, useState } from 'react'
import Papa from 'papaparse'

export default function App() {
  const [companies, setCompanies] = useState([])
  const [error, setError] = useState('')

  useEffect(() => {
    Papa.parse('/companies.csv', {
      download: true,
      header: true,
      skipEmptyLines: true,
      complete: (result) => setCompanies(result.data),
      error: () => setError('Could not load the company list.'),
    })
  }, [])

  return (
    <main>
      <h1>FileSure company search</h1>
      <p>{error || `${companies.length} companies loaded`}</p>
    </main>
  )
}

Replace everything in src/index.css with:

css
body {
  margin: 0;
  padding: 24px;
  font-family: system-ui, sans-serif;
  background: #f5f7f9;
  color: #14213d;
}

Save both files, then run:

bat
npm run dev

Open http://localhost:5173 (or the address the terminal shows). You should see 600 companies loaded. Press Ctrl + C to stop the server.

7. Save to GitHub

Create an empty repository named filesure-search on github.com, without a README. Check whether FileSure allows a public repository, and choose private if unsure.

bat
git init
git config user.name "Your Name"
git config user.email "you@example.com"
git add .
git commit -m "Set up project and load company data"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/filesure-search.git
git push -u origin main

Replace the name, email and username with yours. GitHub may ask you to sign in.

8. Deploy early

On vercel.com, sign in with GitHub, choose Add New → Project, import the repository and click Deploy. Later pushes to main will update the site automatically.

Once you see the 600 count, tell me and we'll build the search. If anything fails, paste the full error message.

Now implement the company search feature. Users should be able to search using company name, old company name and company number. It should also find companies when users make spelling mistakes. Use Fuse.js if suitable. Test similar company names carefully because this is an important part of my assignment.

I'll build the search and test it against all 600 records, comparing Fuse.js on its own with a stricter word-by-word match.

Search now works by name, old name and company number, including with spelling mistakes. I tested it on your data, and a trial Vite build succeeded. I haven't checked the screen in a browser.

Add it to your project

Unzip filesure-search-update.zip.
Copy its src folder and test-search.mjs into your filesure-search folder, replacing files when Windows asks.
Run:
bat
node test-search.mjs
npm run dev

How it works

"Pvt Ltd", "Private Limited", punctuation and capitals don't affect results.
Names are compared word by word, allowing small typing mistakes. If any company matches as typed, typo guesses are hidden.
Fuse.js is the backup when that finds nothing, and shows up to 10 "similar spelling" results.
Company numbers allow partial matches but never guesses. Type at least four digits in a row.

Test results

Test	Result
Exact current name	600 of 600 found
Full company number	600 of 600 returned only the right company
One typo in current and old names, Fuse.js alone	690 of 690 found, average 10.6 results
One typo, word-by-word matching	690 of 690 found, average 2.8 results

That difference is why Fuse.js isn't the main matcher: it returned far more unrelated companies. You can explain this in your README and interview.

My first version missed five typos, all where "Agro" became "ago" or "aro", so I allowed one mistake in three-letter words. These tests are script-generated and don't cover every way people misspell, so try your own searches too:

Arohan foods should show 4 companies, two of them matched by old name.
Manthan Logistics should show several similar companies. Check that state and number tell them apart.
U26090DL2003PTC124113 (one digit changed) should show no match.

Next come the state and status filters, then the CSV download.

Filesure search update
ZIP
Search
Code
·JS

not give me like this file give me code and steps hear i can understand and use like the previous projects

Sure, here is all the code with simple steps you can copy and follow.

Open your filesure-search folder in VS Code and do these steps in order. Your folders and packages from the setup stay the same. Select all the old code in a file before pasting.

Step 1: Search logic

Create src/utils/search.js. This is the brain of the search.

js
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
Step 2: Search box

Create src/components/SearchBar.jsx.

jsx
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
      />
    </div>
  )
}
Step 3: Results table

Create src/components/ResultsTable.jsx. It shows the details that separate similar companies.

jsx
const date = (iso) =>
  new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
const rupees = (n) => '₹' + Number(n).toLocaleString('en-IN')

export default function ResultsTable({ results }) {
  return (
    <table>
      <thead>
        <tr><th>Company</th><th>State</th><th>Incorporated</th><th>Paid-up capital</th><th>Status</th></tr>
      </thead>
      <tbody>
        {results.map(({ company: c, matched }) => (
          <tr key={c.company_number}>
            <td>
              <strong>{c.name}</strong>
              <div className="muted">{c.company_number}</div>
              {c.old_name && <div className="muted">Formerly {c.old_name}</div>}
              {matched && <div className="match">Matched {matched}</div>}
            </td>
            <td data-label="State">{c.state}</td>
            <td data-label="Incorporated">{date(c.incorporated)}</td>
            <td data-label="Paid-up capital">{rupees(c.paid_up_capital_inr)}</td>
            <td data-label="Status">{c.status}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
Step 4: Connect everything

Replace src/App.jsx.

jsx
import { useEffect, useMemo, useState } from 'react'
import Papa from 'papaparse'
import SearchBar from './components/SearchBar'
import ResultsTable from './components/ResultsTable'
import { buildIndex, searchCompanies } from './utils/search'

export default function App() {
  const [companies, setCompanies] = useState([])
  const [status, setStatus] = useState('Loading companies…')
  const [query, setQuery] = useState('')
  const [limit, setLimit] = useState(25)

  useEffect(() => {
    Papa.parse('/companies.csv', {
      download: true,
      header: true,
      skipEmptyLines: true,
      complete: (result) => {
        setCompanies(result.data)
        setStatus('')
      },
      error: () => setStatus('Could not load the company list.'),
    })
  }, [])

  const index = useMemo(() => buildIndex(companies), [companies])
  const results = useMemo(() => searchCompanies(index, query), [index, query])

  return (
    <main>
      <h1>FileSure company search</h1>
      <SearchBar value={query} onChange={(q) => { setQuery(q); setLimit(25) }} />
      <p aria-live="polite">{status || `${results.length} companies found`}</p>
      {results.length > 0 && <ResultsTable results={results.slice(0, limit)} />}
      {!status && results.length === 0 && (
        <p>No match. Check the spelling, try fewer words or enter the company number.</p>
      )}
      {results.length > limit && <button onClick={() => setLimit(limit + 25)}>Show more</button>}
    </main>
  )
}
Step 5: Styling

Replace

https://claude.ai/share/cae12a54-ce9e-4bd7-b6c9-04d198514c06
