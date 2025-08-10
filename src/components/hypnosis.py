import pyttsx3
import os

def create_hypnosis_audio_basic(script_text, filename="hypnosis_audio.wav"):
    """
    Creates hypnosis audio using built-in TTS
    """
    engine = pyttsx3.init()
    
    # Configure for hypnosis (slower, calmer)
    engine.setProperty('rate', 140)  # Slower speech rate
    engine.setProperty('volume', 0.9)  # High volume
    
    # Try to set a calmer voice (if available)
    voices = engine.getProperty('voices')
    if voices:
        # Usually index 0 is male, 1 is female - adjust as needed
        engine.setProperty('voice', voices[0].id)
    
    # Save to file
    engine.save_to_file(script_text, filename)
    engine.runAndWait()
    
    print(f"Audio saved as {filename}")

# Example usage:
script = """Find a comfortable position where you won't be disturbed..."""
create_hypnosis_audio_basic(script, "daily_focus_hypnosis.wav")
