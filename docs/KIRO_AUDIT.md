# Auditoría integral de Kiro

## 1. Objetivo y alcance

Esta auditoría evalúa el árbol existente de **Bailando con la Tía** contra Specs, Steering, Hooks, MCP, Powers, Skills y modos del chat. Se inspeccionó el repositorio sin reconstruir la aplicación ni cambiar el motor de movimiento. Las correcciones se limitan a configuración, trazabilidad, instrucciones reutilizables, validación y documentación de Kiro.

Base auditada: rama `main`, commit `27c1773`, con árbol limpio al inicio. No se creó commit ni se hizo push durante la auditoría.

## 2. Metodología de cumplimiento

Cada capacidad aplicable tiene el mismo peso:

- `CUMPLE` = 1 punto.
- `CUMPLE PARCIALMENTE` = 0,5 puntos.
- `PENDIENTE DE VALIDACIÓN` = 0,25 puntos.
- `NO CUMPLE` = 0 puntos.
- `NO APLICA` se excluye del denominador.

MCP y Powers se excluyen porque no hay una integración que aporte valor suficiente al MVP local. La decisión no afirma que Kiro carezca de esas capacidades.

- **Cumplimiento inicial:** `(0,5 + 0,5 + 0,5 + 0 + 0,5) / 5 = 40 %`.
- **Cumplimiento final:** `(1 + 1 + 1 + 0,5 + 1) / 5 = 90 %`.

Skills conserva medio punto porque los archivos y su esquema se validaron, pero la sesión actual no volvió a cargar el catálogo para demostrar descubrimiento y activación en la UI.

## 3. Estado inicial verificable

- Kiro IDE instalado: `1.7.61`, commit `c0351ff91dec75b167d68e2729269c8bb2ba6797`, obtenido con `kiro --version` y metadatos locales.
- El changelog oficial consultado llegaba a 1.7.54; no existe una instantánea oficial específica para 1.7.61. Se usaron páginas vigentes de IDE 1.x y changelogs de las versiones que introdujeron cada capacidad.
- Había cuatro specs con `requirements.md`, `design.md` y `tasks.md`, pero ninguna spec principal del MVP ni trazabilidad verificable por identificadores.
- Había siete archivos steering. Producto, arquitectura, testing y offline describían todavía un scaffold y contradecían código y scripts existentes. No existía steering de rendimiento.
- Kiro cargó cuatro hooks al comienzo de la sesión (`hooks.reload.loaded`, `read: 4`, `registered: 4`), pero no había evidencia de que alguno hubiese disparado.
- No existían `.kiro/settings/mcp.json` ni `~/.kiro/settings/mcp.json`.
- `~/.kiro/powers/` solo contenía un directorio vacío `registries`; no había Power instalada ni recursos Power expuestos en la sesión.
- No existían `.kiro/skills/` ni `~/.kiro/skills/`.
- Los logs de la sesión indicaban agente general (`agentType: autonomous-agent`, metadato histórico `agentMode: vibe`) y `autonomyMode: Autopilot`, pero el repositorio no explicaba agentes o permisos actuales.
- `docs/KIRO.md` aún decía que E2E no tenía evidencia, contradiciendo `docs/VALIDATION.md` y la suite Playwright presente.

## 4. Hallazgos y prioridad

No se detectó un incumplimiento P0 que impidiera iniciar Kiro o compilar el producto.

| ID | Prioridad | Hallazgo inicial | Resolución |
|---|---|---|---|
| F-01 | P1 | Specs fragmentadas sin contrato principal ni matriz trazable del MVP | Spec principal y validador añadidos |
| F-02 | P1 | Steering con hechos obsoletos y contradictorios | Producto, arquitectura, código, testing y offline corregidos |
| F-03 | P1 | Sin reglas de rendimiento para MediaPipe/video/PWA | `performance.md` añadido |
| F-04 | P1 | Sin Skills reutilizables | Cuatro Skills especializadas añadidas; descubrimiento UI pendiente |
| F-05 | P1 | Hooks cargados sin ejecución demostrada; lint completo por cada guardado | Lint por archivo, validación Kiro y ejecución real observada |
| F-06 | P2 | Documentación Kiro contradecía la evidencia E2E | `docs/KIRO.md` actualizado |
| F-07 | P2 | Ausencia de MCP sin decisión explícita | Justificación y condición futura documentadas |
| F-08 | P2 | Ausencia de Powers sin evaluación de utilidad | Disponibilidad y decisión documentadas |
| F-09 | P2 | Agentes/permisos actuales no estaban auditados | Modos reales, sesión actual y uso recomendado documentados |
| F-10 | P2 | No había validación reproducible de artefactos Kiro | `npm run check:kiro` añadido |

