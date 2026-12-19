# Registro de validación

## Resultados observados en esta sesión

Entorno: Windows, PowerShell, Node.js 24.14.1 y Kiro IDE 1.7.61. La puerta se volvió a ejecutar durante la auditoría Kiro sobre cambios sin commit basados en `27c1773`; no debe atribuirse a un hash nuevo hasta que el usuario decida versionarlos.

| Comando | Resultado observado | Estado |
|---|---|---|
| `npm run check:kiro` | 5 specs, 8 steering, 5 hooks, 4 Skills y 21 criterios MVP trazados | Pasa |
| `npm run typecheck` | `tsc -b`, código de salida 0 | Pasa |
| `npm run lint` | `eslint .`, código de salida 0 | Pasa |
| `npm run test` | Vitest: 1 archivo, 5 pruebas aprobadas | Pasa |
| `npm run build` | Vite 8.4.4 completó el build; PWA `generateSW`, 12 entradas, 33 812,21 KiB | Pasa con advertencia de tamaño |
| `npm run test:e2e` | Playwright Chromium: 2 pruebas de navegación/configuración aprobadas | Pasa |
| `npm audit --omit=dev` | `found 0 vulnerabilities` | Pasa |

La compilación emitió `dist/sw.js` y se inspeccionó su manifiesto de precaché. Incluye:

- `models/pose_landmarker_lite.task`.
- `wasm/vision_wasm_internal.js` y `.wasm`.
- `wasm/vision_wasm_module_internal.js` y `.wasm`.
- HTML, CSS, JavaScript, manifiesto e iconos de la aplicación.

Vite advirtió que el chunk JavaScript principal mide aproximadamente 549 kB minificado, por encima de 500 kB. La advertencia no hizo fallar el build.

## Cobertura automatizada real

Las cinco pruebas de `src/core/motion-engine/motion.test.ts` verifican:

- cálculo de un ángulo recto;
- normalización del centro de caderas;
- coste DTW cero para secuencias iguales;
- puntuación alta para poses medidas iguales;
- rechazo de una captura sin observaciones.

Vitest no cubre React, IndexedDB, importación, MediaPipe, permisos, cámara ni el flujo completo. Dos pruebas Playwright comprueban la carga, la navegación principal, los estados vacíos, el acceso a entrenamiento y los controles de configuración en Chromium.

## No validado

- Playwright aún no prueba la importación real, IndexedDB, permisos de cámara, MediaPipe ni una sesión completa.
- No se realizó una prueba manual con videos reales.
- No se realizó una prueba manual con cámara real ni una matriz de permisos concedido/denegado/sin cámara.
- No se validaron navegadores o dispositivos concretos, rendimiento sostenido, memoria ni temperatura.
- No se validaron instalación PWA, recarga offline, actualización, caché parcial o expulsión de almacenamiento.
- No se ejecutaron auditorías formales de accesibilidad, teclado, lector de pantalla, zoom o movimiento reducido.
- No se probaron límites de cuota, archivos corruptos, codecs incompatibles ni recuperación transaccional.

## Interpretación

Los resultados demuestran que el código compila, cumple el lint configurado, pasa las pruebas unitarias existentes y genera una PWA con los recursos locales de visión en precaché. No demuestran todavía que una coreografía y una cámara reales funcionen de extremo a extremo en los navegadores objetivo.

## Puerta recomendada antes de entrega de producto

```text
npm run typecheck
npm run lint
npm run test
npm run test:e2e
npm run build
npm audit --omit=dev
```

Además de esa puerta, se necesita evidencia manual de cámara/video real, accesibilidad y comportamiento offline. Cada registro futuro debe indicar fecha, commit, sistema, navegador, dispositivo, comando o pasos y resultado observado.
