---
name: audit-react-architecture
description: Audit, explain, plan, or implement scalable React project architecture using principles adapted from Bulletproof React. Use for React, Next.js, Remix, Vite, Expo, or React Native projects when Codex needs to assess project structure, feature boundaries, dependency direction, API and state layers, runtime validation, error handling, security, performance, testing, CI standards, or perform a behavior-preserving architecture refactor.
---

# Audit React Architecture

Apply Bulletproof React principles proportionately. Treat them as architectural guidance, not a template. Preserve framework conventions and avoid adding infrastructure that the product does not need.

## Required references

- Read [references/principles.md](references/principles.md) before every audit or restructuring task.
- Read [references/audit-rubric.md](references/audit-rubric.md) when producing findings, scores, or a migration plan.
- Read [references/framework-adaptations.md](references/framework-adaptations.md) before changing project structure.

## Workflow

### 1. Establish task mode

Classify the request:

- **Audit/report:** inspect and report; do not edit files.
- **Plan:** inspect and propose sequenced changes; do not edit files.
- **Implement/refactor:** inspect, change, and validate within the requested scope.
- **Review:** assess a proposed structure or diff and identify concrete risks.

Do not infer implementation permission from an audit request.

### 2. Discover the project

Inspect actual files before judging architecture. Prefer:

```bash
rg --files -g '!node_modules' -g '!dist' -g '!build'
git status --short
git diff --stat
```

Then inspect only relevant configuration and representative modules:

- package manifest and lockfile
- entry point, routing, providers, and app initialization
- feature or screen modules
- API clients, schemas, query hooks, and storage
- state management
- error boundaries and monitoring
- tests and test configuration
- lint, formatting, type checking, CI, and deployment configuration

Respect dirty worktrees. Do not overwrite unrelated user changes.

### 3. Identify framework constraints

Detect the framework and its reserved directories before recommending a tree. Preserve conventions such as Next.js `app`, Remix routes, or Expo Router `app`. Never create a structure that collides with framework discovery.

### 4. Trace dependency direction

Use this default flow:

```text
shared infrastructure → features → application composition
```

Check for:

- shared modules importing features or app code
- feature-to-feature imports that create hidden coupling
- UI components performing transport, persistence, or configuration work
- app entry points containing feature implementation
- circular dependencies or barrels that hide them

Prefer application-level composition when features collaborate. Allow direct feature imports only when the dependency is intentional, stable, and documented.

### 5. Classify state and data

Separate:

- local component state
- application UI state
- server cache state
- form state
- URL/navigation state
- persisted device/browser state

Do not recommend Redux, Zustand, or another global store without a demonstrated need. Prefer local state and composition first. Use a query manager for remote server state.

### 6. Evaluate production safeguards

Assess:

- strict static types
- runtime validation at untrusted boundaries
- centralized and typed environment configuration
- reusable API clients and request declarations
- user-safe errors, local boundaries, and production monitoring
- secret handling and server-side authorization
- integration and end-to-end coverage
- lint, format, type, test, and build gates in CI
- performance based on evidence rather than speculative memoization

### 7. Report evidence, not taste

For each finding include:

- severity: critical, high, medium, low, or informational
- evidence: clickable file and line when available
- impact: why it matters in this project
- recommendation: smallest useful correction
- effort: small, medium, or large

Separate facts from inferences. Do not call a small project noncompliant merely because it lacks enterprise folders.

### 8. Implement incrementally

When authorized to refactor:

1. Record the baseline validation commands and results.
2. Create app, shared, and feature boundaries appropriate to the framework.
3. Move one coherent feature at a time.
4. Keep public behavior and data compatibility stable unless change is requested.
5. Add runtime schemas at network, storage, and environment boundaries.
6. Add enforcement only after the target structure exists.
7. Update tests, CI, and architecture documentation.
8. Run formatting, linting, types, tests, and production builds.

Use the project’s existing package manager. Do not introduce dependencies when native platform or existing tools already solve the problem.

## Definition of done

An architecture task is complete only when:

- the entry/application layer composes rather than implements features
- feature ownership is clear
- dependency direction is understandable and preferably enforced
- untrusted runtime data is validated
- server state is not duplicated in generic global state
- expected failures have user-facing handling
- critical flows have proportionate tests
- CI runs relevant quality gates
- documentation describes the adopted structure and deliberate exceptions
- requested builds and checks pass, or failures are reported precisely

## Source basis

This skill adapts the public Bulletproof React project and its documentation:

- https://github.com/alan2207/bulletproof-react
- https://github.com/alan2207/bulletproof-react/tree/master/docs

If the user requests comparison against the latest repository state, inspect those primary sources before answering.
