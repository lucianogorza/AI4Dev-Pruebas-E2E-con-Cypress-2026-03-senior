## ADDED Requirements

### Requirement: Título de la posición visible
La página `/positions/:id` SHALL mostrar el título de la posición en un encabezado prominente, con el texto exacto devuelto por el endpoint `GET /positions/:id/interviewFlow` en el campo `positionName`.

#### Scenario: Título correcto tras carga de página
- **WHEN** el usuario navega a `/positions/1`
- **THEN** se muestra un elemento con `data-testid="position-title"` cuyo texto coincide con el nombre de la posición devuelto por la API

### Requirement: Columnas del proceso de contratación
La página SHALL renderizar una columna por cada `interviewStep` devuelto por `GET /positions/:id/interviewFlow`, en el mismo orden, y cada columna SHALL mostrar el nombre del paso como encabezado.

#### Scenario: Columnas presentes tras carga de página
- **WHEN** el usuario navega a `/positions/1` y la API devuelve N pasos de entrevista
- **THEN** se renderizan exactamente N columnas, cada una con un elemento `data-testid` igual a `stage-column-{nombre del paso}` y con el texto del nombre del paso visible en su cabecera

### Requirement: Candidatos en la columna correcta
La página SHALL colocar cada tarjeta de candidato en la columna cuyo nombre coincide con el campo `currentInterviewStep` del candidato devuelto por `GET /positions/:id/candidates`.

#### Scenario: Candidato aparece en su columna actual
- **WHEN** el usuario navega a `/positions/1` y la API devuelve candidatos con distintos pasos actuales
- **THEN** cada candidato aparece dentro del contenedor `data-testid="stage-column-{currentInterviewStep}"` correspondiente, identificado por un elemento `data-testid="candidate-card-{candidateId}"`

### Requirement: Zona de drop identificable en cada columna
El componente `StageColumn` SHALL exponer un atributo `data-testid="stage-drop-zone-{stage.title}"` en el elemento `Card.Body` que actúa como zona droppable de `react-beautiful-dnd`, de modo que los tests puedan referenciarlo sin usar selectores de clase CSS.

#### Scenario: data-testid presente en zona droppable tras carga de página
- **WHEN** el usuario navega a `/positions/1` y la API devuelve N pasos de entrevista
- **THEN** existen exactamente N elementos con `data-testid` del patrón `stage-drop-zone-{nombre del paso}`, uno por columna
