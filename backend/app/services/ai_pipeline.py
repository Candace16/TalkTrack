import os
import logging
from ..core.config import settings

logger = logging.getLogger(__name__)

# Global variables for models
whisper_model = None
pyannote_pipeline = None

def load_models():
    """Warm-up step to load models into memory at startup."""
    global whisper_model, pyannote_pipeline
    
    if settings.USE_CLOUD_APIS:
        logger.info("USE_CLOUD_APIS is true. Skipping local model load.")
        return

    try:
        import whisper
        from pyannote.audio import Pipeline

        logger.info("Loading Whisper large-v3 model...")
        whisper_model = whisper.load_model("large-v3")
        
        logger.info("Loading PyAnnote 3.0 pipeline...")
        if not settings.HF_TOKEN:
            logger.warning("HF_TOKEN is not set. PyAnnote will fail if not authenticated.")
        
        pyannote_pipeline = Pipeline.from_pretrained(
            "pyannote/speaker-diarization-3.1",
            use_auth_token=settings.HF_TOKEN
        )
        logger.info("Models loaded successfully.")
    except Exception as e:
        logger.error(f"Failed to load models: {e}")

def transcribe_audio(audio_path: str):
    if settings.USE_CLOUD_APIS:
        # Fallback to OpenAI API
        from openai import OpenAI
        client = OpenAI(api_key=settings.OPENAI_API_KEY)
        with open(audio_path, "rb") as audio_file:
            transcript = client.audio.transcriptions.create(
                model="whisper-1", 
                file=audio_file,
                response_format="verbose_json",
                timestamp_granularities=["word"]
            )
            return transcript
    else:
        # Local Whisper model
        if whisper_model is None:
            load_models()
        return whisper_model.transcribe(audio_path, word_timestamps=True)

def diarize_audio(audio_path: str):
    if settings.USE_CLOUD_APIS:
        # Stub or simple heuristic for cloud fallback
        logger.info("Cloud fallback: Skipping proper diarization. Assuming 1 speaker.")
        return None
    else:
        # Local PyAnnote
        if pyannote_pipeline is None:
            load_models()
        diarization = pyannote_pipeline(audio_path)
        return diarization
