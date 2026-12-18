# Voice direction — J1 Reel

- Engine: Pocket TTS, voice `alba`, quantized inference.
- Language: clear, neutral English; measured professional delivery.
- Pace: conversational, approximately 145–155 words per minute; never accelerate in post.
- Delivery: factual, calm, operational. No exaggerated urgency or promotional shouting.
- Pauses: generated as measured 160 ms gaps between independently synthesized segments.
- Source of truth: `voiceover.json`. The build script regenerates `voiceover.txt`, segment WAVs, master WAV and `timing.generated.ts`.
- Audio: narration only. No music, no ambience.
- Acceptance: listen to the complete master and final MP4; confirm names, consonant endings and sentence stress.
