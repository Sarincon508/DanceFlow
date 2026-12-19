# Demo de tres minutos

## Preparación

- Ejecuta `npm run dev` y abre la URL local indicada por Vite.
- Usa un video breve, consentido, con una sola persona de cuerpo completo. No lo añadas al repositorio.
- Si se va a mostrar cámara, comprueba antes que el navegador permita `getUserMedia` en `localhost`.
- Conserva una sesión ya generada solo si proviene de datos de demo consentidos. Limpia los datos del sitio al terminar.

Este guion demuestra el corte vertical. No debe presentarse como evidencia de compatibilidad general porque todavía no hay validación manual documentada con cámaras/videos reales ni pruebas E2E.

## 0:00–0:30 — Producto y privacidad

1. Abre **Inicio**.
2. Señala la navegación responsive, «Procesamiento local» y las tarjetas de métricas.
3. Explica: «No hay cuenta ni backend. Los videos quedan en IndexedDB y la inferencia usa WASM y un modelo local».

## 0:30–1:00 — Importación local

1. Entra en **Mis coreografías**.
2. Pulsa **Importar video** y selecciona el archivo preparado.
3. Muestra la tarjeta creada y explica el límite implementado de 500 MB.
4. Aclara que el formato real depende de los codecs del navegador y que aún no se valida la decodificación antes de guardar.

## 1:00–1:40 — Referencia y cámara

1. Pulsa **Entrenar** en la tarjeta.
2. Reproduce unos segundos para mostrar que el `Blob` local funciona.
3. Pulsa **Analizar coreografía**. Explica que se toma una muestra cada 400 ms, hasta 60 segundos, y se necesita un mínimo de tres poses.
4. Pulsa **Activar cámara** solo con consentimiento de la persona presente.
5. Muestra el esqueleto y los mensajes de encuadre. Si la cámara falla, presenta el mensaje como una limitación observada; no improvises una afirmación de compatibilidad.

## 1:40–2:20 — Comparación

1. Con la referencia lista, pulsa **Grabar mi intento**.
2. Realiza un movimiento breve y pulsa **Terminar y puntuar**.
3. Explica que el motor normaliza la pose, compara ángulos y posiciones con DTW y rechaza capturas con poca visibilidad.
4. Si aparece puntuación, descríbela como orientativa. Si aparece rechazo, muestra que no se guarda un resultado poco confiable.

## 2:20–2:45 — Persistencia y control

1. Abre **Mi progreso** y muestra la sesión solo si fue confiable.
2. Abre **Perfil** para mostrar el nombre local y **Configuración** para el tema.
3. Señala **Eliminar mis datos**, pero no confirmes el borrado durante la demo salvo que ese sea el cierre acordado.

## 2:45–3:00 — Evidencia y límites

1. Muestra `docs/VALIDATION.md`.
2. Resume los resultados: tipado, ESLint, cinco pruebas Vitest, build PWA y auditoría de producción pasan.
3. Cierra con el límite exacto: «Faltan pruebas E2E y validación manual documentada en una matriz de videos, cámaras, navegadores y accesibilidad».

## Plan alternativo sin cámara

Si no hay permiso o dispositivo, muestra importación, reproducción, análisis de referencia, navegación, privacidad y resultados automáticos. No uses una grabación como si fuera cámara en vivo ni describas el flujo de comparación como validado manualmente.
