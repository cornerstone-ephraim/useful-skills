# Kelvar PageSpeed reference

## Baseline

Report date: 4 August 2026

| Category | Desktop | Mobile |
| --- | ---: | ---: |
| Performance | 94 | 70 |
| Accessibility | 94 | 94 |
| Best Practices | 100 | 100 |
| SEO | 92 | 92 |
| Agentic browsing | 2/2 | 2/2 |

No real-user field data was available.

### Lab metrics

| Metric | Desktop | Mobile |
| --- | ---: | ---: |
| FCP | 0.2s | 0.9s |
| LCP | 1.5s | 8.6s |
| TBT | 10ms | 60ms |
| CLS | 0.011 | 0.012 |
| Speed Index | 1.3s | 6.2s |

## Findings and proven fixes

### LCP

The homepage heading “Surveillance That Moves Everywhere” was the LCP element. Lighthouse reported a 3.22-second element render delay. A 3.2-second fixed splash covered the page, while the heading also began at opacity zero and waited for Motion hydration.

Implemented pattern:

- Mobile splash: 1.4 seconds
- Desktop splash: 2 seconds
- Reduced-motion splash: 250ms
- LCP heading: no initial opacity animation
- Keep the splash session-scoped

Reusable lesson: a visually lightweight loading sequence can still delay LCP when it prevents the final largest element from qualifying as painted.

### Poster delivery

Reported poster transfer was roughly 529 KiB with about 404 KiB estimated savings:

- Robobot PNG: 1920×1080, 176 KiB
- Hydrax PNG: 1920×1080, 150 KiB
- Dome PNG: 1920×1080, 203 KiB

Generated purpose-sized JPEG posters:

- Robobot: 960×540, about 24 KiB
- Hydrax: 960×540, about 24 KiB
- Dome: 1280×720, about 40 KiB
- Combined: about 88 KiB

Reusable lesson: a native video poster cannot use responsive `srcset`, so a deliberately sized file matters more than retaining a full-resolution source.

### Decorative video audio

All muted background WebMs still carried audio streams. Strip unnecessary audio losslessly with video stream copy, then verify with `ffprobe`. Mark decorative videos `aria-hidden` and remove them from the tab order. Do not use this treatment for meaningful video.

### Below-fold map

The global map included a large SVG and a continuously animated globe. Defer the section until it approaches the viewport, reserve minimum layout height, and keep it out of the initial DOM/hydration path.

### Contrast

The original dim token `#484761` failed against the background `#07072a`. The accessible replacement `#7c7c94` has approximately 4.82:1 contrast. Meaningful KELVARX links, node labels, and coordinates should use `text-muted` or the accessible dim token.

### Headings

The shared section label previously defaulted to an `h1`, causing repeated top-level headings and skipped levels before card `h3`s. Give the label an explicit semantic element API, default it to paragraph text, and use `h2` for actual homepage section headings.

### SEO link text

`Read More` linking to `/about` failed descriptive-link text. The replacement was `Discover the Kelvar Story`.

## Kelvar validation gates

Run:

```bash
npx tsc --noEmit
bun test
npm run build
git diff --check
```

The repository's legacy `npm run lint` command is not a valid gate until its Next.js/ESLint configuration is migrated.

## Guardrails

- Preserve the Kelvar navy, monumental typography, square grid, and restrained motion language.
- Keep the splash; optimise its relationship with paint timing.
- Use semantic Tailwind colour utilities.
- Preserve session and reduced-motion behavior.
- Do not eagerly restore the globe/map to the initial page path.
- Measure deployed PageSpeed again before claiming a new score.
