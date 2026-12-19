# Progreso

## Estado actual

El repositorio contiene un corte vertical funcional de **Bailando con la Tía**. La aplicación permite importar un video local, analizar su pose, capturar poses de cámara, comparar ambas secuencias y guardar resultados confiables en el navegador.

## Implementado

- [x] Navegación responsive en español para inicio, explorar, coreografías, entrenar, progreso, perfil y configuración.
- [x] Esquema IndexedDB con Dexie para coreografías y sesiones.
- [x] Importación de archivos `video/*` con límite de 500 MB, biblioteca y reproducción local.
- [x] Carga local de MediaPipe Tasks Vision, WASM y modelo `pose_landmarker_lite.task`.
- [x] Activación explícita de cámara, parada de tracks al apagar/desmontar y dibujo del esqueleto.
- [x] Muestreo de pose del video de referencia, normalización por cadera y anchura de hombros, medidas angulares/espaciales y DTW.
- [x] Rechazo de comparaciones con pocas muestras o cobertura visible inferior al 70 %.
- [x] Persistencia local de sesiones confiables y presentación en inicio y progreso.
- [x] Perfil en `localStorage`, tema claro/oscuro y borrado confirmado de tablas IndexedDB.
- [x] PWA con manifiesto y precaché de aplicación, WASM y modelo local.
- [x] Scripts de tipado, lint, pruebas, E2E, build y preview.

## Validado automáticamente

- [x] `npm run typecheck`.
- [x] `npm run lint`.
- [x] `npm run test`: 1 archivo y 5 pruebas del motor de movimiento.
- [x] `npm run build`: build de producción y generación del service worker con 12 entradas de precaché.
- [x] `npm run test:e2e`: 2 pruebas Playwright aprobadas en Chromium.
- [x] `npm audit --omit=dev`: 0 vulnerabilidades.

Los detalles y límites de esta evidencia están en `docs/VALIDATION.md`.

## Pendiente

- [ ] Ampliar Playwright para importación, IndexedDB, cámara simulada y flujo completo.
- [ ] Añadir pruebas de componentes y persistencia.
- [ ] Validar manualmente videos reales, permisos y cámaras reales en una matriz de navegadores/dispositivos.
- [ ] Verificar teclado, lector de pantalla, 320 px, zoom al 200 % y preferencia de movimiento reducido.
- [ ] Probar instalación y recuperación offline de la PWA, actualización del service worker, cuota y expulsión de caché.
- [ ] Añadir confirmación y limpieza de sesiones relacionadas al eliminar una coreografía.
- [ ] Validar decodificación antes de persistir y tratar errores de cuota/IndexedDB con mensajes específicos.
- [ ] Implementar cuenta atrás, pausa/reanudación, pausa por pestaña oculta y limpieza coordinada de sesión.
- [ ] Añadir error boundary, estado de conectividad y skip link.
- [ ] Persistir o borrar de forma coherente el tema y el nombre de perfil al usar «Eliminar mis datos».
- [ ] Reducir o dividir el bundle principal, actualmente por encima del umbral de advertencia de 500 kB.

## Regla de estado

Una tarea de spec solo se marca completa cuando el código y las pruebas o resultados observados sostienen todo lo que afirma. La existencia de una pantalla o dependencia no sustituye la validación manual o automatizada pedida por la tarea.
