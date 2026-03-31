import type { NoteMeta } from '../types'

interface Props {
  notes: NoteMeta[]
  activeNote: string | null
  onSelect: (id: string) => void
  onCreate: () => void
  onDelete: (id: string) => void
  onSearchToggle: () => void
  onChatToggle: () => void
}

export function Sidebar({ notes, activeNote, onSelect, onCreate, onDelete, onSearchToggle, onChatToggle }: Props) {
  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h1>SmartNotes</h1>
        <div className="sidebar-actions">
          <button onClick={onChatToggle} title="Ask AI" className="icon-btn">✦</button>
          <button onClick={onSearchToggle} title="Search" className="icon-btn">⌕</button>
          <button onClick={onCreate} title="New note" className="icon-btn">+</button>
        </div>
      </div>
      <nav className="note-list">
        {notes.map(n => (
          <div
            key={n.id}
            className={`note-item ${activeNote === n.id ? 'active' : ''}`}
            onClick={() => onSelect(n.id)}
          >
            <span className="note-title">{n.title}</span>
            <button
              className="delete-btn"
              onClick={e => { e.stopPropagation(); onDelete(n.id) }}
            >×</button>
          </div>
        ))}
        {notes.length === 0 && (
          <p className="no-notes">no notes yet</p>
        )}
      </nav>
    </aside>
  )
}
