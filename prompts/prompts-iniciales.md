# Prompts iniciales de la sesión

---

## Prompt 1

**Comando:** `/init`

**Texto:** *(sin texto adicional — se invocó el skill `init` directamente)*

**Intención:** Analizar el repositorio y generar un archivo `CLAUDE.md` con documentación de arquitectura y comandos clave para orientar a futuras instancias de Claude Code.

---

## Respuesta 1 — Resumen

Se creó el archivo [CLAUDE.md](../CLAUDE.md) con los siguientes contenidos:

- **Descripción del proyecto:** LTI Talent Tracking System, full-stack con React (CRA) + Express/TypeScript + Prisma/PostgreSQL. Se indicó que el fork es un workspace de curso orientado a añadir tests E2E con Cypress (la dependencia existe en `frontend/package.json` pero aún no hay carpeta `cypress/` ni configuración).

- **Comandos esenciales:** Docker Compose para la base de datos, comandos de Prisma (`generate`, `migrate dev`, seed), `npm run dev` del backend (ts-node-dev), `npm start` / `npm test` de ambos lados, y cómo correr un solo test con Jest.

- **Arquitectura del backend:** Flujo DDD estricto `routes → controllers → services → domain models → Prisma`. Se documentó el middleware que inyecta `req.prisma`, el montaje de rutas en `index.ts`, y que los modelos de dominio son entidades ricas (no anémicas).

- **Arquitectura del frontend:** Enrutado con react-router en `App.js`, componentes en `src/components/`, llamadas API en `src/services/candidateService.js` usando axios contra `localhost:3010`.

- **Modelo de datos:** Dominio de recruiting centrado en `Candidate` → `Application` → `Position` con `InterviewFlow` / `InterviewStep` e `Interview`.

- **Gotchas importantes:**
  - `schema.prisma` hardcodea la URL de conexión en lugar de leer `DATABASE_URL`.
  - El script `npm test` del frontend referencia un `jest.config.js` que no existe todavía.
  - Las URLs del frontend a la API están hardcodeadas a `localhost:3010`.

---

## Prompt 2

**Texto:** "Ajustá el contexto indicando que se utiliza Cypress para los test e2e."

**Intención:** Corregir el `CLAUDE.md` para que refleje que Cypress ya es el framework de E2E establecido (no algo pendiente de scaffoldear).

---

## Respuesta 2 — Resumen

Se actualizó [CLAUDE.md](../CLAUDE.md) en dos puntos:

- **Descripción del proyecto:** Se reemplazó la redacción tentativa ("meant to be scaffolded") por una afirmación directa: Cypress es el framework de E2E usado, con el frontend en el puerto 3000 y el backend en el 3010.

- **Comandos del frontend:** Se agregaron los tres comandos principales de Cypress:
  - `npx cypress open` — runner interactivo.
  - `npx cypress run` — modo headless para CI.
  - `npx cypress run --spec "cypress/e2e/my-test.cy.js"` — spec individual.
  - Nota: requiere ambos servidores corriendo antes de ejecutar los tests.

---

## Prompt 3

**Texto:** "Dado los siguientes casos de prueba para la carga de la Página de Position: [lista de 3 casos]. Reescribilos con el formato Given/When/Then. Retorna solo el texto, NO GENERES LAS PRUEBAS."

**Intención:** Reformular tres casos de prueba descriptivos en el formato BDD estándar Given/When/Then, sin generar código todavía.

---

## Respuesta 3 — Resumen

Se reformularon los tres casos en Given/When/Then:

- **Caso 1 (título):** Given navegando a `/positions/:id`, When la página carga, Then el elemento `position-title` muestra el nombre correcto.
- **Caso 2 (columnas):** Given navegando a `/positions/:id`, When la página carga, Then aparece una columna por cada fase del proceso con su nombre.
- **Caso 3 (candidatos):** Given navegando a `/positions/:id` con candidatos en distintas fases, When la página carga, Then cada tarjeta aparece dentro de la columna correspondiente a su fase actual.

