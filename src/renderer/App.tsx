import { useState, useEffect, useCallback } from 'react'
import { Sidebar } from './components/Sidebar'
import { Editor } from './components/Editor'
import { SearchPanel } from './components/SearchPanel'
import { ChatPanel } from './components/ChatPanel'
import type { NoteMeta } from './types'

type View = 'editor' | 'search' | 'chat'

export default function App() {
  const [notes, setNotes] = useState<NoteMeta[]>([])
  const [activeNote, setActiveNote] = useState<string | null>(null)
  const [content, setContent] = useState('')
  const [view, setView] = useState<View>('editor')

  const refresh = useCallback(async () => {
    const list = await window.vault.list()
    setNotes(list)
  }, [])

  useEffect(() => { refresh() }, [refresh])

  useEffect(() => {
    window.vault.onChange(() => refresh())
  }, [refresh])

  const openNote = async (id: string) => {
    const text = await window.vault.read(id)
    setActiveNote(id)
    setContent(text)
    setView('editor')
  }

  const saveNote = async (text: string) => {
    if (!activeNote) return
    await window.vault.write(activeNote, text)
    setContent(text)
  }

  const createNote = async (title: string) => {
    try {
      const meta = await window.vault.create(title)
      await refresh()
      openNote(meta.id)
    } catch (e: any) {
      console.error(e.message)
    }
  }

  const deleteNote = async (id: string) => {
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
        onSearchToggle={() => setView(v => v === 'search' ? 'editor' : 'search')}
        onChatToggle={() => setView(v => v === 'chat' ? 'editor' : 'chat')}
        searchActive={view === 'search'}
        chatActive={view === 'chat'}
      />
      <main className="main">
        {view === 'search' ? (
          <SearchPanel onOpenNote={openNote} />
        ) : view === 'chat' ? (
          <ChatPanel />
        ) : activeNote ? (
          <Editor content={content} onSave={saveNote} />
        ) : (
          <div className="empty-state">
            <div className="empty-icon">📝</div>
            <p>create a note to get started</p>
          </div>
        )}
      </main>
    </div>
  )
}
