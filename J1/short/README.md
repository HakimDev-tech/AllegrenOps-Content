# J1 Short — A supplier change. Which recipes need review?

**Format:** 1080×1920, 9:16, 30 fps, 25-second composition.  
**Platforms:** YouTube Shorts and Instagram Reels.  
**Creative distinction:** This is a separate short-form argument, not a shortened crop of the J1 Reel.

## Build
```bash
pnpm audio:j1:short
pnpm typecheck
pnpm render:j1:short
pnpm qa:j1
```

## Audio / timing
Pocket TTS `alba`; each narration segment is synthesized independently. The build measures actual segment durations with ffprobe, inserts 150 ms pauses, and regenerates `timing.generated.ts`. Remotion scene boundaries are driven by those measured offsets. Narration only; no music or ambience.

## Accuracy / publication
The video does not imply automatic supplier verification, automatic cross-contact assessment, or legal approval. Operators remain responsible for checking evidence and recipes. This is an evaluation-only technical preview: synthetic data only, not for live business records, and not cleared for paid distribution.
