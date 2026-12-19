# Decisiones

## D-001: Aplicación solo en navegador

**Estado:** Implementada  
**Decisión:** Ejecutar la lógica en el navegador sin cuenta, backend, sincronización ni telemetría.  
**Consecuencia:** Los datos no se recuperan en otro dispositivo y pueden perderse al borrar datos del sitio o por políticas de almacenamiento del navegador.

## D-002: Persistencia local separada por responsabilidad

**Estado:** Implementada parcialmente  
**Decisión:** Guardar coreografías y sesiones en IndexedDB mediante Dexie; usar `localStorage` para el nombre de perfil; usar Cache Storage/service worker para recursos versionados de la aplicación y del modelo.  
**Consecuencia:** «Eliminar mis datos» limpia las tablas de Dexie, pero actualmente no borra el nombre del perfil ni la caché de la PWA. El tema no se persiste entre recargas.

## D-003: Visión artificial local

**Estado:** Implementada  
**Decisión:** Usar MediaPipe Tasks Vision con WASM y `pose_landmarker_lite.task` servidos desde `public/`. Procesar video, cámara y landmarks localmente.  
**Consecuencia:** El rendimiento depende del navegador y hardware. Falta documentar procedencia, versión/licencia exacta del modelo y una matriz de rendimiento real.

## D-004: Comparación normalizada con DTW

**Estado:** Implementada y cubierta por pruebas unitarias básicas  
**Decisión:** Centrar poses en las caderas, escalar por anchura de hombros y combinar diferencias angulares (65 %) y espaciales (35 %) dentro de DTW. Calcular el componente temporal por diferencia relativa en cantidad de muestras.  
**Consecuencia:** La puntuación es orientativa, no una medida clínica ni una evaluación autorizada de habilidad. La puntuación espacial mostrada se deriva actualmente de la puntuación combinada y no de una segunda pasada independiente.

## D-005: Rechazo por fiabilidad

**Estado:** Implementada  
**Decisión:** Exigir al menos tres frames en referencia e intento y un 70 % de landmarks del intento con visibilidad mínima de 0,5. MediaPipe usa umbrales de 0,55 para detección, presencia y tracking.  
**Consecuencia:** Una captura insuficiente devuelve explicación y no se persiste como sesión. Falta justificar los umbrales con datos reales y probar sus límites.

## D-006: Recursos de inferencia precacheados

**Estado:** Implementada y verificada en build  
**Decisión:** Incluir archivos `wasm` y `task` en los patrones de Workbox y elevar el máximo de precaché a 20 MB por archivo.  
**Consecuencia:** El build observado generó 12 entradas y 33 812,21 KiB de precaché, incluidos el modelo lite y cuatro archivos del runtime WASM. La disponibilidad offline real aún requiere una prueba manual tras una primera carga correcta.

## D-007: Puerta de calidad separada

**Estado:** Implementada  
**Decisión:** Mantener comandos separados para tipado, lint, pruebas y build para atribuir fallos con claridad.  
**Resultado observado:** `npm run typecheck`, `npm run lint`, `npm run test` y `npm run build` pasan. Vitest ejecuta cinco pruebas del motor. `npm audit --omit=dev` informa 0 vulnerabilidades.  
**Consecuencia:** La puerta todavía no incluye evidencia E2E ni validación manual de cámara/video.

## D-008: Alcance de sesión incremental

**Estado:** Corte vertical aceptado, flujo completo pendiente  
**Decisión:** El flujo actual analiza referencia, captura intento, compara y persiste solo resultados confiables.  
**Consecuencia:** Cuenta atrás, pausa/reanudación, pausa al ocultar la página, finalización coordinada y una ruta de resumen independiente permanecen fuera de la implementación actual.
