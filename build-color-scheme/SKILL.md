---
name: build-color-system
description: Build or revise a frontend project's color system from supplied brand colors. Use when creating Tailwind-compatible OKLCH color scales, semantic color tokens, theme palettes, or replacing scattered raw colors with reusable design tokens. Do not invoke for tiny one-off color edits that do not affect the project's color system.
---

# Build Color System

Create a deliberate, reusable color system from the project's supplied brand colors. Preserve brand identity while producing practical Tailwind-style scales and semantic tokens.

## Workflow

1. Inspect the project before changing colors.
   - Identify the Tailwind CSS version and how theme tokens are defined.
   - Find existing CSS variables, theme files, design tokens, and repeated raw color values.
   - Preserve an established naming convention when one already exists.

2. Collect the source colors.
   - Treat user-provided brand colors as authoritative.
   - Do not silently replace a supplied brand color with a visually similar value.
   - Convert HEX/RGB/HSL inputs to OKLCH for scale construction.

3. Build an 11-stop Tailwind-style scale for each primary brand color:
   - `50`, `100`, `200`, `300`, `400`, `500`, `600`, `700`, `800`, `900`, `950`.
   - Anchor the supplied source color to the most appropriate stop based on perceptual lightness, unless the user specifies the anchor explicitly.
   - Preserve the source hue closely.
   - Reduce chroma toward very light and very dark extremes.
   - Keep every generated color inside the sRGB gamut used by ordinary web output.
   - Ensure lightness progresses monotonically from `50` to `950`.

4. Use the bundled generator when deterministic scale generation is useful:
```bash
   node ~/.agents/skills/build-color-system/scripts/generate-oklch-scale.js \
     --name brand \
     --color '#6d28d9'
```

To force a source color to a particular shade:
```bash
node ~/.agents/skills/build-color-system/scripts/generate-oklch-scale.js \
  --name brand \
  --color '#6d28d9' \
  --anchor 600
```

Read `references/color-scale-guidelines.md` before hand-tuning the generated result.

5. Add supporting neutrals only when the product needs them.
    - Prefer neutrals whose undertone is compatible with the brand rather than arbitrary pure grays.
    - Keep neutral names descriptive when they represent product-specific roles.
6. Create semantic aliases after primitives exist.
    - Typical roles include `brand`, `brand-deep`, `accent`, `background`, `foreground`, `surface`, `muted`, `border`, `canvas-light`, `canvas-dark`, `surface-light`, and `surface-dark`.
    - Semantic tokens must reference or duplicate intentional palette values; do not invent unrelated colors simply to fill every possible role.
7. Integrate tokens using the project's installed Tailwind version.
    - Use the current canonical theme/token mechanism supported by that version.
    - Do not downgrade modern Tailwind syntax to older conventions.
    - Components should consume named tokens or canonical utilities instead of scattering raw HEX, RGB, HSL, or OKLCH values.
8. Refactor obvious repeated raw colors when doing so is within task scope.
    - Replace repeated brand/surface values with the new tokens.
    - Do not create a giant unrelated refactor merely because a color system was introduced.
9. Validate the result.
    - Check representative text/background combinations for usable contrast.
    - Verify hover, active, focus, border, and disabled states.
    - Check both light and dark surfaces when the project supports them.
    - Confirm the supplied source color still appears exactly at its chosen anchor when the input format permits exact preservation.

## Output Expectations

When reporting the work:

- State which supplied color maps to which shade anchor.
- Show the primitive 50-950 tokens.
- Show the semantic aliases added or changed.
- Mention any raw colors intentionally left untouched and why.
- Do not call an 11-stop `50` through `950` palette a "10-shade" scale.

## Guardrails

- Do not generate random palette values independently for each shade.
- Do not use simple RGB percentage lightening/darkening as the primary scale method.
- Do not force every project to use the same neutral palette.
- Do not rename established project tokens without a concrete reason.
- Do not sacrifice recognizable brand identity merely to make the scale mathematically uniform.
- Do not treat generated values as automatically accessible; contrast must still be checked in context.