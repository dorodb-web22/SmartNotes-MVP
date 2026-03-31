import { useState, useEffect, useCallback } from 'react'
import { Sidebar } from './components/Sidebar'
import { Editor } from './components/Editor'
import { SearchPanel } from './components/SearchPanel'
import type { NoteMeta } from './types'

export default function App() {
  const [notes, setNotes] = useState<NoteMeta[]>([])
  const [activeNote, setActiveNote] = useState<string | null>(null)
  const [content, setContent] = useState('')
  const [showSearch, setShowSearch] = useState(false)

  const refresh = useCallback(async () => {
    const list = await window.vault.list()
    setNotes(list)
  }, [])

  useEffect(() => { refresh() }, [refresh])

  const openNote = async (id: string) => {
    const text = await window.vault.read(id)
    setActiveNote(id)
    setContent(text)
    setShowSearch(false)
  }

  const saveNote = async (text: string) => {
    if (!activeNote) return
    await window.vault.write(activeNote, text)
    setContent(text)
  }

  const createNote = async () => {
    const title = prompt('Note title:')
    if (!title?.trim()) return
    try {
      const meta = await window.vault.create(title.trim())
      await refresh()
      openNote(meta.id)
    } catch (e: any) {
      alert(e.message)
    }
  }

  const deleteNote = async (id: string) => {
    if (!confirm('Delete this note?')) return
    await window.vault.delete(id)
    if (activeNote === id) {
      setActiveNote(null)
      setContent('')
    }
    refresh()
  }

  return (
    <div className="app">
      <Sidebar
        notes={notes}
        activeNote={activeNote}
        onSelect={openNote}
        onCreate={createNote}
        onDelete={deleteNote}
        onSearchToggle={() => setShowSearch(s => !s)}
      />
      <main className="main">
        {showSearch ? (
          <SearchPanel onOpenNote={openNote} />
        ) : activeNote ? (
          <Editor content={content} onSave={saveNote} />
        ) : (
          <div className="empty-state">
            <p>select a note or create one</p>
          </div>
        )}
      </main>
    </div>
  )
}