Resultado: **10 incumplimientos/hallazgos**, **8 grupos de corrección implementados**, 9 hallazgos resueltos y 1 pendiente de validación UI.

## 5. Matriz de los siete requisitos

| Capacidad | Estado inicial | Acción realizada | Estado final | Evidencia |
|---|---|---|---|---|
| Specs | CUMPLE PARCIALMENTE | Se creó una spec principal con 21 criterios identificados, diseño real, tareas conservadoras y matriz de trazabilidad; se conservaron los cuatro backlogs especializados | CUMPLE | `.kiro/specs/mvp-local-dance-coach/`; `npm run check:kiro` |
| Steering | CUMPLE PARCIALMENTE | Se eliminaron afirmaciones obsoletas, se describió la arquitectura real, se corrigieron comandos y se añadió rendimiento con inclusión `auto` | CUMPLE | 8 archivos en `.kiro/steering/`; validación de front matter |
| Hooks | CUMPLE PARCIALMENTE | Se configuraron 5 hooks v1, lint por archivo, typecheck, validación Kiro, test y build; se dispararon tres hooks PostFileSave reales | CUMPLE | `.kiro/hooks/quality-checks.json`; eventos `ContextualHookInvoked` completados |
| MCP | NO APLICA | Se comprobó alcance de proyecto/usuario y catálogo; no se añadió un servidor innecesario | NO APLICA | Ausencia de ambos `mcp.json`; sin herramientas MCP expuestas |
| Powers | NO APLICA | Se comprobó soporte de Kiro 1.x y estado local; se prefirieron Skills del proyecto | NO APLICA | `~/.kiro/powers/registries` vacío; sin recursos Power |
| Skills | NO CUMPLE | Se añadieron Skills específicas para React, MediaPipe, comparación y validación, y se validó su esquema | CUMPLE PARCIALMENTE | `.kiro/skills/*/SKILL.md`; estructura válida; activación UI pendiente |
| Modos del chat | CUMPLE PARCIALMENTE | Se verificaron agentes y permisos oficiales, el modo real de la sesión y su uso recomendado | CUMPLE | Kiro 1.7.61; logs `Autopilot`; `docs/KIRO.md` |

## 6. Evaluación por capacidad

### 6.1 Specs

**Evidencia inicial:** `app-shell`, `local-library`, `pose-analysis` y `practice-flow` ya tenían el triplete oficial y tareas con checks prudentes. Sus diseños describen parte de una arquitectura futura, mientras que el código actual mantiene varias funciones en `src/App.tsx`.

**Corrección:** `.kiro/specs/mvp-local-dance-coach/` concentra el camino importar → analizar → cámara → comparar → guardar. Cada criterio usa `MVP-REQ-n.n`; diseño y tareas citan los 21 identificadores. El validador falló inicialmente porque `MVP-REQ-6.3` no estaba enlazado desde tareas. Se corrigió y la segunda ejecución pasó. Este fallo constituye evidencia de que la comprobación detecta pérdida de trazabilidad.

**Límite:** las pruebas de cámara real, almacenamiento adverso, accesibilidad y offline siguen pendientes en los tasks y no se marcaron completas.

### 6.2 Steering

**Evidencia inicial:** los archivos eran descubribles, pero `product.md` y `architecture.md` afirmaban que solo existía un scaffold; `coding-standards.md` y `testing.md` afirmaban que `typecheck` y `test` no existían; `offline-first.md` decía que no había service worker verificado.

**Corrección:** se sincronizaron esos hechos con el árbol actual. Se mantuvieron privacidad y UI porque sus reglas seguían siendo válidas. `performance.md` añade límites de cadencia, una inferencia en vuelo, descarte de trabajo obsoleto, medición antes de Workers y tratamiento de la advertencia de bundle.

**Inclusión:** producto, arquitectura y privacidad son permanentes; código usa `fileMatch`; testing, UI, offline y rendimiento usan `auto`. El validador comprueba front matter y campos requeridos.

### 6.3 Hooks

**Evidencia inicial:** Kiro registró 4 hooks, pero no se encontró un evento de ejecución previo. Dos hooks ejecutaban puertas completas por guardado de fuente y los matchers comenzaban en `^src/`, con riesgo de no coincidir con una ruta absoluta.

**Corrección:** se configuraron 5 hooks standalone `v1`:

1. `lint-typescript-after-agent-save`: ESLint solo para `{{filePath}}`.
2. `typecheck-after-agent-source-save`: contrato TypeScript completo.
3. `validate-kiro-artifacts-after-save`: `npm run check:kiro` para archivos `.kiro`.
4. `test-after-spec-task`: Vitest al terminar una tarea Spec.
5. `build-after-spec-task`: build/PWA al terminar una tarea Spec.

