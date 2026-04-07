# AI Book Reader (Handwriting → Clean Text → Premium TTS)

This app lets you upload a handwritten page and then:
1. **Transcribes handwriting**
2. **Transforms it into a clear, formatted page**
3. **Reads it aloud with a premium-quality TTS voice**

## Features
- Handwriting OCR + cleanup using OpenAI vision + reasoning model
- Clean output formatting modes (report, notes, minutes, plain text)
- Natural voice narration with downloadable MP3
- Download cleaned text as `.txt`

## Setup
```bash
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
```

## Run
```bash
streamlit run app.py
```

Then open the local Streamlit URL, upload a handwritten image (JPG/PNG), and click:

**Transcribe + Clean + Generate Audio**

## Notes
- You can paste your `OPENAI_API_KEY` directly in the UI or set it as an environment variable.
- TTS quality/voices depend on your OpenAI account/model access.
