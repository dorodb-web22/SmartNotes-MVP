import { useState, useEffect } from 'react'

interface Message {
  role: 'user' | 'assistant'
  content: string
}

export function ChatPanel() {
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [ollamaUp, setOllamaUp] = useState<boolean | null>(null)

  useEffect(() => {
    window.ai.health().then(setOllamaUp)
  }, [])

  const send = async () => {
    const q = input.trim()
    if (!q || loading) return

    setInput('')
    setMessages(prev => [...prev, { role: 'user', content: q }])
    setLoading(true)

    try {
      const answer = await window.ai.ask(q)
      setMessages(prev => [...prev, { role: 'assistant', content: answer }])
    } catch (e: any) {
      setMessages(prev => [...prev, { role: 'assistant', content: `error: ${e.message}` }])
    }
    setLoading(false)
  }

  if (ollamaUp === false) {
    return (
      <div className="chat-panel">
        <div className="chat-offline">
          <p>ollama is not running</p>
          <code>ollama serve</code>
          <p>then pull a model:</p>
          <code>ollama pull mistral</code>
        </div>
      </div>
    )
  }

  return (
    <div className="chat-panel">
      <div className="chat-messages">
        {messages.length === 0 && (
          <p className="chat-hint">ask anything about your notes</p>
        )}
        {messages.map((m, i) => (
          <div key={i} className={`chat-msg ${m.role}`}>
            <span className="chat-role">{m.role}</span>
            <p>{m.content}</p>
          </div>
        ))}
        {loading && <div className="chat-msg assistant"><span className="chat-role">assistant</span><p className="typing">thinking...</p></div>}
      </div>
      <div className="chat-input">
        <input
          type="text"
          placeholder="ask about your notes..."
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && send()}
          disabled={loading}
          autoFocus
        />
        <button onClick={send} disabled={loading || !input.trim()}>
          →
        </button>
      </div>
    </div>
  )
}
