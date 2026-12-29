---
name: inkdrop-lines
description: Design and review original Lucide-style monochrome SVG outline icons and matching sets. Use for rounded strokes, thin line art, transparent UI icons and compact pictograms.
---

# Inkdrop Lines

Draw one recognizable silhouette per icon. Follow the user's requested subject and weight. Default to the following standalone SVG structure.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"
     fill="none" stroke="currentColor" stroke-width="2"
     stroke-linecap="round" stroke-linejoin="round"
     role="img" aria-label="mountain">
  <path d="M3 19 10 5q1-2 2 0l9 14Z"/>
  <path d="m8 9 3 2 3-2"/>
</svg>
```

1. Choose a primary shape. Aim for centerlines inside 2…22 so the rounded stroke leaves a margin. Center mirrored features around x=12. Adjust visually for asymmetric shapes.
2. Start with a circle, rounded rectangle or path. Use Q for short bends and C for smooth changing curvature. Use arcs for constant radii. Close continuous contours with Z. For open contours leave room for caps, which extend by half a stroke width.
3. Add at most three identifying details. Use a short horizontal line of length 0.01 for a round dot. Separate parallel centerlines by about four units at weight 2. Remove details that merge at 16 px.
4. For faces inspect `assets/cat-blep.svg`. For accessories inspect `assets/ghost-headset.svg`. For stepped contours inspect `assets/pixel-sprout.svg`. Draw new geometry for new requests. Keep the background transparent. Avoid fills, gradients, shadows and hardcoded colors.
5. For decorative inline icons replace role and label with aria-hidden="true". Give icon-only buttons their own accessible name. Use alt when embedding via img.
6. Run `python3 scripts/check.py path/to/icon.svg` from this skill directory. Inspect the render at 16, 24 and 48 px on light and dark backgrounds. Check corners, gaps, silhouette and visual weight alongside neighboring icons. Fix and rerender. Report any unperformed checks.
7. Deliver the SVG source or individual files as requested. Preserve applicable license notices when adapting third-party material.
