Cypress.Commands.add('assertPath', (path) => {
  cy.location('pathname').should('eq', path);
});