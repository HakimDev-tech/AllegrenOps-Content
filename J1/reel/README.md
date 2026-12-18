# J1 Reel — Keep allergen information traceable

**Format:** 1080×1920, 9:16, 30 fps, 30-second composition.  
**Audience:** independent food businesses in England.  
**Approved positioning:** “Allergen information, kept traceable.” A local-first workspace for recording supplier evidence, maintaining recipe allergen matrices and reviewing changes before they reach the kitchen.

## Production approach
This is a motion-graphic explainer, not a fabricated application demo. The graphics are conceptual. The current public build is a **technical preview**; do not enter live food-business data. If adding interface footage later, use synthetic demo data only and capture it from the exact build being represented.

## Build
```bash
pnpm audio:j1:reel
pnpm typecheck
pnpm render:j1:reel
```

Pocket TTS `alba`; voiceover only; no music or ambience. Narration must fit the 29-second audio gate. Edit the script rather than time-stretching the voice.

## Accuracy boundaries
- V1 reference profile: England, 14 regulated allergen categories.
- Ingredient evidence and allergen assertions are entered by the operator; AllergenOps does not fetch or authenticate supplier documents.
- Recipe approval is an internal human-review state, not legal or safety approval.
- Cross-contact is a separate operator-maintained register; there is no automatic cross-contact assessment.
- The app shell can load offline after the first successful online installation; workspace records are stored in browser IndexedDB.
- Technical preview only. Synthetic data only. Not cleared for paid distribution.
