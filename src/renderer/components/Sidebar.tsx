import { useState, useRef, useEffect } from 'react'
import type { NoteMeta } from '../types'

interface Props {
  notes: NoteMeta[]
  activeNote: string | null
  onSelect: (id: string) => void
  onCreate: (title: string) => void
  onDelete: (id: string) => void
  onSearchToggle: () => void
  onChatToggle: () => void
  searchActive: boolean
  chatActive: boolean
}

export function Sidebar({ notes, activeNote, onSelect, onCreate, onDelete, onSearchToggle, onChatToggle, searchActive, chatActive }: Props) {
  const [creating, setCreating] = useState(false)
  const [newTitle, setNewTitle] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (creating && inputRef.current) inputRef.current.focus()
  }, [creating])

  const submit = () => {
    const t = newTitle.trim()
    if (t) onCreate(t)
    setNewTitle('')
    setCreating(false)
  }

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h1>SmartNotes</h1>
      </div>
      <div className="sidebar-toolbar">
        <button
          onClick={onChatToggle}
          title="Ask AI"
          className={`tb-btn ${chatActive ? 'active' : ''}`}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"/></svg>
          <span>Ask AI</span>
        </button>
        <button
          onClick={onSearchToggle}
          title="Search"
          className={`tb-btn ${searchActive ? 'active' : ''}`}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
          <span>Search</span>
        </button>
        <button
          onClick={() => setCreating(true)}
          title="New note"
          className="tb-btn new-btn"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
          <span>New</span>
        </button>
      </div>

      {creating && (
        <div className="new-note-input">
          <input
            ref={inputRef}
            type="text"
            placeholder="note title..."
            value={newTitle}
            onChange={e => setNewTitle(e.target.value)}
            onKeyDown={e => {
              if (e.key === 'Enter') submit()
              if (e.key === 'Escape') { setCreating(false); setNewTitle('') }
            }}
            onBlur={() => { if (!newTitle.trim()) setCreating(false) }}
          />
        </div>
      )}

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
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
            </button>
          </div>
        ))}
        {notes.length === 0 && !creating && (
          <p className="no-notes">no notes yet</p>
        )}
      </nav>
    </aside>
  )
}