**Ejecución observada:** al editar un archivo `.kiro`, Kiro registró `validate-kiro-artifacts-after-save` con estado `completed`. Al editar `vite.config.ts`, registró `lint-typescript-after-agent-save` y `typecheck-after-agent-source-save`, ambos `completed`. El evento ocurrió solo por cambios del agente, como define Kiro.

**Límite:** `PostTaskExec` no se disparó porque esta auditoría no se ejecutó como tarea del agente Spec. Sus comandos se ejecutaron directamente; el evento debe observarse al completar la próxima tarea desde ese flujo.

### 6.4 MCP

Kiro 1.x admite configuración en `.kiro/settings/mcp.json` y `~/.kiro/settings/mcp.json`, con panel de estado, herramientas y logs. Ningún archivo existe y la sesión no expone herramientas MCP.

No se configuró un servidor porque el producto no necesita uno en runtime y la auditoría pudo usar documentación oficial sin añadir procesos, autenticación o acceso externo permanente. Una futura integración requiere una necesidad concreta, revisión de datos/permisos, variables de entorno y evidencia `Connected` en el panel. Ausencia deliberada: `NO APLICA`.

### 6.5 Powers

Kiro 1.x admite Powers instaladas globalmente, incluidas Powers de formato Agent Plugin o legacy. No existe alcance automático `.kiro/powers/`. La instalación local solo contiene `~/.kiro/powers/registries` vacío y la sesión no expone recursos Power.

No se instaló una Power artificial. Las cuatro instrucciones del proyecto son portables, no requieren MCP y encajan mejor como Skills versionadas. Una Power solo se justifica si debe empaquetar herramientas/servidores reutilizables entre proyectos. Estado: `NO APLICA`.

### 6.6 Skills

Se añadieron:

- `.kiro/skills/react-feature/SKILL.md`
- `.kiro/skills/mediapipe-pose/SKILL.md`
- `.kiro/skills/motion-comparison/SKILL.md`
- `.kiro/skills/validation-gate/SKILL.md`

Cada nombre coincide con su carpeta y cada descripción delimita una activación concreta. Las instrucciones contienen APIs, privacidad, lifecycle, fórmulas, umbrales, pruebas y evidencia específicas; no duplican steering permanente.

El script verificó nombre, descripción, longitud y estructura. Kiro carga metadatos de Skills al iniciar, por lo que esta sesión no permite demostrar aparición en el menú `/` ni una tarjeta **Activated Skill** después de crearlas. Estado final conservador: `CUMPLE PARCIALMENTE`.

### 6.7 Modos del chat

La versión instalada admite agentes **Default**, **Spec**, **Quick Spec**, **Bug Fix** y **Plan**. Los permisos actuales documentados son **Supervised**, **Accept file changes** y, cuando la cuenta lo ofrece, **Approve for me**. `Autopilot` es el nombre anterior/interno de Accept file changes; `Auto` del selector de modelo no es autonomía.

La sesión auditada registró `agentType: autonomous-agent`, metadato interno `agentMode: vibe` y `autonomyMode: Autopilot`. `vibe` es metadato histórico, no un modo seleccionable actual de Kiro 1.x.

Uso recomendado:

| Trabajo | Agente | Permiso recomendado |
|---|---|---|
| Arquitectura sin cambios | Plan | Supervised |
| Requisito nuevo o transversal | Spec; Quick Spec solo para alcance pequeño | Supervised durante revisión, luego Accept file changes |
| Defecto reproducible | Bug Fix | Supervised para correcciones sensibles |
| Implementación acotada | Default o tarea Spec | Accept file changes con hooks activos |
| Puerta final y revisión | Default / Validation Skill | Supervised |

La selección es manual y por sesión; no debe fingirse con un archivo del repositorio.

## 7. Correcciones implementadas

1. Spec principal del MVP con requisitos EARS identificados, diseño real y tareas trazadas.
2. Actualización de cinco steering obsoletos y creación de steering de rendimiento.
3. Revisión de hooks para reducir lint al archivo afectado y cubrir TypeScript, Kiro, tests y build.
4. Validador reproducible `scripts/validate-kiro.mjs` y script `npm run check:kiro`.
5. Cuatro Skills especializadas y no duplicadas.
6. Actualización de `docs/KIRO.md` con operación real, agentes y permisos.
7. Decisiones explícitas de no configurar MCP ni Powers sin necesidad.
8. Este informe con estados, evidencia y pasos manuales.

No se cambió el algoritmo de movimiento, la persistencia, las rutas ni el comportamiento de la aplicación. El único cambio TypeScript fue un comentario no funcional en `vite.config.ts` para documentar la separación Vitest/Playwright y provocar de forma controlada los hooks TypeScript.