---

## Prompt 4

**Comando:** `/opsx:propose`

**Texto:** "Con la respuesta del último prompt desarrollar los test e2e para los casos de prueba descriptos. Utilizar la skill `cypress-author` teniendo en cuenta estas premisas: usar `getByRole`, `getByLabel` y `getByTestId` (no selectores CSS frágiles); generar, ejecutar y arreglar los tests hasta que pasen tres veces seguidas sin flakiness."

**Intención:** Crear el change de OpenSpec con todos sus artefactos (proposal, design, specs, tasks) para luego implementar los tests E2E.

---

## Respuesta 4 — Resumen

Se creó el change `e2e-position-page-tests` con los cuatro artefactos del schema `spec-driven`:

- **[proposal.md](../openspec/changes/archive/2026-06-01-e2e-position-page-tests/proposal.md):** Motivación: la página `/positions/:id` carece de cobertura E2E; riesgo de regresiones silenciosas. Capabilidad nueva: `position-page-e2e`.

- **[design.md](../openspec/changes/archive/2026-06-01-e2e-position-page-tests/design.md):** Decisiones técnicas: añadir `data-testid` mínimos a tres componentes (`PositionDetails`, `StageColumn`, `CandidateCard`); interceptar los dos fetch con `cy.intercept()` y fixtures JSON; validar estabilidad con 3 runs consecutivos.

- **[specs/position-page-e2e/spec.md](../openspec/changes/archive/2026-06-01-e2e-position-page-tests/specs/position-page-e2e/spec.md):** Tres requisitos con escenarios SHALL/WHEN/THEN: título visible, columnas por fase, candidatos en columna correcta.

- **[tasks.md](../openspec/changes/archive/2026-06-01-e2e-position-page-tests/tasks.md):** 12 tareas en 4 grupos: atributos `data-testid` → fixtures → spec Cypress → validación de estabilidad.

---

## Prompt 5

**Comando:** `/opsx:apply`

**Texto:** *(sin texto adicional)*

**Intención:** Implementar las 12 tareas del change: modificar componentes React, crear fixtures, escribir el spec de Cypress y ejecutarlo tres veces para validar estabilidad.

---

## Respuesta 5 — Resumen

Se implementaron las 12 tareas. Incidencias de entorno resueltas durante el proceso:

- **Atributos `data-testid` añadidos:**
  - `data-testid="position-title"` en el `<h2>` de [PositionDetails.js](../frontend/src/components/PositionDetails.js).
  - `data-testid="stage-column-{title}"` en el `<Card>` de [StageColumn.js](../frontend/src/components/StageColumn.js).
  - `data-testid="candidate-card-{id}"` en el `<Card>` de [CandidateCard.js](../frontend/src/components/CandidateCard.js).

- **Fixtures creados:**
  - [cypress/fixtures/interview-flow.json](../frontend/cypress/fixtures/interview-flow.json): posición "Senior Frontend Developer" con 3 pasos (CV Review, Phone Screen, Technical Interview).
  - [cypress/fixtures/candidates.json](../frontend/cypress/fixtures/candidates.json): 3 candidatos en columnas distintas.

- **Spec creado:** [cypress/e2e/position-page.cy.js](../frontend/cypress/e2e/position-page.cy.js) con los 3 tests Given/When/Then usando `cy.intercept()` para ambos endpoints.

- **Problemas de entorno encontrados y resueltos:**
  1. Node.js activo en la shell era v12; la CLI de openspec y Cypress requieren v14+. Se usó la ruta absoluta a Node v24.
  2. Cypress 15.16.0 (Electron 37) lanzaba SIGILL en WSL2 por instrucciones CPU no disponibles. Se downgradeó a Cypress 13.17.0.
  3. La variable `ELECTRON_RUN_AS_NODE=1`, inyectada por VS Code vía WSLENV, hacía que el binario Electron se comportara como Node.js puro y rechazara todos los flags de Chromium. Se limpió la variable antes de ejecutar Cypress.
  4. Cypress requiere pantalla para el smoke test de verificación en WSL2. Se envolvió la ejecución con `xvfb-run`.

