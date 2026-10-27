---
name: improve-pagespeed
description: Inspect PageSpeed Insights or Lighthouse reports, explain desktop/mobile scores, trace failed audits to a web codebase, implement proportionate performance, accessibility, SEO, and best-practice fixes, and validate the production result. Use for PageSpeed URLs, Lighthouse JSON/HTML reports, Core Web Vitals regressions, slow LCP/FCP/Speed Index, excessive JavaScript or main-thread work, image-delivery warnings, layout shifts, contrast or heading failures, video-caption warnings, non-descriptive links, and follow-up optimisation work after deployment.
---

# Improve PageSpeed

Turn Lighthouse findings into evidence-backed code changes without degrading product design or inventing optimisations unsupported by the report.

## Workflow

### 1. Establish scope and preserve state

- Treat a supplied report URL or artifact as the primary evidence.
- Record report date, strategy, Lighthouse version, scores, lab metrics, and field-data availability.
- Inspect repository instructions and current git state before editing.
- Do not discard unrelated or pre-existing worktree changes.
- Distinguish a report against production from the current local branch; deployed HTML may be older.

### 2. Read the report

Prefer structured PageSpeed/Lighthouse data when available. If the PageSpeed API is quota-limited or unavailable, fetch the report page HTML and inspect embedded Lighthouse JSON before falling back to visual-only reading. If a PageSpeed page is client-rendered, use an interactive browser and expand relevant audits to capture exact elements, URLs, byte savings, and timing subparts.

Collect at minimum:

- Performance, Accessibility, Best Practices, and SEO scores
- Report URL, final tested URL, fetch time, strategy/form factor, and whether a provided link actually contains the requested strategy
- FCP, LCP, TBT, CLS, and Speed Index
- LCP element and LCP subpart timing
- LCP resource discovery status: discoverable in HTML, lazy-loaded or eager, preload/priority hint status, request start delay
- Image-delivery resources and estimated savings
- Render-blocking, unused JavaScript, execution time, and main-thread diagnostics
- Forced reflow, long-task, DOM-size, and dependency-tree findings
- Console errors that can be traced to source components
- Exact failing accessibility elements
- Exact failing SEO links or metadata

Do not infer a failing selector when the report can identify it.
Do not assume a desktop/mobile PageSpeed URL contains the intended strategy; verify the embedded Lighthouse payload.

### 3. Rank findings by impact

Use this order unless the evidence demands otherwise:

1. LCP render delay or slow LCP resource
2. Large avoidable asset transfer
3. Blocking requests and main-thread work
4. CLS and forced layout
5. Accessibility failures
6. SEO failures
7. Unscored diagnostics

Separate score-driving fixes from informational diagnostics. State when a recommendation is unlikely to move the score directly.

### 4. Map audits to code

Search exact text, resource paths, selectors, and component classes from the report. Inspect the owning component and its upstream data source.

Common mappings:

| Finding | Inspect first |
| --- | --- |
| LCP element render delay | Splash overlays, initial opacity, hydration animation, client-only rendering, font loading |
| LCP priority hint missing | Framework image component props, preload tags, `fetchpriority`, deprecated priority APIs |
| Image delivery | Source dimensions, rendered dimensions, responsive width candidates, quality allowlists, poster attributes, `next/image` sizes, format and compression |
| Unused JavaScript | Client boundaries, animation libraries, below-fold features, dynamic imports |
| Main-thread work | Hydration breadth, large SVGs, pointer/scroll handlers, continuous animation |
| Forced reflow | Layout reads followed by writes, unthrottled scroll/pointer handlers |
| DOM size | Large SVG maps, repeated hidden markup, eagerly rendered below-fold systems |
| Contrast | Semantic colour tokens and exact failing text—not merely its container |
| Heading order | Shared label components, route-level `h1`, section `h2`, card `h3` hierarchy |
| Video captions | Whether video is meaningful, audible, decorative, or carrying an unused audio stream |
| Link text | Generic labels such as “Read more”, “View”, or icon-only anchors |
| Console errors | Third-party component wrappers, generated SVG paths, malformed data, browser extension noise |

### 5. Implement the smallest effective fixes

Preserve visual intent while removing technical delay or waste.