## 8. Validación ejecutada

| Comprobación | Estado | Resultado observado |
|---|---|---|
| `npm run check:kiro` (primera ejecución) | Falló como debía | Detectó que tasks no trazaba `MVP-REQ-6.3` |
| `npm run check:kiro` (tras corrección) | Pasa | 5 specs, 8 steering, 5 hooks, 4 Skills, 21 criterios trazados |
| Parse de `quality-checks.json` con PowerShell | Pasa | Versión `v1`, 5 hooks habilitados |
| Hook de artefactos Kiro | Pasa | Evento `ContextualHookInvoked`, estado `completed` |
| Hooks TypeScript de lint y typecheck | Pasa | Dos eventos `ContextualHookInvoked`, estado `completed` |
| `npm run typecheck` | Pasa | `tsc -b`, código 0 |
| `npm run lint` | Pasa | ESLint, código 0 |
| `npm run test` | Pasa | Vitest: 1 archivo, 5 pruebas |
| `npm run build` | Pasa con advertencia | Vite 8.4.4; chunk principal 549,06 kB; PWA con 12 entradas y 33 812,21 KiB |
| `npm run test:e2e` | Pasa | Playwright Chromium: 2 pruebas |
| Estado Git inicial | Pasa | Limpio, `main` sincronizada con `origin/main` |

La advertencia de bundle no bloquea el build y permanece como deuda visible. Los resultados no validan cámara/video real, offline instalado, accesibilidad ni navegadores adicionales.

## 9. Intervención manual requerida

1. Abrir una sesión nueva de Kiro para recargar Skills.
2. Confirmar las cuatro Skills en **Agent Steering & Skills** y en el menú `/`.
3. Ejecutar `/react-feature`, `/mediapipe-pose`, `/motion-comparison` y `/validation-gate`; comprobar la indicación **Activated Skill**.
4. Abrir **Agent Hooks** y confirmar los cinco hooks habilitados.
5. Completar una tarea desde el agente Spec y verificar los eventos `PostTaskExec` de Vitest y build.
6. Si se introduce MCP, comprobar `Connected`, herramientas expuestas y **Kiro - MCP Logs**. No hay servidor que validar ahora.
7. Si se instala una Power futura, comprobar **Installed**, estado loaded, componentes y activación por keyword. No hay Power que validar ahora.
8. Elegir manualmente Plan/Spec/Bug Fix/Default y Supervised/Accept file changes según la tabla; estas preferencias no se versionan.

## 10. Limitaciones de versión y evidencia

- Kiro instalado informa 1.7.61, pero el changelog oficial consultado no tenía una entrada 1.7.61. No se atribuyen funciones exclusivas a esa compilación.
- Los logs locales prueban carga y ejecución de hooks, pero los eventos `PostTaskExec` requieren una tarea Spec real.
- El filesystem prueba que las Skills tienen estructura válida, no que el IDE ya las haya descubierto en esta sesión.
- No se usó MCP; no existe evidencia de conexión ni debe afirmarse.
- No se instaló Power; no existe evidencia de carga ni activación.
- La auditoría de Kiro no sustituye validación manual con cámara/video, offline, accesibilidad o rendimiento del producto.

## 11. Fuentes oficiales consultadas

- Specs: <https://kiro.dev/docs/specs.md>
- Feature specs: <https://kiro.dev/docs/specs/feature-specs.md>
- Plan: <https://kiro.dev/docs/specs/plan.md>
- Steering: <https://kiro.dev/docs/steering.md>
- Hooks: <https://kiro.dev/docs/hooks.md>
- Hook types/actions: <https://kiro.dev/docs/hooks/types.md>, <https://kiro.dev/docs/hooks/actions.md>
- MCP: <https://kiro.dev/docs/mcp.md>, <https://kiro.dev/docs/mcp/configuration.md>
- Powers: <https://kiro.dev/docs/powers.md>, <https://kiro.dev/docs/powers/installation.md>
- Skills: <https://kiro.dev/docs/skills.md>
- Built-in agents: <https://kiro.dev/docs/custom-agents/built-in.md>
- Permission modes: <https://kiro.dev/docs/ide/chat/autopilot.md>
- Config scopes: <https://kiro.dev/docs/configuration.md>
- IDE changelog: <https://kiro.dev/changelog/ide.md>

## 12. Estado final

La configuración aplicable queda estructurada, trazable y ejecutable. Specs, Steering, Hooks y modos del chat cumplen la auditoría. Skills quedan implementadas y validadas estáticamente, con descubrimiento UI pendiente. MCP y Powers no se añadieron porque no aportan valor proporcional al MVP local. No se realizaron commits ni push.
