# Framework adaptations

## React with Vite

Use `src/app` for providers and router composition, `src/features` for business capabilities, and shared `components`, `lib`, `config`, `hooks`, and `testing` directories. Prefer route-level lazy loading for meaningful screens.

## Next.js App Router

Treat `app/` as framework-owned routing and composition. Place business modules in `src/features` or `features`; do not relocate route conventions into a second app layer. Keep server/client boundaries explicit and secrets in server-only modules.

## Remix or React Router frameworks

Preserve route-module conventions. Extract business capabilities from route files into features; route files load data, handle actions, and compose feature UI.

## Expo without Expo Router

Avoid `src/app` if Expo tooling interprets it as an Expo Router root. Prefer `src/application` or `src/core` for providers and navigation, plus `src/features` and shared infrastructure.

## Expo Router

Treat `app/` or `src/app/` as framework-owned routes. Put providers in the router layout and business code in `src/features`. Keep native modules behind platform-specific utilities such as `.native.ts` and `.web.ts` when behavior differs.

## React Native CLI

Use an application composition layer, feature modules, shared native components, service clients, and platform-specific implementations. Evaluate list virtualization, device storage, permissions, offline behavior, and native error reporting.

## Small projects

Do not manufacture empty folders. Begin with clear modules and extract a feature directory when behavior has multiple components, hooks, API/storage logic, or tests. A small coherent file is preferable to ceremonial fragmentation.

## Monorepos

Separate deployable applications from shared packages. Keep domain behavior near its owning application unless multiple consumers genuinely share it. Enforce package boundaries and avoid a universal `common` package that accumulates unrelated code.
