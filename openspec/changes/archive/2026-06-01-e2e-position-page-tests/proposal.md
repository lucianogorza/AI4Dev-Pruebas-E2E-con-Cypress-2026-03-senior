## Why

La página de detalle de posición (`/positions/:id`) carece de cobertura E2E automatizada. Esto deja sin validar los comportamientos críticos de visualización del tablero kanban de candidatos, aumentando el riesgo de regresiones silenciosas en el flujo de reclutamiento.

## What Changes

- Se añade un nuevo spec file de Cypress E2E para la página de detalle de posición.
- Los tests verifican título, columnas del proceso y ubicación de candidatos usando selectores accesibles (`data-testid`, `role`, `aria-label`) en lugar de selectores CSS frágiles.
- Los tests se validan ejecutándose tres veces consecutivas sin flakiness antes de considerarse estables.

## Capabilities

### New Capabilities

- `position-page-e2e`: Tests E2E para la página `/positions/:id` que cubren: título de la posición, columnas del proceso de contratación y tarjetas de candidatos en la columna correcta.

### Modified Capabilities

## Impact

- Añade archivo `frontend/cypress/e2e/position-page.cy.js` (o `.cy.ts`).
- Puede requerir añadir atributos `data-testid` en los componentes React de la página de posición (`frontend/src/components/`).
- No modifica lógica de negocio ni API.
- Dependencia de ambos servidores corriendo (backend en 3010, frontend en 3000) para ejecutar los tests.
