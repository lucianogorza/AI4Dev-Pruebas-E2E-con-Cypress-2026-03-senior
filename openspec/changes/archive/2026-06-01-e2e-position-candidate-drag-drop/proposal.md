## Why

La suite E2E de la página `/positions/:id` cubre carga inicial (título, columnas, candidatos), pero no verifica la funcionalidad core del tablero kanban: que arrastrar una tarjeta de candidato entre columnas actualice su fase tanto en la UI como en el backend. Sin estos tests, un fallo en el drag-and-drop o en la llamada `PUT /candidate/:id` pasaría desapercibido.

## What Changes

- Nuevos tests E2E Cypress que simulan el arrastre de tarjetas de candidato entre columnas de fase en `/positions/:id`.
- Verificación visual de que la tarjeta aparece en la columna de destino y desaparece de la de origen.
- Verificación de integración: la llamada `PUT /candidate/:id` se emite con el `currentInterviewStep` correcto y recibe respuesta 200.
- Todos los selectores usan atributos `data-testid` accesibles (sin clases CSS ni IDs auto-generados).
- Los tests deben ser estables: se valida que pasen tres veces consecutivas sin flakiness antes de considerarlos aceptados.

## Capabilities

### New Capabilities

- `candidate-drag-drop-phase-change`: Tests E2E que cubren el ciclo completo de arrastrar una tarjeta de candidato de una fase a otra, verificando la actualización visual y la llamada al backend.

### Modified Capabilities

- `position-page-e2e`: Se añaden `data-testid` adicionales al componente `CandidateCard` y `StageColumn` del frontend para soportar los selectores de los nuevos tests de drag-and-drop.

## Impact

- **Frontend**: `frontend/src/components/CandidateCard.js` y `frontend/src/components/StageColumn.js` pueden necesitar atributos `data-testid` en los handles de drag-and-drop.
- **Cypress spec**: Nuevo archivo `frontend/cypress/e2e/candidate-drag-drop.cy.js`.
- **Backend**: Sin cambios funcionales; el endpoint `PUT /candidate/:id` ya existe y se verifica mediante intercepción de red en los tests.
- **Dependencias**: `cypress-real-events` o `@4tw/cypress-drag-drop` pueden ser necesarios si `cy.drag()` nativo no es suficiente para el motor drag-and-drop (`react-beautiful-dnd`).
