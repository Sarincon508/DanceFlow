# App shell design

## Overview

Use React Router for route ownership and a persistent shell for global navigation, connectivity status, and recovery. Keep feature routes lazy-loadable but do not add loading complexity until bundle measurements justify it.

## Proposed structure

```text
src/app/
  App.tsx
  router.tsx
  AppLayout.tsx
  AppErrorBoundary.tsx
src/shared/ui/
```

Routes: home, library, practice setup/session/summary, and catch-all not found. Feature specs own route contents; the shell owns composition.

## Interfaces and state

- Route definitions expose Spanish labels and stable paths.
- `AppLayout` provides skip link, header, `<main>`, and offline status.
- Browser `online`/`offline` events provide a connectivity hint only; feature adapters decide actual resource availability.
- An error boundary maps unexpected rendering errors to a safe recovery UI and keeps details out of learner-facing output.

## Accessibility and responsive behavior

Use landmarks and native links. Move focus to the main heading after client-side navigation when appropriate, without stealing focus during ordinary updates. Use CSS breakpoints based on available space, not device identity.

## Error handling

Unknown routes return a not-found route. Failed feature loading offers retry and home navigation. Global recovery must not clear IndexedDB or caches.

## Testing

- Unit/component: route table, active navigation, skip link, offline message, reduced motion, error fallback.
- Browser: direct-load every route, keyboard navigation, 320 px viewport, unknown route, offline navigation to locally available content.

## Traceability

Requirements 1–3 map to route tests, accessibility checks, responsive browser tests, and error-boundary tests.