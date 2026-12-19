---
inclusion: auto
name: ui-design
description: Visual, interaction, responsive, and accessibility rules for learner-facing interfaces.
---

# UI design

## Voice and hierarchy

- Use concise, friendly Spanish and direct verbs: “Empezar práctica”, “Permitir cámara”, “Guardar referencia”.
- Show one primary action per state. Keep destructive actions visually distinct and confirm irreversible deletion.
- Explain errors with a next step. Avoid blame and technical browser language where plain Spanish works.

## Accessibility

- Meet WCAG 2.2 AA for intended v1 flows.
- Use semantic HTML and native controls before ARIA.
- Support keyboard navigation, visible focus, zoom to 200%, and touch targets of at least 44 by 44 CSS pixels.
- Do not encode score or status by color alone. Pair color with text or an icon and accessible name.
- Respect `prefers-reduced-motion`; motion must not be required to understand progress.
- Captions, text cues, and controls must remain usable without audio.

## Responsive behavior

- Design mobile-first, then enhance for wider practice views.
- Keep essential controls reachable in portrait and landscape.
- Prevent camera/video surfaces from pushing controls outside the viewport.
- Use stable layouts during model loading and inference to avoid distracting shifts.

## Feedback

- Describe observable movement, timing, or alignment. Never judge body shape.
- Distinguish “no person detected”, “low confidence”, and “camera unavailable”.
- Provide a non-camera path back to the library and practice guidance.