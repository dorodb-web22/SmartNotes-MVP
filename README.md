# SmartNotes MVP

Local-first, privacy-focused note-taking app with AI-powered search and Q&A. Everything runs on your machine — no cloud, no API keys, no data leaves your device.

## Stack

- **Electron** — desktop shell
- **React + TypeScript** — renderer
- **TipTap** — rich text / markdown editor
- **Ollama** — local LLM for Q&A over your notes
- **chokidar** — file watcher for live vault sync

## Structure

```
src/
├── main/
│   ├── index.ts     # window + IPC setup
│   ├── preload.ts   # context bridge
│   ├── vault.ts     # local file CRUD
│   ├── ollama.ts    # local LLM integration
│   └── watcher.ts   # file watcher
└── renderer/
    ├── App.tsx
    ├── components/
    │   ├── Editor.tsx      # tiptap editor
    │   ├── Sidebar.tsx     # note list
    │   ├── SearchPanel.tsx # keyword search
    │   └── ChatPanel.tsx   # AI Q&A
    └── styles.css
```

## Setup

```bash
npm install
npm run build
npm start
```

For AI features, install and run [Ollama](https://ollama.com):
```bash
ollama serve
ollama pull mistral
```

## Features

- Create, edit, delete notes (stored as local `.md` files)
- TipTap editor with formatting toolbar
- Auto-save on edit (800ms debounce)
- Keyword search across notes
- Ask questions about your notes via local LLM (Ollama)
- File watcher — external changes auto-refresh the sidebar
- Dark theme

## What's next

- Semantic search with embeddings (see [PR #13](https://github.com/AOSSIE-Org/SmartNotes/pull/13))
- Hybrid search (vector + BM25 keyword via RRF)
- Related notes sidebar
- Knowledge graph visualization

## License

MIT
