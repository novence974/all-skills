# Visual Prompt Templates & Reference Tables (detail)

Detail for `VISUAL_INTELLIGENCE.md` Parts 8-11. Written for the default image model role; resolve models and payloads in `MODEL_REGISTRY.md`.

## Part 11: Prompt Templates

### Template 1: Anti-Generic Product Shot

```
A [product with specific material/color/detail] positioned [composition],
[lighting with specific direction and quality],
in [specific environment, not generic studio],
[color palette with specific named colors or hex codes],
[mood in specific emotional terms],
shot on [camera reference for texture/depth],
natural color grading, not over-saturated,
professional commercial photography
```

### Template 2: Editorial Portrait

```
[Subject with specific details: age, expression, posture],
[lighting technique: Rembrandt, butterfly, split, etc.],
[composition: tight crop, medium, environmental],
[color palette: specific names],
[artistic reference: photographer or painter style],
[texture: film grain, natural skin texture],
[mood: specific emotional quality],
natural skin texture, visible pores, asymmetrical composition
```

### Template 3: Brand-Aligned Lifestyle

```
[Specific scene with narrative details],
featuring [product naturally integrated into the moment],
[time of day and lighting condition],
[brand color palette with hex codes],
[composition style],
[atmosphere and mood],
candid, authentic feel, not posed or staged,
editorial quality, [reference photographer or publication style]
```

### Template 4: Surrealist Campaign

```
[Impossible scenario described with precise visual detail],
photorealistic rendering of [specific impossibility],
[lighting maintains physical consistency despite the impossibility],
[brand colors and product integrated naturally],
[scale or physics violation clearly specified],
dream-like clarity, sharp focus throughout,
[artistic reference: Magritte, contemporary surrealist, etc.],
commercial campaign quality
```

### Template 5: Social Graphic with Text

```
[Background scene or abstract composition],
bold [typography style] text reading "[EXACT TEXT]" in [color],
[text placement: centered, upper third, lower third],
[brand color palette],
[composition leaving appropriate space for text],
clean, legible, designed for [platform] at mobile viewing size,
graphic design quality, not photographic
```

### Template 6: Product E-Commerce Flat

```
[Product with specific material and color details],
on [clean surface: pure white, light grey gradient, marble, etc.],
[overhead/slightly elevated angle],
soft diffused studio lighting, no harsh shadows,
clean minimal composition, product fills 85% or more of the frame,
[specific detail callouts visible],
commercial product photography, e-commerce standard,
natural color accuracy, not enhanced
```

### Subject Specificity Guide

```
WEAK ──────────────────────────────────── STRONG

"a coffee cup"                            "handmade ceramic coffee cup with
                                           matte sage green glaze, slight
                                           irregularity in the rim, latte
                                           art rosetta visible, wisps of
                                           steam catching the light"

"a laptop"                                "silver MacBook Pro on aged oak
                                           desk, screen showing a code editor
                                           with dark theme, desk lamp casting
                                           warm pool of light from the left"

"a person working"                        "woman in her mid-30s, hair loosely
                                           tied back, reading glasses pushed
                                           up on forehead, mid-thought with
                                           pen to lips, afternoon window
                                           light catching dust particles"
```

### Lighting as Mood Control

The default image model responds particularly well to specific lighting descriptions.

| Lighting Description | Mood It Creates | When to Use |
|---------------------|-----------------|-------------|
| "soft natural daylight from a window" | Calm, authentic, approachable | Lifestyle, editorial |
| "golden hour light, long shadows" | Warm, nostalgic, aspirational | Brand storytelling, lifestyle |
| "single dramatic spotlight from upper left" | Premium, focused, confident | Product hero shots |
| "overcast diffused light, no harsh shadows" | Even, clean, professional | E-commerce, product catalog |
| "backlit with rim lighting, deep shadows" | Dramatic, mysterious, high-end | Fashion, luxury, tech |
| "neon accent lighting, cyan and magenta" | Energetic, modern, nightlife | Entertainment, youth brands |
| "chiaroscuro, dramatic light-dark contrast" | Artistic, powerful, serious | Editorial, thought leadership |
| "flat even studio lighting" | Clean, commercial, no drama | Product documentation, UI mockups |

### Typography Style Keywords

```
Serif:        "elegant serif", "classic roman", "editorial serif", "high-contrast serif"
Sans-serif:   "clean sans-serif", "geometric sans", "humanist sans", "condensed gothic"
Display:      "bold display type", "compressed headline", "ultra-black", "fat face"
Script:       "flowing script", "casual handwriting", "formal calligraphy", "brush script"
Decorative:   "vintage lettering", "art deco type", "psychedelic lettering", "stencil"
Technical:    "monospace", "terminal font", "code editor typeface", "engineering stencil"
```

### Style Lock Document

After a style exploration (optional, see SKILL.md), create a style lock document:

```markdown
## Style Lock: [Project Name]

### Color Anchors
- Primary surface: [color + hex]
- Accent: [color + hex]
- Background: [color + hex]
- Mood modifier: [color + hex]

### Lighting Lock
- Direction: [e.g., "upper left, 45 degrees"]
- Quality: [e.g., "soft diffused, no harsh shadows"]
- Temperature: [e.g., "warm, 4000K equivalent"]

### Composition Rules
- Framing: [e.g., "rule of thirds, subject on left intersection"]
- Negative space: [e.g., "30% minimum, right side for text overlay"]
- Depth: [e.g., "shallow depth of field, f/2.8 equivalent"]

### Texture/Processing
- Base: [e.g., "slight film grain, natural skin texture"]
- Color grade: [e.g., "warm shadows, cool highlights, low contrast"]
- Avoid: [e.g., "HDR look, over-saturation, plastic smoothing"]

### Prompt Template
[The exact prompt structure with {{variables}} for subject matter]
```

### Text-Rendering and Quality-Modifier Examples

```
'elegant serif text reading "Artisan" in gold foil on dark leather'
'hand-painted vintage sign reading "CAFE" in cream on weathered wood'
'frosted glass text reading "HELLO" backlit with soft blue light'
"commercial product photography, Phase One"
```
