# Uso de Kiro

La evidencia detallada de la auditoría está en [`docs/KIRO_AUDIT.md`](./KIRO_AUDIT.md). Este documento explica el flujo cotidiano del repositorio.

## Estructura activa

```text
.kiro/
  specs/
    mvp-local-dance-coach/  spec principal y trazabilidad end-to-end
    app-shell/              backlog detallado de shell y accesibilidad
    local-library/          backlog detallado de persistencia
    pose-analysis/          backlog detallado de cámara y MediaPipe
    practice-flow/          backlog detallado de sesión
  steering/                 producto, arquitectura, código, UI, pruebas,
                            privacidad, offline y rendimiento
  hooks/                    comprobaciones automáticas v1
  skills/                   React, MediaPipe, comparación y validación
scripts/
  validate-kiro.mjs         validación reproducible de artefactos Kiro
```

## Spec-driven development

1. Usa `mvp-local-dance-coach` para cambios que atraviesan el flujo completo.
2. Usa el spec detallado correspondiente para errores y criterios especializados.
3. Cita los identificadores `MVP-REQ-*` en diseño, tareas, pruebas y documentación de validación.
4. Mantén los checks de `tasks.md` conservadores. Un control visible no demuestra recuperación, accesibilidad, persistencia o cámara real.
5. Ejecuta `npm run check:kiro` después de modificar `.kiro/`.

## Steering

`product.md`, `architecture.md` y `privacy.md` son contexto permanente. Las reglas de código se cargan por coincidencia de archivo. UI, pruebas, offline y rendimiento se seleccionan por relevancia. Esto reduce contexto permanente sin perder reglas especializadas.

## Hooks

`.kiro/hooks/quality-checks.json` usa el formato standalone `v1`:

- lint del archivo TypeScript guardado por el agente;
- typecheck después de cambios TypeScript del agente;
- validación de specs, steering, hooks y Skills después de cambios en `.kiro`;
- Vitest y build al completar tareas de spec.

En la auditoría se observaron eventos Kiro `ContextualHookInvoked` completados para `validate-kiro-artifacts-after-save`, `lint-typescript-after-agent-save` y `typecheck-after-agent-source-save`. Los comandos de `PostTaskExec` se probaron directamente; su evento debe validarse al ejecutar la próxima tarea desde el flujo Spec.

## Skills

Las Skills del proyecto son:

- `/react-feature`
- `/mediapipe-pose`
- `/motion-comparison`
- `/validation-gate`

Kiro carga metadatos de Skills al iniciar. Tras obtener estos cambios, abre una sesión nueva, confirma que aparecen en **Agent Steering & Skills** y ejecuta cada slash command una vez. Hasta esa comprobación, su descubrimiento queda pendiente.

## MCP y Powers

El MVP no necesita MCP ni Powers para ejecutarse. No hay servidores MCP configurados ni Powers instalados. La decisión es intencional: las Skills locales cubren los procedimientos del proyecto sin procesos, autenticación ni servicios externos. Si una tarea futura justifica una integración, debe documentar herramienta, permisos, datos expuestos, instalación y evidencia de conexión antes de habilitarla.

## Agentes y permisos de chat

Para Kiro IDE 1.x:

- **Plan:** arquitectura y análisis sin editar.
- **Spec / Quick Spec:** requisitos, diseño y tareas.
- **Bug Fix:** defectos acotados.
- **Default:** implementación y trabajo general.
- **Supervised:** cambios sensibles o revisión por archivo/hunk.
- **Accept file changes:** trabajo acotado con cambios automáticos.
- **Approve for me:** permisos rutinarios delegados cuando la cuenta lo ofrece.

La sesión auditada usó el agente general (metadato interno histórico `vibe`) y autonomía `Autopilot`, nombre interno anterior a **Accept file changes**. La selección de agente y permisos se hace manualmente en la interfaz y no se versiona en este repositorio.

## Puerta de calidad

```bash
npm run check:kiro
npm run typecheck
npm run lint
npm run test
npm run test:e2e
npm run build
```

Registra resultados observados y limitaciones en `docs/VALIDATION.md` o `docs/KIRO_AUDIT.md`. No uses la mera existencia de scripts como evidencia de ejecución.
