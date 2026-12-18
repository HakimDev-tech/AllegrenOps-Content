# J1 Reel — The recipe changed. Did the record?

**Format:** 1080×1920, 9:16, 30 fps, 30 seconds maximum composition.  
**Audience:** owners and managers of small food businesses, kitchens, bakeries and catering operations.  
**Core message:** allergen information is an operational record that must be maintained when ingredients and recipes change.

## Production approach
Motion-graphic explainer with a clear ingredient → allergen record → recipe → matrix flow. No fabricated application interface, no fake customer footage and no invented outcomes. The graphics are conceptual, not a screenshot or representation of a measured product workflow.

## Build
```bash
pnpm audio:j1:reel
pnpm typecheck
pnpm render:j1:reel
```

Pocket TTS `alba`; voiceover only; no music or ambience. The generated narration must fit the 30-second composition. If it does not, edit the script and regenerate rather than speeding up the voice unnaturally.

## Claims
The product is described as an offline-first record-keeping workspace. It is not a certification or compliance guarantee. Regulatory scope is England only.
