# Guía de Kiro

## Propósito

Kiro organiza el trabajo mediante steering, specs por función y hooks de calidad. La documentación ahora describe un corte vertical implementado, no un scaffold.

## Estructura

```text
.kiro/
  steering/  criterios de producto, arquitectura, privacidad y pruebas
  specs/     requisitos, diseño y tareas trazables por función
  hooks/     automatización de comprobaciones de calidad
docs/        progreso, validación, decisiones y demo
```

## Specs

Cada carpeta bajo `.kiro/specs/` contiene:

1. `requirements.md`: historias y criterios de aceptación.
2. `design.md`: límites, interfaces, datos, fallos y estrategia de pruebas.
3. `tasks.md`: lista de ejecución trazable a los requisitos.

Los checks de `tasks.md` se actualizaron de forma conservadora. Se marcaron la implementación observable y la puerta automática que sí pasó. Permanecen pendientes las tareas compuestas que exigen pruebas, estados de recuperación o validación manual todavía inexistentes.

## Hooks y scripts

`.kiro/hooks/quality-checks.json` define hooks para ejecutar comprobaciones al guardar fuente o completar tareas. Los scripts que usan esos hooks existen actualmente en `package.json`:

- `npm run typecheck`
- `npm run lint`
- `npm run test`
- `npm run build`

La puerta automática anterior pasó en esta sesión. `test:e2e` también está definido, pero eso no constituye evidencia de pruebas E2E; no se ha documentado una suite aprobada.

## Flujo de mantenimiento

1. Seleccionar un spec y revisar el criterio de aceptación afectado.
2. Ejecutar una tarea sin ampliar el alcance de forma implícita.
3. Añadir la prueba adecuada al riesgo: función pura, componente, almacenamiento, integración o E2E.
4. Ejecutar la puerta de calidad.
5. Realizar las comprobaciones manuales que no pueda representar la automatización, especialmente cámara, video, accesibilidad y PWA offline.
6. Actualizar `docs/PROGRESS.md`, `docs/VALIDATION.md` y el `tasks.md` correspondiente con observaciones, no inferencias.

## Estado de los specs

- **app-shell:** rutas españolas y responsive implementados; faltan pruebas de navegación/accesibilidad y recuperación global.
- **local-library:** Dexie, importación, listado, reproducción y eliminación implementados; faltan validación previa de decodificación, errores de cuota, confirmación individual y pruebas de persistencia.
- **pose-analysis:** MediaPipe local, cámara, esqueleto, muestreo y rechazo por fiabilidad implementados; faltan pruebas del ciclo de vida y validación real de dispositivo.
- **practice-flow:** comparación y persistencia del resultado confiable implementadas; faltan máquina de estados, cuenta atrás, pausa, finalización coordinada y pruebas del flujo.

## Criterio de cierre

Un spec no está completo solo porque el camino feliz exista. Deben quedar cubiertos sus criterios de aceptación, errores y evidencia de prueba. `docs/VALIDATION.md` es la fuente para distinguir resultados automáticos observados de validación manual pendiente.