- **Resultado de estabilidad:** 3 runs consecutivos, 3/3 tests pasando en cada uno, sin flakiness.

---

## Prompt 6

**Comando:** `/opsx:archive`

**Texto:** *(sin texto adicional)*

**Intención:** Sincronizar el delta spec al directorio principal de specs y mover el change al archivo histórico.

---

## Respuesta 6 — Resumen

- **Spec sincronizado:** [openspec/specs/position-page-e2e/spec.md](../openspec/specs/position-page-e2e/spec.md) creado copiando el delta spec del change.
- **Change archivado:** movido a [openspec/changes/archive/2026-06-01-e2e-position-page-tests/](../openspec/changes/archive/2026-06-01-e2e-position-page-tests/).
- Todos los artefactos completos, todas las tareas completas (12/12).

---

## Prompt 7

**Texto:** "Dado los siguientes casos de prueba para en la página de Position y el cambio de Fase de un Candidato: [lista de 3 casos sobre drag-and-drop]. Reescribilos con el formato Given/When/Then. Retorna solo el texto, NO GENERES LAS PRUEBAS."

**Intención:** Reformular tres casos de prueba de arrastre de tarjetas (drag-and-drop entre columnas del kanban) en formato BDD Given/When/Then, sin generar código.

---

## Respuesta 7 — Resumen

Se reformularon los tres casos en Given/When/Then:

- **Caso 1 (arrastre visual):** Given en `/positions/:id` con candidatos y fases visibles, When se arrastra la tarjeta a otra columna, Then la tarjeta aparece en la columna destino.
- **Caso 2 (desaparición del origen):** Given que acaba de completarse un drag, When se observan ambas columnas, Then la tarjeta ya no existe en la columna de origen.
- **Caso 3 (actualización de backend):** Given candidato en una fase, When se arrastra a otra columna, Then se emite `PUT /candidate/:id` con el nuevo `currentInterviewStep` y el servidor responde 200.

---

## Prompt 8

**Comando:** `/opsx:propose`

**Texto:** "Con la respuesta del último prompt desarrollar los test e2e para los casos de prueba descriptos. Utilizar la skill `cypress-author` teniendo en cuenta estas premisas: Pedir explícitamente queries accesibles sobre selectores CSS frágiles — usar `getByRole`, `getByLabel` y `getByTestId`. No usar selectores de clase ni IDs auto-generados. Pedir verificación de estabilidad: generar los tests, ejecutarlos y arreglarlos hasta que pasen tres veces seguidas sin flakiness."

**Intención:** Crear el change de OpenSpec con todos sus artefactos para implementar tests E2E del drag-and-drop de candidatos entre columnas de fase.

---

## Respuesta 8 — Resumen

Se creó el change `e2e-position-candidate-drag-drop` con los cuatro artefactos del schema `spec-driven`:

- **[proposal.md](../openspec/changes/archive/2026-06-01-e2e-position-candidate-drag-drop/proposal.md):** Motivación: el tablero kanban carece de cobertura E2E para el drag-and-drop. Capabilidades: nueva `candidate-drag-drop-phase-change`, modificada `position-page-e2e` (añadir `data-testid` en zona droppable).

- **[design.md](../openspec/changes/archive/2026-06-01-e2e-position-candidate-drag-drop/design.md):** Decisión de usar `@4tw/cypress-drag-drop` (descartando `cypress-real-events` por portabilidad en CI); estrategia de intercepción de red con `cy.intercept()` y fixtures existentes; riesgos de timing con `react-beautiful-dnd`.

- **[specs/](../openspec/changes/archive/2026-06-01-e2e-position-candidate-drag-drop/specs/):** Dos delta specs: `candidate-drag-drop-phase-change` (4 escenarios SHALL) y `position-page-e2e` (1 requisito nuevo: `data-testid="stage-drop-zone-{title}"` en `Card.Body`).

