/* Fallback timing only. Replaced with measured Pocket TTS timings by the audio build. */
export const FPS = 30;
export const SEGMENTS = [
  {key:"hook",startFrame:0,durationFrames:105},
  {key:"evidence",startFrame:110,durationFrames:105},
  {key:"matrix",startFrame:215,durationFrames:125},
  {key:"review",startFrame:345,durationFrames:85},
  {key:"local",startFrame:435,durationFrames:120},
  {key:"preview",startFrame:560,durationFrames:100}
] as const;
export const AUDIO_DURATION_FRAMES = 660;
