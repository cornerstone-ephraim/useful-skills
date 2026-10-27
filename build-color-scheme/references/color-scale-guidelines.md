# Color Scale Guidelines

Use these guidelines when reviewing or hand-tuning palettes produced by `generate-oklch-scale.js`.

## 1. Scale Shape

Use the Tailwind-style 11-stop sequence:

`50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950`

The scale should move from near-white at `50` to a very dark color at `950`. Lightness must decrease monotonically. Chroma normally rises from the pale shades toward the middle of the scale, then falls again toward the darkest shades.

A useful general lightness profile is approximately:

|Shade|Typical OKLCH L|
|---|--:|
|50|0.985|
|100|0.965|
|200|0.925|
|300|0.865|
|400|0.780|
|500|0.680|
|600|0.585|
|700|0.495|
|800|0.410|
|900|0.335|
|950|0.235|

These are guides, not laws. A supplied brand color is authoritative and may shift the curve around its anchor.

## 2. Choosing the Anchor

If the user names a shade explicitly, use it.

Otherwise, choose the stop whose target lightness is closest to the supplied color's OKLCH lightness. Prefer an anchor in the middle range when two stops are similarly close.

The exact supplied color should remain the anchor. Generate the other shades around it rather than modifying the source color to fit a preconceived curve.

## 3. Lightness

Lightness is the main ordering dimension.

- `50` and `100` should usually work as tinted surfaces rather than looking white with an imperceptible cast.
- `200` and `300` should make useful soft borders, selected surfaces, badges, or decorative fills when the hue allows it.
- `400` through `700` usually carry the strongest recognizable brand identity.
- `800`, `900`, and `950` should become progressively deeper without collapsing into indistinguishable near-black values.

Avoid accidental reversals where a numerically darker shade has greater OKLCH lightness than the preceding shade.

## 4. Chroma

Do not keep identical chroma across the full scale.

Near-white and near-black colors cannot usually sustain the same chroma as mid-tones while remaining in sRGB. Reduce chroma toward both ends of the scale.

A practical shape is:

- low chroma at `50`
- gradual increase through `200` and `300`
- strongest saturation around `400` to `600`
- gradual reduction from `700` through `950`

Highly saturated yellows, cyans, greens, and purples often hit gamut limits earlier than muted colors. Gamut-map them by reducing chroma before distorting hue.

## 5. Hue

Preserve the supplied brand hue by default.

Small hue adjustments are acceptable when they visibly improve the light or dark extremes, but they should be intentional. Do not let generated shades wander into a different named color family merely to increase saturation.

For a deterministic first pass, a constant hue plus gamut-safe chroma reduction is preferable to arbitrary hue shifts.

## 6. Gamut

Web colors should be safe for the project's intended output gamut.

The bundled script targets sRGB. When an OKLCH candidate falls outside sRGB, it reduces chroma while preserving lightness and hue until the color is displayable.

If a project explicitly targets Display-P3 or another wide gamut, adapt this rule deliberately rather than assuming sRGB is always required.

## 7. Neutrals

Do not automatically use perfectly chroma-free gray for every brand.

A small brand-compatible undertone can make neutrals feel more coherent. Keep it subtle enough that text and surfaces still read as neutral.

Possible roles include:

- `ink`
- `charcoal`
- `graphite`
- `muted`
- `stone`
- `mist`
- `ivory`
- `paper`

These names are examples, not mandatory token names.

## 8. Semantic Tokens

Primitive colors describe what a color _is_. Semantic colors describe what a color _does_.

Example primitives:

```css
--color-brand-purple-500: oklch(...);
--color-brand-purple-700: oklch(...);
--color-brand-gold-500: oklch(...);
```

Example semantics:

```css
--color-brand: var(--color-brand-purple-700);
--color-brand-deep: var(--color-brand-purple-900);
--color-accent: var(--color-brand-gold-500);
--color-canvas-light: var(--color-neutral-50);
--color-surface-dark: var(--color-neutral-900);
```

Prefer aliases to duplicating literal color values when the project's CSS/token setup makes aliases practical.

Choose semantic roles because the interface needs them, not because a template lists them.

## 9. Tailwind Integration

Inspect the installed Tailwind version before editing theme configuration.

Use canonical syntax supported by that version. Do not rewrite valid modern utilities into arbitrary-value syntax merely because older Tailwind releases used different conventions.

When using Tailwind versions that support CSS-first theme variables, integrate the palette using the project's established CSS theme approach. When the repository uses a config-based theme, extend that configuration consistently instead of introducing a second competing system.

## 10. Accessibility and State Colors

A palette is not automatically a UI state system.

Before assigning a shade to text, buttons, links, focus rings, or backgrounds:

- check contrast in its actual context
- verify hover and active states remain distinguishable
- verify disabled states do not communicate only through opacity when that would reduce clarity
- avoid assuming `500` is always the correct primary button shade
- test light text on dark brand shades and dark text on light brand shades separately

Success, warning, destructive, and informational colors may use their own scales when the product needs them. Do not distort the brand palette to impersonate every semantic state.

## 11. Review Checklist

Before finishing:

- [ ] Every primary brand color has an 11-stop 50-950 scale.
- [ ] The supplied source color is preserved at a deliberate anchor.
- [ ] Lightness decreases monotonically.
- [ ] Extreme shades have reduced chroma where necessary.
- [ ] Generated colors are in the target gamut.
- [ ] Semantic roles reference intentional primitive values.
- [ ] Components reuse tokens instead of scattering repeated raw colors.
- [ ] Tailwind integration matches the installed version.
- [ ] Important foreground/background combinations were checked for contrast.
- [ ] Dark-mode values were reviewed separately when dark mode exists.