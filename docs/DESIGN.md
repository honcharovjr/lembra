# Lembra — design system

The reference is `prototype/index.html`. This document names what's in it so it can be rebuilt as components.

## Identity
- **Name:** lembra (lowercase wordmark, Funnel Display 800, letter-spacing −0.05em).
- **Idea:** a radio dial of shelves. Each tab is a station, and every item is a real physical object: a clear CD jewel case with a black tray, a DVD keep case, a book.
- **Feel:** a private listening room after dark. Expensive, calm, playful when touched.

## Type
- **Funnel Display:** titles and all numbers. Weight 700–800, tight tracking (−0.02 to −0.035em), tabular numbers.
- **Funnel Sans:** everything else, 13–15 px.
- Big numbers are part of the look (poster-size scores, up to 190 px on the item page).

## Color: "Adaptive night"
| Token | Dark | Light |
|---|---|---|
| --bg | #09090a | #e9e8e3 |
| --sf (glass) | rgba(22,22,25,.62) | rgba(255,255,255,.72) |
| --sf2 | rgba(34,34,38,.7) | rgba(255,255,255,.9) |
| --ink | #f2f0ea | #121212 |
| --mu | #97958e | #5f5e59 |
| --ln | rgba(255,255,255,.08) | rgba(0,0,0,.1) |
| --hl | rgba(255,255,255,.07) | rgba(255,255,255,.9) |
| --shelf | rgba(8,8,9,.82) (always dark, in both modes) | |
| --acc | **sampled from the artwork in view** | same |

- The background has two large blurred blobs (one in --acc, one violet) drifting slowly, plus a 6% film-grain overlay.
- Tier colors are in SPEC §3. Up and down deltas use #7fe39a / #ff8a8a.

## Surfaces
- **Glass panel:** --sf2, 22 px radius, `inset 0 1px 0 var(--hl)` plus a 1 px --ln ring, backdrop blur 24 px. No overflow clipping, so tooltips and badges are never cut off.
- **Shelf:** a dark lightbox behind every object, even in light mode.
- **Tier card:** padding 14, radius 24, a gradient of the tier color (24% to 7%), a 1 px tier ring. On hover it lifts 4 px and glows in the tier color.

## Components
- **CdCase (SVG):** a clear lid with an inner edge, ridged hinge with knuckles, 4 clip tabs, latch, glare streaks and faint scratches. The black tray has 12 grip teeth. The booklet art sits under the lid. When open, the disc slides out with the art printed on it, a clear outer rim, a silver mirror ring, the hub and a rainbow sheen. Closed and open states animate (0.9 s ease).
- **DvdCase, Book (SVG):** keep case with spine and title; book with page edges and spine shading.
- **Tilt:** objects tilt toward the cursor (±8° / ±6°) with a moving glare.
- **DiscSlider:** a native range input (invisible, on top) over a custom track with 10 ticks, a gradient fill and a mini-CD thumb that rotates with the value. A bubble shows the value while dragging, and the anchor text fades in under it.
- **FruitBadge:** an `<img>` of the spinning WebP. Hovering wiggles it. On a tier change it pops in (scale and rotate). Watermelon and Dragon fruit get a soft colored glow.
- **Seg:** a segmented control with a sliding pill. **Chip:** filled (ink at 8%), and the active one is filled with the accent. **Btn:** pill, centered content; the primary one is the accent with a colored shadow.
- **Tooltip:** one floating element positioned with JS (`data-tip` attribute), never clipped.
- **Tabs:** Chrome-shaped with curved feet. Only a newly opened tab animates in.
- **Header island:** once the page scrolls more than 40 px, the header becomes a centered pill (max 820 px wide), with a divider after the logo and pill-shaped tabs where the × appears on hover.
- **Station wheel:** a 3D arc (translateX 26vw per step, rotateY −28°, scale and opacity falloff). Drag follows the pointer, then snaps. Wheel and trackpad scrolling step through stations.

## Motion
- Ease: `cubic-bezier(.2,.8,.2,1)`. Sections rise in with a 55 ms stagger. Numbers count up over 1.1 s. Bars grow. The history line draws itself. A CD's disc turns 18° on hover.
- Everything is off under `prefers-reduced-motion`.

## Content rules
- Show as little text as possible. Explanations go behind ⓘ or ? tooltips, or appear on interaction.
- Sentence case, short labels, no exclamation marks.

## Avoid (the owner rejected these)
Colored left-border "active" bars, generated-looking classic serif-on-cream, game-UI shields and RPG chrome, Y2K skins, plain Spotify clones, CSS-only drawings of tier icons, and tooltips or buttons cut off by containers.
