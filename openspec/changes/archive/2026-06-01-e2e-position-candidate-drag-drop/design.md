## Context

La página `/positions/:id` usa `react-beautiful-dnd` v13 para el tablero kanban. El componente `PositionDetails` orquesta `DragDropContext → StageColumn (Droppable) → CandidateCard (Draggable)`. Al soltar una tarjeta, `onDragEnd` actualiza el estado local y llama a `PUT /candidates/:id` con `{ applicationId, currentInterviewStep }`.

Estado actual de los `data-testid` relevantes:
- `data-testid="position-title"` — ya existe en `PositionDetails`
- `data-testid="stage-column-{stage.title}"` — ya existe en `StageColumn` (el `Card` contenedor)
- `data-testid="candidate-card-{candidate.id}"` — ya existe en `CandidateCard`

El `droppableId` de cada columna es el índice numérico de su posición en el array (`"0"`, `"1"`, …), no el ID del paso.

## Goals / Non-Goals

**Goals:**
- Test E2E que simula drag-and-drop de candidato entre columnas y verifica UI + llamada backend.
- Todos los selectores basados en `data-testid`; ningún selector de clase CSS o ID auto-generado.
- Tests estables: deben pasar 3 ejecuciones consecutivas sin flakiness.
- Intercepción de red con `cy.intercept()` para aislar el backend y asegurar respuestas predecibles.

**Non-Goals:**
- No se modifican componentes React (los `data-testid` necesarios ya existen).
- No se testea drag dentro de la misma columna (reordenamiento).
- No se cubren escenarios de error de red en el PUT.

## Decisions

### 1. Plugin para simular drag-and-drop con react-beautiful-dnd

`react-beautiful-dnd` no responde a eventos de ratón nativos de Cypress (`trigger('mousedown')`). Los eventos sintéticos de jQuery que usa `cy.trigger()` no activan el pipeline de eventos de puntero que rbd espera.

**Decisión**: instalar `@4tw/cypress-drag-drop` e importarlo en el support file. Este plugin implementa una secuencia de eventos que rbd sí reconoce (`pointerdown → mousemove(200ms) → mouseup`), y está bien mantenido para Cypress 13+.

**Alternativa descartada**: `cypress-real-events` (usa CDP real events) es más potente, pero requiere Chrome y el navegador lanzado en modo no-headless para ser 100% fiable en CI. Para este proyecto sin configuración de CI avanzada, `@4tw/cypress-drag-drop` ofrece mejor portabilidad.

**Alternativa descartada**: secuencia manual con `trigger('mousedown') → trigger('mousemove') → trigger('mouseup')` — muy frágil, depende de las coordenadas exactas del viewport y falla con diferentes tamaños de ventana.

### 2. Estrategia de intercepción de red

Se usará `cy.intercept()` para:
- `GET /positions/*/interviewFlow` — fixture con 3 etapas y sus IDs.
- `GET /positions/*/candidates` — fixture con al menos un candidato en la primera etapa.
- `PUT /candidates/*` — intercepción para espiar la llamada y devolver 200 `{ ok: true }`.

Esto evita dependencia de datos en la BD y hace los tests deterministas.

### 3. Selector del drag handle

El `Card` de `CandidateCard` recibe tanto `draggableProps` como `dragHandleProps` directamente. El selector para el drag es `[data-testid="candidate-card-{id}"]`. El destino para drop es el `Card.Body` dentro del `[data-testid="stage-column-{title}"]`.

### 4. Verificación de estabilidad (3 ejecuciones)

Se usará el flag `--spec` de Cypress para ejecutar el spec 3 veces en secuencia desde la tarea. Si alguna falla, se investiga y corrige antes de pasar al siguiente intento.

## Risks / Trade-offs

- **[Riesgo] rbd puede no responder al plugin en versiones futuras** → Mitigación: fixture la versión de `@4tw/cypress-drag-drop` en `package.json`.
- **[Riesgo] Timing del drag** → El plugin añade un `wait` configurable entre `mousemove` y `mouseup`; si la animación de rbd no termina, el test puede fallar. Mitigación: añadir `cy.wait(200)` explícito tras el drop antes de las aserciones.
- **[Riesgo] `fetchCandidates` se ejecuta tras `fetchInterviewFlow` y ambas son `async` independientes** → El orden de resolución no está garantizado; los stages pueden estar vacíos cuando se pintan candidatos. Mitigación: el fixture de `GET /candidates` debe resolver rápido (< 50ms) y la aserción espera al alias del intercept antes de comprobar el DOM.
- **[Trade-off] Fixtures vs BD real** → Los fixtures dan velocidad y determinismo pero no detectan regresiones en el schema de la API. Aceptable para este scope (los contract tests de la API son responsabilidad del backend).
