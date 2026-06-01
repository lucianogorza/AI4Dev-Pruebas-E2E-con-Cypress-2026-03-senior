## 1. Preparación del entorno Cypress

- [x] 1.1 Instalar `@4tw/cypress-drag-drop` en `frontend/` (`npm install --save-dev @4tw/cypress-drag-drop`)
- [x] 1.2 Crear o actualizar `frontend/cypress/support/e2e.js` para importar `@4tw/cypress-drag-drop` (`import '@4tw/cypress-drag-drop'`)
- [x] 1.3 Actualizar `cypress.config.js` para referenciar el support file (`supportFile: 'cypress/support/e2e.js'`)

## 2. Actualización del componente StageColumn

- [x] 2.1 Añadir `data-testid={`stage-drop-zone-${stage.title}`}` al elemento `Card.Body` en `frontend/src/components/StageColumn.js`

## 3. Fixtures de red

- [x] 3.1 Crear `frontend/cypress/fixtures/interviewFlow.json` con una posición que tenga 3 etapas (e.g. "CV Review", "Technical Interview", "Offer") y sus IDs numéricos
- [x] 3.2 Crear `frontend/cypress/fixtures/candidates.json` con al menos un candidato en la primera etapa ("CV Review"), incluyendo `candidateId`, `applicationId`, `fullName`, `averageScore` y `currentInterviewStep`

## 4. Spec de drag-and-drop

- [x] 4.1 Crear `frontend/cypress/e2e/candidate-drag-drop.cy.js` con los tres casos de prueba en formato Given/When/Then:
  - Caso 1: la tarjeta aparece en la columna destino tras el drag
  - Caso 2: la tarjeta desaparece de la columna origen tras el drag
  - Caso 3: `PUT /candidates/:id` es llamado con `applicationId` y `currentInterviewStep` correctos (HTTP 200)
- [x] 4.2 Usar `cy.intercept()` para todos los endpoints (`GET interviewFlow`, `GET candidates`, `PUT candidates`) con alias nombrados
- [x] 4.3 Implementar el drag usando `cy.drag()` de `@4tw/cypress-drag-drop` con el selector `[data-testid="candidate-card-{id}"]` sobre el destino `[data-testid="stage-drop-zone-{title}"]`
- [x] 4.4 Añadir `cy.wait('@putCandidate')` antes de la aserción del backend y verificar el request body

## 5. Verificación de estabilidad

- [x] 5.1 Ejecutar el spec completo una primera vez: `npx cypress run --spec "cypress/e2e/candidate-drag-drop.cy.js"` (con ambos servidores activos o en modo intercept-only)
- [x] 5.2 Corregir cualquier fallo o flakiness detectado (timing, selectores, orden de waits)
- [x] 5.3 Ejecutar el spec una segunda vez y confirmar que todos los tests pasan
- [x] 5.4 Ejecutar el spec una tercera vez y confirmar que todos los tests pasan — el spec se considera estable
