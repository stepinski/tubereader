# TubeReader

Defend your attention. Read YouTube distraction-free.

**Convert YouTube videos to readable EPUBs locally.** Capture videos with Chrome, curate with a desktop app, build offline digests with zero ads or tracking.

## Features

- 🎥 One-click YouTube capture via Chrome extension
- 📋 Curate offline with desktop selector
- 📖 Auto-generated EPUB with transcripts
- 🔒 Distraction-free, no ads, no tracking
- 🎯 Fully local — all processing on your machine

## Quick Start

### Prerequisites

- Node 18+
- Python 3.10+
- ffmpeg

### Install
```bash
npm install --workspaces
cd packages/builder
conda create -n tubereader python=3.10
conda activate tubereader
pip install -r requirements.txt
cd ../..
cp .env.example .env
```

Edit `.env` with your Google Drive folder ID.

### Run
```bash
# Terminal 1: API
cd packages/api && npm run dev

# Terminal 2: Selector
cd packages/selector && npm run start

# Terminal 3: Load extension
# Chrome: chrome://extensions/ → Load unpacked → packages/extension/dist/
```

## Project Structure
tubereader/
├── packages/
│   ├── api/           # Express server
│   ├── extension/     # Chrome extension
│   ├── selector/      # Desktop app
│   └── builder/       # Python EPUB builder
├── docs/
├── .env.example
├── .gitignore
└── README.md

## License

MIT
