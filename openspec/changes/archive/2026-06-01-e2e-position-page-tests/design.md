## Context

La página `/positions/:id` (`PositionDetails.js`) hace dos llamadas fetch al arrancar:
1. `GET /positions/:id/interviewFlow` → devuelve el nombre de la posición y los pasos del proceso.
2. `GET /positions/:id/candidates` → devuelve los candidatos con su paso actual.

El componente renderiza un `<h2>` con el nombre de la posición y una columna (`StageColumn`) por cada paso. Cada columna tiene un `Card.Header` con el nombre del paso y una tarjeta (`CandidateCard`) por cada candidato cuyo `currentInterviewStep` coincide con ese paso.

Actualmente ningún componente tiene atributos `data-testid`, lo que hace que los selectores CSS de clase sean los únicos disponibles; esos selectores son frágiles ante refactors de UI.

## Goals / Non-Goals

**Goals:**
- Añadir `data-testid` mínimos a `PositionDetails`, `StageColumn` y `CandidateCard` para anclar los tests.
- Escribir tres tests E2E en Cypress usando `cy.get('[data-testid=...]')` y queries de rol/accesibilidad.
- Interceptar las dos llamadas fetch con `cy.intercept()` para usar datos deterministas y evitar flakiness.
- Validar que los tests pasan tres ejecuciones consecutivas sin fallos.

**Non-Goals:**
- Testear drag-and-drop.
- Testear el panel lateral `CandidateDetails`.
- Modificar la lógica de negocio o los endpoints del backend.

## Decisions

### D1 — Selectores: `data-testid` sobre clases CSS
Los componentes usan clases de Bootstrap (`Card`, `Card.Header`) que pueden cambiar con actualizaciones de la librería. Se añaden atributos `data-testid` mínimos directamente en JSX para garantizar selectores estables.

Alternativa rechazada: usar `:contains()` o `.card-header` — demasiado frágiles.

### D2 — Intercepción de red con `cy.intercept()`
Los dos endpoints de la API se interceptan con fixtures JSON para desacoplar los tests del estado de la base de datos y del backend en ejecución.

Alternativa rechazada: arrancar toda la pila (backend + DB) en cada run — añade latencia y es fuente de flakiness.

### D3 — Atributos `data-testid` mínimos requeridos

| Componente | Elemento | `data-testid` |
|---|---|---|
| `PositionDetails` | `<h2>` con el nombre | `position-title` |
| `StageColumn` | `<Card>` contenedor de la columna | `stage-column-{stage.title}` |
| `CandidateCard` | `<Card>` de la tarjeta | `candidate-card-{candidate.id}` |

## Risks / Trade-offs

- [Riesgo] Los fixtures deben mantenerse sincronizados con el contrato de la API → Mitigación: documentar el formato en los propios fixtures con comentarios.
- [Trade-off] `data-testid` añade ruido al DOM en producción → Aceptable; es una práctica estándar en Testing Library y Cypress.
