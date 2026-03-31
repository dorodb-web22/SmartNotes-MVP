import http from 'http'

const OLLAMA_URL = 'http://127.0.0.1:11434'

interface ChatMessage {
  role: 'user' | 'assistant' | 'system'
  content: string
}

export async function ollamaChat(
  model: string,
  messages: ChatMessage[],
): Promise<string> {
  return new Promise((resolve, reject) => {
    const body = JSON.stringify({ model, messages, stream: false })

    const req = http.request(`${OLLAMA_URL}/api/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    }, res => {
      let data = ''
      res.on('data', chunk => data += chunk)
      res.on('end', () => {
        try {
          const parsed = JSON.parse(data)
          resolve(parsed.message?.content || '')
        } catch {
          reject(new Error('failed to parse ollama response'))
        }
      })
    })

    req.on('error', () => reject(new Error('ollama not running — start it with `ollama serve`')))
    req.setTimeout(30000, () => { req.destroy(); reject(new Error('ollama timeout')) })
    req.write(body)
    req.end()
  })
}

export async function ollamaHealthCheck(): Promise<boolean> {
  return new Promise(resolve => {
    const req = http.get(`${OLLAMA_URL}/api/tags`, res => {
      resolve(res.statusCode === 200)
    })
    req.on('error', () => resolve(false))
    req.setTimeout(3000, () => { req.destroy(); resolve(false) })
  })
}
