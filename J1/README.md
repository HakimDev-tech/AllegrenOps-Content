# J1 — AllergenOps launch-preparation content pack

This pack contains two distinct vertical videos:
- `reel/`: traceability, supplier evidence, recipe revisions and local-first storage.
- `short/`: ingredient-change impact and operator review.

Both are technical-preview awareness assets, not paid-launch announcements. The public application is evaluation-only and must be used with synthetic data only.

## Production order
1. Review each `voiceover.json` and `voice.md`.
2. Run `pnpm audio:j1:reel` and `pnpm audio:j1:short`.
3. Inspect generated segment WAVs and master narration.
4. Run `pnpm typecheck`.
5. Render both videos.
6. Run `pnpm qa:j1`.
7. Listen to every final MP4 and inspect at phone size.
8. Publish only after product/legal release status and the CTA destination are confirmed.

The generated `timing.generated.ts` files are measured from actual TTS segments and drive the Remotion scene boundaries. The checked-in timings are fallback values only.
