# J1 Reel — storyboard

**Master:** 30 fps / 900 frames / 1080×1920. The six scene boundaries are generated from ffprobe-measured TTS segment durations. The time ranges below are approximate editorial guidance; `timing.generated.ts` is authoritative after audio generation.

| Segment key | Scene | Visual | Narration |
|---|---|---|---|
| `hook` | Traceability hook | “ALLERGEN INFORMATION / KEPT TRACEABLE.” | Supplier evidence, recipe changes and allergen decisions must stay connected. |
| `evidence` | Ingredient evidence | Conceptual source document, ingredient assertions and human verification. | AllergenOps records supplier evidence and allergen assertions for each ingredient. |
| `matrix` | Recipe matrix | Versioned recipe blocks resolve into a 14-category England matrix. | Build recipes from specific ingredient revisions... |
| `review` | Change impact | A changed ingredient highlights dependent recipes for human review. | Ingredient changes can surface affected recipes for human review. |
| `local` | Local storage | Browser boundary / IndexedDB diagram; first-install requirement shown. | Records stay in your browser... |
| `preview` | Preview limitation | “TECHNICAL PREVIEW / SYNTHETIC DATA ONLY / ENGLAND SCOPE”. | Technical preview only... |

## Retention and sound
- First headline visible at frame 0.
- Scene transitions follow measured narration segments, with 160 ms pauses.
- Narration only; no music or ambience.
- Keep preview-only warning visible for the full final narration segment and the remaining end-card hold.
- Captions must match the final generated audio exactly.

## Factual boundaries
The graphics are conceptual, not measured product UI. Do not imply supplier authentication, automatic legal interpretation, automatic cross-contact assessment or regulatory approval.
