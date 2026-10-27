# PageSpeed Skill Usage Guide

Use this guide when applying the `improve-pagespeed` skill to a real website. It turns the core workflow into a practical checklist.

## 1. Start With Evidence

Capture the basics before changing code:

- PageSpeed URL or Lighthouse artifact
- Tested URL, fetch time, Lighthouse version, and strategy
- Performance, Accessibility, Best Practices, and SEO scores
- FCP, LCP, TBT, CLS, Speed Index, and INP/field data when available
- Whether the report is against production, preview, or local output

If the PageSpeed API returns quota errors, try these fallbacks:

1. Fetch the PageSpeed report HTML.
2. Search the HTML for embedded Lighthouse data, often inside `AF_initDataCallback`.
3. Use an interactive browser only when structured data is not accessible.
4. Verify that a mobile or desktop link actually contains the requested strategy; some PageSpeed pages include stale or placeholder payloads.

## 2. Identify The Score Drivers

Prioritize fixes that can move user experience or score:

1. LCP delays and LCP resource delivery.
2. Oversized images or missing responsive candidates.
3. Render-blocking requests and avoidable main-thread work.
4. CLS, forced reflow, and unstable dynamic UI.
5. Accessibility failures such as contrast and heading order.
6. SEO failures such as missing metadata or generic links.
7. Diagnostics that are useful but unlikely to change the score.

Keep diagnostics separate from failures. For example, a small unused-JS warning may be worth noting but not worth restructuring the app immediately.

## 3. Trace Findings To Code

Use exact report evidence:

- Search image URLs and alt text for LCP and image-delivery issues.
- Search failing text snippets for contrast issues.
- Search headings and footer labels for heading-order problems.
- Search console stack traces or chunk mappings for client errors.
- Inspect upstream CMS/data sources before hardcoding a fix.

For Next.js projects, read the local Next documentation when changing image, metadata, routing, or caching APIs. Next versions can differ sharply; use the repo's installed docs as the source of truth.

## 4. Common Fix Patterns

### Image LCP

- Use the framework's current preload mechanism for the LCP image.
- Add `fetchPriority="high"` when supported.
- Keep `sizes` accurate.
- Configure responsive width candidates so the browser does not download a much larger image than needed.
- Lower quality slightly when visual impact is minimal, then verify framework config accepts that quality.
- Never lazy-load the LCP image.

### Contrast

- Fix the exact foreground/background pair from the report.
- Prefer semantic tokens over one-off hex values.
- For gold/yellow CTAs, dark text often keeps the brand color while improving contrast.
- For muted footer text, increase opacity enough to pass while preserving visual hierarchy.

### Heading Order

- Keep one route-level `h1`.
- Use `h2` for main sections and `h3` for cards/subsections.
- Replace footer/category labels with `p`, `span`, or list labels unless they are real headings.

### Console Errors

- Do not ignore console errors in Best Practices reports.
- Trace malformed generated attributes, such as SVG `d="undefined"`, to data guards or component wrappers.
- Distinguish browser-extension hydration noise from app-owned console errors.

### JavaScript And Main Thread

- Keep as much as possible in server components.
- Move interactivity into narrow client components.
- Defer heavy below-fold maps, carousels, visualizers, and rich editors.
- Throttle scroll/pointer handlers with `requestAnimationFrame`.
- Avoid broad rewrites unless the report shows a meaningful JS/main-thread problem.

## 5. Validate Locally

Use the repo's actual package manager and scripts. Do not default to npm when the repo uses Bun, pnpm, or another tool.

Typical checks:

```bash
bun run lint
bun run test
bun run build
git diff --check
```

Adapt these to the project. If a test fails because of an optimization change, fix the behavior rather than weakening the test.

Also check:

- Build warnings, especially framework image warnings.
- Asset dimensions and file sizes when image work was done.
- Accessibility and focus states after contrast or form changes.
- Visual regressions around brand-sensitive components.

## 6. Report Clearly

In the final response, include:

- What the report showed before the changes.
- What was changed in code.
- What was validated locally.
- What still requires deployment or external work.
- Any finding intentionally left untouched and why.

Use cautious language for expected PageSpeed gains. Say that a redeploy and fresh PageSpeed run are required before claiming score movement.

## 7. Good Handoff Language

Example:

> I fixed the code-level PageSpeed issues: LCP image priority, oversized image candidates, contrast failures, footer heading order, and the app-owned console error. Local lint, tests, and build pass. The live PageSpeed score will only update after deployment, so the next step is to redeploy and re-run mobile and desktop reports.

