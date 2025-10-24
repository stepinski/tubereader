# TubeReader Python Builder

Generates EPUB files from YouTube transcripts and uploads to Google Drive.

## Setup
```bash
conda create -n tubereader python=3.10
conda activate tubereader
pip install -r requirements.txt
```

## Usage
```bash
python build_epub.py
```

## Config

Set these in `.env`:
- `GOOGLE_DRIVE_FOLDER_ID` — Google Drive folder to upload to
- `GEMINI_API_KEY` — Optional, for transcript processing
