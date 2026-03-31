import { useState } from 'react'

interface Props {
  onOpenNote: (id: string) => void
}

interface Result {
  noteId: string
  snippet: string
  score: number
}

export function SearchPanel({ onOpenNote }: Props) {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<Result[]>([])
  const [searching, setSearching] = useState(false)

  const search = async () => {
    if (!query.trim()) return
    setSearching(true)

    // basic keyword search across all notes
    const notes = await window.vault.list()
    const matches: Result[] = []
    const q = query.toLowerCase()

    for (const n of notes) {
      const text = await window.vault.read(n.id)
      const lower = text.toLowerCase()
      const idx = lower.indexOf(q)
      if (idx !== -1) {
        const start = Math.max(0, idx - 40)
        const end = Math.min(text.length, idx + q.length + 40)
        matches.push({
          noteId: n.id,
          snippet: '...' + text.slice(start, end) + '...',
          score: 1,
        })
      }
    }

    setResults(matches)
    setSearching(false)
  }

  return (
    <div className="search-panel">
      <div className="search-bar">
        <input
          type="text"
          placeholder="search notes..."
          value={query}
          onChange={e => setQuery(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && search()}
          autoFocus
        />
        <button onClick={search} disabled={searching}>
          {searching ? '...' : 'search'}
        </button>
      </div>
      <div className="search-results">
        {results.map((r, i) => (
          <div key={i} className="search-result" onClick={() => onOpenNote(r.noteId)}>
            <span className="result-title">{r.noteId}</span>
            <span className="result-snippet">{r.snippet}</span>
          </div>
        ))}
        {results.length === 0 && query && !searching && (
          <p className="no-results">no matches</p>
        )}
      </div>
    </div>
  )
}
