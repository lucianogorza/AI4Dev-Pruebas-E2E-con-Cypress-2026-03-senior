## ADDED Requirements

### Requirement: Arrastre de tarjeta de candidato entre columnas
El sistema SHALL permitir al usuario arrastrar una tarjeta de candidato desde una columna de fase (origen) y soltarla en otra columna de fase (destino) en la página `/positions/:id`, usando el mecanismo `react-beautiful-dnd`.

#### Scenario: Tarjeta se mueve visualmente a la columna de destino
- **WHEN** el usuario arrastra `[data-testid="candidate-card-{candidateId}"]` desde `[data-testid="stage-drop-zone-{origenTitle}"]` hasta `[data-testid="stage-drop-zone-{destinoTitle}"]`
- **THEN** el elemento `[data-testid="candidate-card-{candidateId}"]` existe dentro del contenedor `[data-testid="stage-column-{destinoTitle}"]`

#### Scenario: Tarjeta desaparece de la columna de origen
- **WHEN** la tarjeta del candidato ha sido arrastrada exitosamente a la columna de destino
- **THEN** el contenedor `[data-testid="stage-column-{origenTitle}"]` no contiene ningún elemento con `data-testid="candidate-card-{candidateId}"`

### Requirement: Actualización de fase en el backend tras el drag-and-drop
Tras completar el arrastre, el sistema SHALL emitir una petición `PUT /candidates/:candidateId` al backend con el `applicationId` del candidato y el `currentInterviewStep` numérico correspondiente al ID del paso de entrevista de la columna de destino.

#### Scenario: PUT /candidates/:id llamado con payload correcto
- **WHEN** el usuario arrastra una tarjeta de candidato (con `applicationId = A`) a la columna cuyo paso de entrevista tiene `id = S`
- **THEN** se emite exactamente una petición `PUT /candidates/{candidateId}` con body `{ "applicationId": A, "currentInterviewStep": S }` y el servidor responde con HTTP 200

#### Scenario: Verificación de ausencia de llamada al backend si no hay destino válido
- **WHEN** el usuario inicia un arrastre pero lo cancela sin soltar en una columna destino válida
- **THEN** no se emite ninguna petición `PUT /candidates/{candidateId}`
