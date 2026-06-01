## ADDED Requirements

### Requirement: Zona de drop identificable en cada columna
El componente `StageColumn` SHALL exponer un atributo `data-testid="stage-drop-zone-{stage.title}"` en el elemento `Card.Body` que actúa como zona droppable de `react-beautiful-dnd`, de modo que los tests puedan referenciarlo sin usar selectores de clase CSS.

#### Scenario: data-testid presente en zona droppable tras carga de página
- **WHEN** el usuario navega a `/positions/1` y la API devuelve N pasos de entrevista
- **THEN** existen exactamente N elementos con `data-testid` del patrón `stage-drop-zone-{nombre del paso}`, uno por columna
