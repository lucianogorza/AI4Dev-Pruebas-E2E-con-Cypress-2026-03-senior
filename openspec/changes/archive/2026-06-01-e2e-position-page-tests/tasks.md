## 1. Añadir atributos data-testid a los componentes

- [x] 1.1 En `frontend/src/components/PositionDetails.js`, añadir `data-testid="position-title"` al elemento `<h2>` que muestra `positionName`
- [x] 1.2 En `frontend/src/components/StageColumn.js`, añadir `data-testid={`stage-column-${stage.title}`}` al `<Card>` contenedor
- [x] 1.3 En `frontend/src/components/CandidateCard.js`, añadir `data-testid={`candidate-card-${candidate.id}`}` al `<Card>` externo

## 2. Crear fixtures de Cypress

- [x] 2.1 Crear `frontend/cypress/fixtures/interview-flow.json` con una posición de ejemplo que tenga al menos 3 pasos (p.ej. "CV Review", "Phone Screen", "Technical Interview")
- [x] 2.2 Crear `frontend/cypress/fixtures/candidates.json` con al menos 2 candidatos asignados a distintos pasos del fixture anterior

## 3. Crear el spec file de Cypress

- [x] 3.1 Crear `frontend/cypress/e2e/position-page.cy.js` con los tres tests E2E usando `cy.intercept()` para los dos endpoints (`/positions/1/interviewFlow` y `/positions/1/candidates`)
- [x] 3.2 Test 1 — verificar que `[data-testid="position-title"]` contiene el nombre de la posición del fixture
- [x] 3.3 Test 2 — verificar que se renderizan exactamente N columnas `[data-testid^="stage-column-"]`, una por paso del fixture
- [x] 3.4 Test 3 — verificar que cada candidato del fixture aparece dentro de la columna `[data-testid="stage-column-{currentInterviewStep}"]` correcta

## 4. Validar estabilidad (sin flakiness)

- [x] 4.1 Ejecutar `npx cypress run --spec "cypress/e2e/position-page.cy.js"` desde `frontend/` y confirmar que los 3 tests pasan
- [x] 4.2 Repetir la ejecución dos veces más (total 3 runs consecutivos) y confirmar que no hay fallos intermitentes
- [x] 4.3 Si algún test falla en alguna de las tres corridas, identificar la causa (race condition, selector incorrecto, timing) y corregirlo antes de volver al paso 4.1
