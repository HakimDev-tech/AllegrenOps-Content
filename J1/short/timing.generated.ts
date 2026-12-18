/* Fallback timing only. Replaced with measured Pocket TTS timings by the audio build. */
export const FPS = 30;
export const SEGMENTS = [
  {key:"hook",startFrame:0,durationFrames:90},
  {key:"records",startFrame:95,durationFrames:100},
  {key:"matrix",startFrame:200,durationFrames:100},
  {key:"operator",startFrame:305,durationFrames:110},
  {key:"preview",startFrame:420,durationFrames:100}
] as const;
export const AUDIO_DURATION_FRAMES = 520;
