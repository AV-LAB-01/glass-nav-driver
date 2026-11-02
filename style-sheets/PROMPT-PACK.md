# Nav Driver — prompt pack (v1, 2026-11-02)

Compact pack: plates P01, P02, P04 and P09 plus six P0 asset prompts. Nothing has been generated yet.

## Look lock
Glanceable cyan-accent HUD over real life, calm and sparse, one idea per card. Minimal monochrome HUD: white text and luminous cyan line glyphs on a dark translucent panel, 2 px strokes and large shapes that read at arm's length on a 600×600 additive glasses display, floating over the wearer's real first-person view. Camera: first-person through smart glasses, HUD anchored in the lower-right field of view. Lighting: natural light of the real scene, HUD self-lit with a faint glow. It is not full-colour, cartoon, cluttered or covering the centre of view.

## Palette
| token | hex | use |
|---|---|---|
| panel | #0F172A | HUD backing, dark translucent |
| text | #FFFFFF | HUD text |
| cyan | #06B6D4 | primary glyphs, progress |
| dim | #64748B | secondary lines, inactive |
| warn | #F87171 | alerts only |
| brand | #00D4AA | AeternusVita parent accent, store art only |
| store | #F5F5F0 | store backgrounds |

## Plates (1536×1024 landscape unless stated)
### P01 Look & palette
Art-direction plate for Nav Driver, turn-by-turn directions on a glanceable HUD for walking and driving. Glanceable cyan-accent HUD over real life, calm and sparse, one idea per card. Show a city street view with a cyan left arrow and a distance line in the lower right. Along the bottom edge, a strip of flat colour swatches: panel #0F172A, text #FFFFFF, cyan #06B6D4, dim #64748B, warn #F87171, brand #00D4AA, store #F5F5F0. Camera: first-person through smart glasses, HUD anchored in the lower-right field of view. Lighting: natural light of the real scene, HUD self-lit with a faint glow. Landscape 1536×1024, to lock the look before any asset run.

### P02 Hero (primary glyph)
Primary glyph sheet for Nav Driver: a turn arrow glyph inside a rounded square with a distance line under it. Arrow states: straight, left, right, roundabout exit, arrive flag, rerouting. Glanceable cyan-accent HUD over real life, calm and sparse, one idea per card. Evenly spaced on a plain flat panel #0F172A background, key colours text #FFFFFF, cyan #06B6D4, dim #64748B. Lighting: natural light of the real scene, HUD self-lit with a faint glow. Landscape 1536×1024. For modelling and sprite reference of the lead.

### P04 World
World sheet for Nav Driver: 4 equal panels in a grid, each a real situation seen through the glasses with the HUD overlaid. Panels: (1) city street walking; (2) suburban road from a driver seat; (3) roundabout approach; (4) arrival at a car park. Glanceable cyan-accent HUD over real life, calm and sparse, one idea per card. Same camera height and lighting in every panel, palette panel #0F172A, text #FFFFFF, cyan #06B6D4, dim #64748B, warn #F87171. Landscape 1536×1024. For blockout reference and background art.

### P09 Store
Store plate for Nav Driver. Left: a 1024×1024 app icon showing a cyan turn arrow on a dark square. Centre: a landscape lifestyle hero showing a walker at a city crossing with a turn arrow at the edge of view, with the title 'Nav Driver' as its only text. Right: three glasses POV HUD frames: (1) the turn arrow, captioned 'Next Turn'; (2) a minimal straight-on card, captioned 'Stay Focused'; (3) the arrive flag, captioned 'You Arrived'. Glanceable cyan-accent HUD over real life, calm and sparse, one idea per card. Palette panel #0F172A, text #FFFFFF, cyan #06B6D4, dim #64748B, warn #F87171. Landscape 1536×1024. Title and captions are the only words.

