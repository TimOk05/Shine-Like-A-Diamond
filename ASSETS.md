# Asset sources

## Company facts

Source: the user-provided screenshot of https://www.instagram.com/shinelikeadiamond0025/?hl=ru, supplied on 4 December 2026. The screenshot confirms the business name, cleaning services, Lincolnshire and Nottinghamshire, and a team of four highly trained women. Direct Instagram access through web research was unavailable. No details from other similarly named businesses were used.

The original screenshot contains private chat and browser UI and is not included in this repository or deployment. No client images, names, credentials or conversations from neighbouring projects were copied.

## Concept photography

Generated with the built-in image_gen tool on 4 December 2026, then converted to WebP using Sharp. No stock or client photographs were used. Both pictures carry a visible AI illustration label and are not represented as the team's results.

Files:

- `public/assets/kitchen-after.webp` — generated clean kitchen; also used as hero image.
- `public/assets/kitchen-before.webp` — generated edit of the same kitchen with dirt and marks for the demonstration range control.

Original images remain in the agent's generated-image directory. Project-owned WebP copies are committed; the site does not depend on that directory.

### Generation prompt

Create one premium photorealistic interior editorial photograph for a British home cleaning website. Landscape 3:2 composition. A beautifully clean but believable English home kitchen, warm white shaker cabinetry, pale stone worktop, curved brushed brass tap on right side, deep double farmhouse ceramic sink, a tall clear glass vase of small white cosmos flowers and olive branches in the left foreground, folded oatmeal linen towel, soft daylight from a tall window on the right, subtle leafy garden outside. Very light muted sage kitchen cabinet accents. Camera at countertop height, slightly wide angle architectural photography, natural textures, peaceful afternoon, refined warm aesthetic, strong real photographic realism, clear sense of sparkling clean surfaces. Keep the centre uncluttered; no people, no cleaning products, no text, no logos, no before-after layout, no graphic overlays. Image fills entire frame edge to edge.

### Edit prompt

Edit this kitchen photograph to create the BEFORE image for an explicitly labelled illustrative cleaning demonstration. Preserve EXACT camera framing, dimensions, layout, daylight, cabinets, props, tap, sink, flowers and every object. Change ONLY cleanliness: add noticeable but realistic dry muddy splashes and crumbs on the foreground stone countertop, smeared coffee rings on worktop, some grey watermarks on sink and tap, visible dull dirt and faint splashes on lower white cupboard fronts. This is a household kitchen that needs a clean, not a ruined house. No objects moved, no new dishes, no text, no humans, no logos, no split screen. Image must align with the original for a before-after slider.

## Typography and identity

- Manrope: https://fonts.google.com/specimen/Manrope — local Latin variable WOFF2, SIL OFL.
- Newsreader: https://fonts.google.com/specimen/Newsreader — local Latin normal and italic WOFF2, SIL OFL.
- Font files downloaded from the Google Fonts CSS API / fonts.gstatic.com. Licences from https://github.com/google/fonts/tree/main/ofl/manrope and https://github.com/google/fonts/tree/main/ofl/newsreader.
- Diamond identity and decorative SVGs are original code-drawn concept artwork. They are not represented as the company's official logo.
- On 5 December 2026, the concept was restyled around the supplied logo's charcoal, silver and turquoise palette. `public/assets/faceted-diamond.svg` is original polygon artwork inspired by its faceted diamond motif; the favicon uses the same approach. No private screenshot pixels were published.
- The large animated decorations use `public/assets/diamond-outline.svg`, an original unfilled line drawing. CSS supplies gentle movement, shifting silver/turquoise strokes and a travelling highlight. The small header identity retains the faceted version.
- Small interface symbols are simple inline SVG line drawings; no icon library runtime is loaded.

No external requests are made on page load. Instagram is a regular outbound link, not an embedded feed.