#### LCP

- Render the LCP content in readable form in server HTML.
- Do not give LCP text an initial `opacity: 0` that waits for hydration.
- Avoid blocking overlays that delay the final largest element.
- Shorten first-visit choreography on constrained devices.
- Animate transforms after paint when motion is still useful.
- For image LCP, make the image discoverable early and use the current framework-supported preload/fetch-priority API.
- Check framework version docs before changing image APIs; for example, a newer Next.js version may deprecate older props.

#### Images and video posters

- Resize files to realistic rendered dimensions.
- Use modern formats when the runtime supports them.
- For responsive image components, tune width candidates and quality settings so the browser does not jump to an oversized asset.
- In Next.js, keep `sizes` honest, configure `images.deviceSizes` for common rendered widths, and include custom `quality` values in `images.qualities` when the framework requires it.
- Remember that native video `poster` has no `srcset`; create intentionally sized poster assets.
- Preserve original source assets unless replacement is explicitly safe.
- Measure output dimensions, file type, and transfer size.

#### JavaScript and DOM

- Keep server components server-side.
- Move stateful behavior into the smallest client boundary.
- Defer heavy below-fold visualisations until near the viewport.
- Prefer CSS for simple transitions.
- Throttle scroll and pointer work with `requestAnimationFrame`.
- Avoid converting content needed for SEO into permanently client-only markup.

#### Accessibility

- Fix meaningful text contrast with semantic tokens; do not brighten decorative borders unnecessarily.
- Check contrast on actual foreground/background pairs, including CTA text on brand colors and muted footer text.
- Maintain one route-level `h1`, section `h2`s, and nested `h3`s.
- Do not use heading tags for footer/category labels or purely visual labels unless they belong in the document outline.
- For decorative muted videos, remove audio streams and hide them from assistive technology.
- For meaningful audio/video, provide accurate captions instead of an empty track.
- Give icon-only controls accessible names and mirror hover behavior on focus.

#### SEO

- Replace generic visible link text with destination-specific text.
- Prefer descriptive visible copy; use an accessible name only when compact visible language is a firm design requirement.
- Preserve canonical, metadata, structured heading, and crawlable content behavior.

### 6. Validate proportionately

Run the repository's established checks, using the package manager already used by the repo. For a TypeScript Next.js site, normally run the local equivalents of:

```bash
tsc --noEmit
test
build
git diff --check
```

Also verify:

- Generated asset MIME type matches its extension.
- Image dimensions and file sizes are improved.
- Decorative videos contain no audio stream when audio is unnecessary.
- Dynamic sections preserve layout space and avoid new CLS.
- Reduced-motion and data-saving behavior still works.
- Framework warnings are resolved, especially image configuration warnings introduced by optimization changes.
- Git diff contains no unrelated changes.

Re-run Lighthouse against the deployed build when deployment is in scope. Do not promise a score before measuring the deployed artifact; lab scores vary between runs.

### 7. Report outcomes

Lead with the expected user impact and completed fixes. Include:

- Before metrics from the supplied report
- Exact implemented changes
- Measured asset reductions
- Validation results
- Remaining hosting, deployment, or third-party work
- Any item intentionally not changed and why

## Decision rules

- Do not remove a core brand interaction solely to chase a score; first remove hidden render delay, shorten constrained-device timing, or make the content paint independently.
- Do not add fake caption files to silence an audit.
- Do not globally change a colour token until checking how widely it is used.
- Do not lazy-load the actual LCP element.
- Do not treat every Lighthouse diagnostic as equally important.
- Do not conflate lab metrics with real-user Core Web Vitals.
- Do not claim a PageSpeed score improvement without a new measured report.

## Project-specific reference

When working on Kelvar Industries or diagnosing similar motion-heavy Next.js sites, read [`references/kelvar-pagespeed.md`](references/kelvar-pagespeed.md). It records the baseline report, proven fixes, and reusable lessons without bloating this core workflow.

For a practical runbook based on a real Next.js + PageSpeed pass, read [`references/pagespeed-usage-guide.md`](references/pagespeed-usage-guide.md). It covers report extraction fallbacks, fix patterns, validation, and handoff language.