## Asset prompts (single subject, plain black background unless stated)
| id | group | size | prompt |
|---|---|---|---|
| ui-turn-arrows | ui | 1344×768 | Set of six turn arrows. Glanceable cyan-accent HUD over real life, calm and sparse, one idea per card; minimal monochrome HUD: white text and luminous cyan line glyphs on a dark translucent panel, 2 px strokes and large shapes that read at arm's length on a 600×600 additive glasses display, floating over the wearer's real first-person view. Full-bleed composition, palette panel #0F172A, text #FFFFFF, cyan #06B6D4, dim #64748B. Lighting: natural light of the real scene, HUD self-lit with a faint glow. 1344×768. For the Nav Driver P0 build, ui set. |
| ui-distance | ui | 1024×1024 | Distance line glyph with a small bar. Glanceable cyan-accent HUD over real life, calm and sparse, one idea per card; minimal monochrome HUD: white text and luminous cyan line glyphs on a dark translucent panel, 2 px strokes and large shapes that read at arm's length on a 600×600 additive glasses display, floating over the wearer's real first-person view. Single subject centred on a plain black background, palette panel #0F172A, text #FFFFFF, cyan #06B6D4, dim #64748B. Lighting: natural light of the real scene, HUD self-lit with a faint glow. 1024×1024. For the Nav Driver P0 build, ui set. |
| ui-arrive | ui | 1024×1024 | Arrive flag glyph. Glanceable cyan-accent HUD over real life, calm and sparse, one idea per card; minimal monochrome HUD: white text and luminous cyan line glyphs on a dark translucent panel, 2 px strokes and large shapes that read at arm's length on a 600×600 additive glasses display, floating over the wearer's real first-person view. Single subject centred on a plain black background, palette panel #0F172A, text #FFFFFF, cyan #06B6D4, dim #64748B. Lighting: natural light of the real scene, HUD self-lit with a faint glow. 1024×1024. For the Nav Driver P0 build, ui set. |
| ui-reroute | ui | 1024×1024 | Rerouting glyph. Glanceable cyan-accent HUD over real life, calm and sparse, one idea per card; minimal monochrome HUD: white text and luminous cyan line glyphs on a dark translucent panel, 2 px strokes and large shapes that read at arm's length on a 600×600 additive glasses display, floating over the wearer's real first-person view. Single subject centred on a plain black background, palette panel #0F172A, text #FFFFFF, cyan #06B6D4, dim #64748B. Lighting: natural light of the real scene, HUD self-lit with a faint glow. 1024×1024. For the Nav Driver P0 build, ui set. |
| store-lifestyle | store | 768×1344 | Person walking a city street wearing glasses, arrow at the edge of view. Glanceable cyan-accent HUD over real life, calm and sparse, one idea per card; minimal monochrome HUD: white text and luminous cyan line glyphs on a dark translucent panel, 2 px strokes and large shapes that read at arm's length on a 600×600 additive glasses display, floating over the wearer's real first-person view. Full-bleed composition, palette panel #0F172A, text #FFFFFF, cyan #06B6D4, dim #64748B. Lighting: natural light of the real scene, HUD self-lit with a faint glow. 768×1344. For the Nav Driver P0 build, store set. |
| environment-roundabout | environment | 1344×768 | Driver view approaching a roundabout with a small exit arrow. Glanceable cyan-accent HUD over real life, calm and sparse, one idea per card; minimal monochrome HUD: white text and luminous cyan line glyphs on a dark translucent panel, 2 px strokes and large shapes that read at arm's length on a 600×600 additive glasses display, floating over the wearer's real first-person view. Full-bleed composition, palette panel #0F172A, text #FFFFFF, cyan #06B6D4, dim #64748B. Lighting: natural light of the real scene, HUD self-lit with a faint glow. 1344×768. For the Nav Driver P0 build, environment set. |

## Gaps & IP notes
Driving use carries safety and legal weight; the HUD must stay at the edge of view and imagery should favour walking. Map data shown must be invented streets.
