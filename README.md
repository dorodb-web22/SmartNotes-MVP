# SmartNotes MVP

Local-first, privacy-focused note-taking app with AI-powered search. Everything runs on your machine — no cloud, no API keys, no data leaves your device.

## Stack

- **Electron** — desktop shell
- **React + TypeScript** — renderer
- **TipTap** — rich text / markdown editor
- **Local vault** — notes stored as `.md` files on disk

## Structure

```
src/
├── main/         # electron main process
│   ├── index.ts  # window + IPC setup
│   ├── preload.ts
│   └── vault.ts  # local file CRUD
└── renderer/     # react frontend
    ├── App.tsx
    ├── components/
    │   ├── Editor.tsx     # tiptap editor
    │   ├── Sidebar.tsx    # note list
    │   └── SearchPanel.tsx
    └── styles.css
```

## Setup

```bash
npm install
npm run build
npm start
```

For development with hot reload:
```bash
npm run dev          # starts vite dev server
npm run dev:electron # builds + launches electron
```

## What's here

- Create, edit, delete notes (stored as local markdown files)
- TipTap editor with formatting toolbar
- Auto-save on edit (800ms debounce)
- Keyword search across notes
- Dark theme

## What's next

- Semantic search (embedding pipeline from [PR #13](https://github.com/AOSSIE-Org/SmartNotes/pull/13))
- RAG pipeline with Ollama for Q&A over notes
- Related notes sidebar
- Knowledge graph visualization

## License

MIT
