import fs from 'fs'
import path from 'path'

export interface NoteMeta {
  id: string
  title: string
  modified: number
}

export class VaultStore {
  private dir: string

  constructor(dir: string) {
    this.dir = dir
  }

  init() {
    if (!fs.existsSync(this.dir)) {
      fs.mkdirSync(this.dir, { recursive: true })
    }
  }

  listNotes(): NoteMeta[] {
    const files = fs.readdirSync(this.dir).filter(f => f.endsWith('.md'))
    return files.map(f => {
      const full = path.join(this.dir, f)
      const stat = fs.statSync(full)
      return {
        id: f.replace('.md', ''),
        title: f.replace('.md', ''),
        modified: stat.mtimeMs,
      }
    }).sort((a, b) => b.modified - a.modified)
  }

  readNote(id: string): string {
    const fp = path.join(this.dir, `${id}.md`)
    if (!fs.existsSync(fp)) return ''
    return fs.readFileSync(fp, 'utf-8')
  }

  writeNote(id: string, content: string) {
    fs.writeFileSync(path.join(this.dir, `${id}.md`), content, 'utf-8')
  }

  deleteNote(id: string) {
    const fp = path.join(this.dir, `${id}.md`)
    if (fs.existsSync(fp)) fs.unlinkSync(fp)
  }

  createNote(title: string): NoteMeta {
    const id = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
    const fp = path.join(this.dir, `${id}.md`)

    if (fs.existsSync(fp)) {
      throw new Error(`note "${id}" already exists`)
    }

    fs.writeFileSync(fp, `# ${title}\n\n`, 'utf-8')
    return { id, title, modified: Date.now() }
  }
}
