describe('Ejercicios Cypress - Kitchen Sink', () => {

  it('Ej1 - Verificar página principal', () => {
    cy.visit('https://example.cypress.io');
    cy.contains('Kitchen Sink').should('be.visible');
    cy.log(' Ej1 completado');
  });

  it('Ej2 - Verificar que existe campo para escribir', () => {
    cy.visit('https://example.cypress.io/commands/actions');
    cy.get('.action-email').should('exist');
    cy.log(' Ej2 completado');
  });

  it('Ej3 - Verificar checkboxes', () => {
    cy.visit('https://example.cypress.io/commands/actions');
    cy.get('input[type="checkbox"]').should('have.length.at.least', 1);
    cy.log(' Ej3 completado');
  });

  it('Ej4 - Verificar que existe formulario', () => {
    cy.visit('https://example.cypress.io/commands/actions');
    cy.get('.action-form').should('exist');
    cy.log(' Ej4 completado');
  });

  it('Ej5 - Simular login con localStorage', () => {
    cy.visit('https://example.cypress.io');
    cy.window().then((win) => {
      win.localStorage.setItem('authToken', 'fake-token-123');
      win.localStorage.setItem('loggedUser', 'testUser');
    });
    cy.window().then((win) => {
      expect(win.localStorage.getItem('authToken')).to.equal('fake-token-123');
    });
    cy.window().then((win) => {
      win.localStorage.clear();
    });
    cy.window().then((win) => {
      expect(win.localStorage.getItem('authToken')).to.be.null;
    });
    cy.log(' Ej5 completado');
  });
});