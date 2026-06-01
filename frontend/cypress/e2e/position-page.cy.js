describe('Position Page', () => {
  beforeEach(() => {
    cy.intercept('GET', '**/positions/1/interviewFlow', { fixture: 'interview-flow.json' }).as('getInterviewFlow');
    cy.intercept('GET', '**/positions/1/candidates', { fixture: 'candidates.json' }).as('getCandidates');
    cy.visit('/positions/1');
    cy.wait('@getInterviewFlow');
    cy.wait('@getCandidates');
  });

  it('Given que navego a /positions/1, When la página carga, Then muestra el título de la posición', () => {
    cy.get('[data-testid="position-title"]')
      .should('be.visible')
      .and('have.text', 'Senior Frontend Developer');
  });

  it('Given que navego a /positions/1, When la página carga, Then muestra una columna por cada fase del proceso', () => {
    cy.get('[data-testid^="stage-column-"]').should('have.length', 3);
    cy.get('[data-testid="stage-column-CV Review"]').should('be.visible');
    cy.get('[data-testid="stage-column-Phone Screen"]').should('be.visible');
    cy.get('[data-testid="stage-column-Technical Interview"]').should('be.visible');
  });

  it('Given que navego a /positions/1, When la página carga, Then cada candidato aparece en la columna correcta', () => {
    cy.get('[data-testid="stage-column-CV Review"]')
      .find('[data-testid="candidate-card-1"]')
      .should('be.visible')
      .and('contain.text', 'Alice García');

    cy.get('[data-testid="stage-column-Phone Screen"]')
      .find('[data-testid="candidate-card-3"]')
      .should('be.visible')
      .and('contain.text', 'Carol López');

    cy.get('[data-testid="stage-column-Technical Interview"]')
      .find('[data-testid="candidate-card-2"]')
      .should('be.visible')
      .and('contain.text', 'Bob Martínez');
  });
});
