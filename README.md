# Bailando con la Tía

Aplicación web privada para practicar coreografías con un video local y comparar el movimiento mediante estimación de pose en el navegador. No requiere cuenta, backend ni conexión para procesar la cámara.

> Estado: corte vertical funcional. La compilación de producción, el tipado, ESLint y las cinco pruebas unitarias del motor de movimiento pasan. Aún no hay pruebas E2E ni validación manual documentada con videos y cámaras reales.

## Funciones actuales

- Interfaz responsive en español con rutas para inicio, exploración, coreografías, entrenamiento, progreso, perfil y configuración.
- Importación de videos de hasta 500 MB a IndexedDB y reproducción mediante URL local.
- Biblioteca local con selección y eliminación directa de coreografías.
- Muestreo de poses del video de referencia cada 400 ms, hasta los primeros 60 segundos.
- Cámara activada solo por acción del usuario, inferencia local con MediaPipe Pose Landmarker y esqueleto superpuesto.
- Comparación con poses normalizadas, ángulos articulares, distancia espacial y Dynamic Time Warping (DTW).
- Rechazo de resultados con menos de tres muestras o menos del 70 % de landmarks visibles.
- Persistencia local de sesiones confiables y vistas de resumen, inicio y progreso.
- Perfil local, tema claro/oscuro y eliminación confirmada de coreografías y sesiones.
- PWA instalable. La compilación precachea el runtime WASM de MediaPipe y `pose_landmarker_lite.task` desde archivos locales.

## Requisitos

- Node.js compatible con Vite 8 y npm.
- Un navegador moderno con IndexedDB, WebAssembly y APIs de medios.
- Para usar la cámara: HTTPS o `localhost`, permiso del usuario y un dispositivo compatible.

## Instalación y comandos

Instalación:

```bash
npm install
```

Para una instalación limpia y reproducible desde `package-lock.json`, usa `npm ci` en lugar de `npm install`.

Desarrollo con recarga en caliente:

```bash
npm run dev
```

Pruebas unitarias:

```bash
npm run test
```

Pruebas E2E (script configurado, pero el repositorio todavía no contiene una suite E2E validada):

```bash
npm run test:e2e
```

Compilación de producción:

```bash
npm run build
```

Vista previa de la compilación:

```bash
npm run preview
```

Comprobaciones adicionales usadas por el proyecto:

```bash
npm run typecheck
npm run lint
```

## Flujo de uso

1. Abre **Mis coreografías** e importa un video que reproduzca tu navegador.
2. Selecciona **Entrenar** en la tarjeta de la coreografía.
3. Reproduce el video o pulsa **Analizar coreografía** para extraer sus poses.
4. Activa la cámara de forma explícita y colócate de cuerpo completo dentro del cuadro.
5. Pulsa **Grabar mi intento**, baila y termina la captura para obtener una comparación.
6. Si la captura es confiable, la sesión se guarda localmente y aparece en **Inicio** y **Mi progreso**.

La puntuación es orientativa. Compara geometría visible y ritmo de muestras; no identifica a la persona, no evalúa la forma corporal y no sustituye una evaluación profesional.

## Arquitectura

```text
src/
  App.tsx                              rutas, pantallas y flujo vertical
  features/camera/CameraPanel.tsx      permiso, captura, inferencia y dibujo
  core/computer-vision/poseDetector.ts adaptador de MediaPipe y modelo local
  core/motion-engine/motion.ts         normalización, ángulos, DTW y fiabilidad
  core/storage/database.ts             esquema Dexie para rutinas y sesiones
  types/index.ts                       contratos de dominio
public/
  models/                              modelo Pose Landmarker local
  wasm/                                runtime local de MediaPipe Tasks Vision
```

React y React Router componen la interfaz. Dexie administra IndexedDB. MediaPipe procesa el video y la cámara en el dispositivo. El motor de movimiento es TypeScript puro y Vitest cubre sus operaciones principales. Vite y `vite-plugin-pwa` generan la aplicación y el service worker.

## Privacidad y datos

- Los videos importados se guardan como `Blob` en IndexedDB del navegador.
- Los frames de cámara y landmarks se mantienen en memoria durante la sesión; no se persisten.
- Solo se guardan resultados derivados de sesiones confiables: rutina, fecha, duración y puntuaciones.
- No hay cuenta, telemetría, nube ni solicitudes a un servicio de inferencia.
- **Configuración > Eliminar mis datos** borra rutinas y sesiones de IndexedDB tras confirmación. El nombre de perfil se guarda por separado en `localStorage` y actualmente no se elimina con esa acción.
- Borrar datos del sitio desde el navegador elimina la biblioteca y el historial. No existe copia de seguridad ni sincronización entre dispositivos.

## Compatibilidad y limitaciones del navegador

- La reproducción depende de los codecs admitidos por el navegador. Aceptar un archivo `video/*` no garantiza que pueda decodificarse.
- El límite de importación implementado es 500 MB, pero la cuota real de IndexedDB varía por navegador, dispositivo y espacio disponible.
- La cámara requiere contexto seguro, permiso explícito y `getUserMedia`.
- MediaPipe necesita WebAssembly y puede usar GPU. El rendimiento cambia según hardware, resolución, iluminación, encuadre y carga del dispositivo.
- El análisis de referencia se limita a 60 segundos y busca una sola persona.
- La PWA puede funcionar sin red después de una compilación/carga correcta de los recursos, pero la instalación, la cuota y la posible expulsión de caché dependen del navegador.

## Limitaciones actuales

- No hay pruebas E2E, de componentes ni de almacenamiento; solo cinco pruebas unitarias del motor de movimiento.
- No se ha documentado validación manual con una cámara real ni con videos reales.
- No hay cuenta atrás, pausa/reanudación coordinada ni máquina de estados completa para una sesión.
- La eliminación individual de una coreografía no pide confirmación ni limpia sesiones relacionadas.
- La importación comprueba tipo declarado y tamaño, pero no valida la decodificación antes de guardar ni presenta un tratamiento específico para cuota insuficiente.
- No hay error boundary global, indicador de conectividad, skip link ni validación formal de teclado, zoom, lector de pantalla o movimiento reducido.
- La vista de progreso lista sesiones; todavía no incluye gráficas ni análisis longitudinal.
- El bundle principal genera una advertencia de tamaño superior a 500 kB minificado.

## Evidencia

Consulta [`docs/VALIDATION.md`](docs/VALIDATION.md) para los resultados observados, [`docs/PROGRESS.md`](docs/PROGRESS.md) para el alcance y [`docs/DEMO.md`](docs/DEMO.md) para un guion de demostración de tres minutos.