- **[tasks.md](../openspec/changes/archive/2026-06-01-e2e-position-candidate-drag-drop/tasks.md):** 14 tareas en 5 grupos: setup del plugin → componente → fixtures → spec Cypress → 3 runs de estabilidad.

---

## Prompt 9

**Comando:** `/opsx:apply`

**Texto:** *(sin texto adicional)*

**Intención:** Implementar las 14 tareas del change: instalar el plugin, modificar `StageColumn`, crear fixtures, escribir el spec con los 3 tests Given/When/Then y ejecutarlo tres veces consecutivas sin fallos.

---

## Respuesta 9 — Resumen

Se implementaron las 14 tareas. Problemas encontrados y resueltos en el proceso:

- **Cambios en componentes y configuración:**
  - `@4tw/cypress-drag-drop` instalado como devDependency en `frontend/`.
  - [cypress/support/e2e.js](../frontend/cypress/support/e2e.js) creado con el import del plugin.
  - [cypress.config.js](../frontend/cypress.config.js) actualizado: `supportFile: false` → `'cypress/support/e2e.js'`.
  - `data-testid="stage-drop-zone-{stage.title}"` añadido al `Card.Body` de [StageColumn.js](../frontend/src/components/StageColumn.js).

- **Fixtures reutilizados:** `interview-flow.json` y `candidates.json` ya existían de la sesión anterior con datos adecuados (Alice García en CV Review, applicationId 101; stages con IDs 1/2/3).

- **Spec creado:** [cypress/e2e/candidate-drag-drop.cy.js](../frontend/cypress/e2e/candidate-drag-drop.cy.js) con 3 tests Given/When/Then usando `cy.intercept()` para todos los endpoints (GET interviewFlow, GET candidates, PUT candidates).

- **Problemas técnicos resueltos:**
  1. `ELECTRON_RUN_AS_NODE=1` en el entorno WSL2 (mismo que sesión anterior): se limpió antes de ejecutar Cypress.
  2. Cypress necesitaba `xvfb-run` para el smoke test de verificación.
  3. **`@4tw/cypress-drag-drop` no activa `react-beautiful-dnd`:** el plugin despacha eventos de ratón sintéticos que rbd no procesa porque su sensor de ratón escucha en `window`. Se descartó y se adoptó la estrategia de teclado de rbd.
  4. **`Tab` no navega entre droppables en rbd v13:** inspeccionando el fuente de rbd se encontró que `Tab` solo llama `event.preventDefault()`. La tecla correcta para moverse entre columnas es `ArrowRight` (keyCode 39), que llama `actions.moveRight()`.
  5. **Aislamiento entre tests:** con el orden original (tests visuales primero, PUT último), el tercer test fallaba con `stages[destination.droppableId]` undefined. Reordenando los tests (PUT primero) se eliminó la interferencia y los 3 tests pasaron de forma estable.

- **Resultado de estabilidad:** 3 runs consecutivos, 3/3 tests pasando en cada uno, sin flakiness.

---

## Prompt 10

**Comando:** `/opsx:archive`

**Texto:** *(sin texto adicional)*

**Intención:** Sincronizar los dos delta specs al directorio principal de specs y mover el change al archivo histórico.

---

## Respuesta 10 — Resumen

- **Specs sincronizados:**
  - **Creado** [openspec/specs/candidate-drag-drop-phase-change/spec.md](../openspec/specs/candidate-drag-drop-phase-change/spec.md) con los 2 requisitos y 4 escenarios del nuevo capability.
  - **Actualizado** [openspec/specs/position-page-e2e/spec.md](../openspec/specs/position-page-e2e/spec.md) con el requisito `stage-drop-zone` añadido al spec existente (3 requisitos previos sin modificar).
- **Change archivado:** movido a [openspec/changes/archive/2026-06-01-e2e-position-candidate-drag-drop/](../openspec/changes/archive/2026-06-01-e2e-position-candidate-drag-drop/).
- Todos los artefactos completos, todas las tareas completas (14/14).
