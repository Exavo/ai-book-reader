import base64
import io
import os
import tempfile
from pathlib import Path

import streamlit as st
from openai import OpenAI
from PIL import Image

st.set_page_config(page_title="Handwriting Reader + Premium TTS", page_icon="📖", layout="wide")


def to_data_url(image_bytes: bytes, mime_type: str) -> str:
    encoded = base64.b64encode(image_bytes).decode("utf-8")
    return f"data:{mime_type};base64,{encoded}"


def improve_handwriting(client: OpenAI, image_bytes: bytes, mime_type: str, style: str) -> str:
    prompt = (
        "You are an expert handwriting transcription and editor. "
        "Read the uploaded handwritten page accurately, preserving meaning. "
        "Then transform it into a clean, well-structured page with headings, "
        "bullet points, and corrected grammar/spelling while keeping original intent. "
        f"Output style requirement: {style}. "
        "Return only the final cleaned text."
    )

    response = client.responses.create(
        model="gpt-4.1",
        input=[
            {
                "role": "user",
                "content": [
                    {"type": "input_text", "text": prompt},
                    {"type": "input_image", "image_url": to_data_url(image_bytes, mime_type)},
                ],
            }
        ],
    )

    return response.output_text.strip()


def generate_tts(client: OpenAI, text: str, voice: str) -> bytes:
    speech = client.audio.speech.create(
        model="gpt-4o-mini-tts",
        voice=voice,
        input=text,
        instructions=(
            "Read naturally and clearly, as a premium audiobook narrator. "
            "Use steady pacing and expressive but professional tone."
        ),
    )
    return speech.read()


st.title("📖 Handwritten Document Reader + Premium TTS")
st.write(
    "Upload a handwritten image. The app transcribes it into a clear page and reads it aloud "
    "using a high-quality TTS voice."
)

api_key = st.text_input("OpenAI API Key", type="password", value=os.getenv("OPENAI_API_KEY", ""))

col1, col2 = st.columns(2)

with col1:
    uploaded_file = st.file_uploader(
        "Upload handwritten document (JPG/PNG)", type=["jpg", "jpeg", "png"]
    )

with col2:
    style = st.selectbox(
        "Formatting style",
        [
            "Professional report",
            "Study notes",
            "Simple plain text",
            "Meeting minutes",
        ],
    )
    voice = st.selectbox(
        "Premium TTS voice",
        ["alloy", "verse", "aria", "sage"],
    )

if uploaded_file:
    image_bytes = uploaded_file.read()
    image = Image.open(io.BytesIO(image_bytes))
    st.image(image, caption="Uploaded handwritten page", use_container_width=True)

if st.button("Transcribe + Clean + Generate Audio", type="primary", use_container_width=True):
    if not api_key:
        st.error("Please provide your OpenAI API key.")
        st.stop()
    if not uploaded_file:
        st.error("Please upload a handwritten image first.")
        st.stop()

    client = OpenAI(api_key=api_key)

    mime_type = uploaded_file.type or "image/png"

    with st.spinner("Reading handwriting and cleaning text..."):
        cleaned_text = improve_handwriting(client, image_bytes, mime_type, style)

    st.subheader("Cleaned Page")
    st.text_area("Output", cleaned_text, height=350)

    with st.spinner("Generating premium narration..."):
        audio_bytes = generate_tts(client, cleaned_text, voice)

    st.subheader("Narration")
    st.audio(audio_bytes, format="audio/mp3")

    # Download artifacts
    st.download_button(
        "Download Cleaned Text (.txt)",
        data=cleaned_text.encode("utf-8"),
        file_name="cleaned_document.txt",
        mime="text/plain",
        use_container_width=True,
    )

    with tempfile.NamedTemporaryFile(delete=False, suffix=".mp3") as f:
        f.write(audio_bytes)
        audio_path = Path(f.name)

    with open(audio_path, "rb") as f:
        st.download_button(
            "Download Narration (.mp3)",
            data=f.read(),
            file_name="narration.mp3",
            mime="audio/mpeg",
            use_container_width=True,
        )

    try:
        audio_path.unlink(missing_ok=True)
    except OSError:
        pass
