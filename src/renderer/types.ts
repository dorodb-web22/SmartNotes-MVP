export interface NoteMeta {
  id: string
  title: string
  modified: number
}

declare global {
  interface Window {
    vault: {
      list: () => Promise<NoteMeta[]>
      read: (id: string) => Promise<string>
      write: (id: string, content: string) => Promise<void>
      delete: (id: string) => Promise<void>
      create: (title: string) => Promise<NoteMeta>
    }
  }
}
