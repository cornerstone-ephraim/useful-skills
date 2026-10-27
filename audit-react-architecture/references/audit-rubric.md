# Audit rubric

Score each category from 0–4 only after collecting evidence.

| Score | Meaning |
|---|---|
| 0 | Missing or actively unsafe |
| 1 | Ad hoc; major risks remain |
| 2 | Partial foundation with important gaps |
| 3 | Strong and proportionate implementation |
| 4 | Strong, enforced, tested, and documented |

## Categories

| Category | Questions |
|---|---|
| Structure | Is feature ownership clear? Is the application layer thin? |
| Dependencies | Is flow shared → features → app? Are cycles and cross-feature coupling controlled? |
| API/data | Are clients configured once, requests reusable, and runtime data validated? |
| State | Is state classified and localized? Is server cache managed appropriately? |
| Errors | Are expected failures mapped, features contained, and crashes observable? |
| Security | Are secrets server-side and untrusted inputs validated or sanitized? |
| Testing | Are critical behaviors covered by integration and E2E tests? |
| Standards | Do type, lint, format, naming, and import rules run locally and in CI? |
| Performance | Are known bottlenecks measured and platform-appropriate optimizations present? |
| Delivery | Are production builds, deployment configuration, and operational checks reproducible? |

## Priority model

- **Critical:** exposed secrets, authorization failures, destructive data risks, or nonfunctional production builds.
- **High:** architectural coupling or missing validation likely to cause defects during ordinary development.
- **Medium:** maintainability, testing, accessibility, or performance gaps with bounded impact.
- **Low:** consistency and developer-experience improvements.

## Report shape

Lead with the conclusion. Then provide:

1. Overall assessment and framework context.
2. Prioritized findings with evidence.
3. What is already strong.
4. A phased plan: stabilize, restructure, enforce, optimize.
5. Validation commands or acceptance criteria.

Avoid an undifferentiated checklist. Recommend no more architecture than the current product and team can justify.
