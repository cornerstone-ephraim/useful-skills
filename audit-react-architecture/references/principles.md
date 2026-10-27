# Architecture principles

## Core position

Bulletproof React is an opinionated guide, not a universal boilerplate. Optimize for understandable ownership, clean dependency boundaries, early feedback, security, performance, and team scalability.

## Layer model

### Application

Own composition, providers, routing/navigation, initialization, and top-level error handling. Keep feature implementation out of the entry point.

### Features

Own business-capability code. A feature may contain `api`, `components`, `hooks`, `stores`, `types`, `utils`, `assets`, and tests, but create only the directories it needs.

### Shared infrastructure

Own reusable UI, configured clients, cross-cutting hooks, utilities, types, configuration, and test helpers. Shared code must remain ignorant of features and application composition.

## API and data

- Use one configured client per transport or upstream service.
- Define requests outside render functions.
- Type request and response shapes.
- Validate untrusted runtime responses; TypeScript is compile-time only.
- Build query hooks on a server-cache library when remote data has caching, invalidation, or retry needs.
- Avoid mirroring server cache in generic application stores.

## State

Keep state as close as possible to its consumer. Distinguish local UI, application UI, remote server cache, forms, URL/navigation, and persistence. Add global state only when multiple distant consumers need coordinated client-owned state.

## Errors and operations

- Normalize expected API failures centrally.
- Use localized error boundaries so one feature cannot blank the entire application.
- Send unexpected production errors to an observability service with source maps.
- Do not leak secrets into client bundles.

## Testing

Favor confidence over test count:

1. Pure unit tests for complex domain logic and schemas.
2. Integration tests for feature behavior and module collaboration.
3. End-to-end tests for critical user journeys.

Test user-observable behavior instead of internal state or implementation details.

## Standards

Use strict typing, linting, formatting, consistent naming, and CI gates. Enforce boundaries after adopting the structure. Avoid barrel exports where they obscure origins, introduce cycles, or degrade tree-shaking.

## Performance

Measure first. Consider route/screen-level splitting, image optimization, list virtualization, query prefetching, stable state ownership, and platform-specific bundle analysis. Do not scatter memoization without evidence.
