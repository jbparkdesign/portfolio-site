# Biome Lighting source

Seven supplied Lottie animations, 326 × 489, 24 fps, 120 frames each.

The portfolio MP4 preserves the original 526-frame / 30 fps composition (17.533 seconds), with a 2.5-second selection cadence. Cards move for 500 ms beginning at 1.667 seconds; label, background and swatch transitions begin together with the cards, repeating every 2.5 seconds. All selection transitions share cubic-bezier(0, .18, .2, 1). Selected artwork plays at native 24 fps, then holds. The wrap continues the Pacific sunset selection.

Regenerate from the repository root using Node, Chrome, ffmpeg and puppeteer-core:

```sh
npm install --prefix /tmp/biome-render-tools puppeteer-core
NODE_PATH=/tmp/biome-render-tools/node_modules node scripts/render-biome.cjs "$PWD" assets/animation/biome-cards /tmp/Biome-cards-animated_loop.mp4
```

Set CHROME and FFMPEG environment variables if those executables are not at the default paths. Add `--stills` as the final argument to export seven PNG checks instead. The renderer uses the repository Lottie player and font; no network assets are required.

Background palette from Figma node 59880:11869 (Pacific → Twilight): #FF5C00, #FFCD83, #FFFAEC, #9CFFE7, #7EF9A1, #7ADFFF, #882EEE. The selected panel stays solid #1A1A1A. Artwork/title and title/swatch spacing share a 64px gap, measured using the tallest label bounds.

Corner treatment: selection panel 48px; biome artwork 28px at 326px native width, scaling proportionally during selection. Artwork radius read from Figma node 58804:161824; panel radius matches the rounded reference profile.
