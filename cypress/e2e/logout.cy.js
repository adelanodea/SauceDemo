const PageFactory = require('../pages/PageFactory');
const loginPage = PageFactory.getLoginPage();
const inventoryPage = PageFactory.getInventoryPage();

describe('SauceDemo Logout', () => {
  beforeEach(() => {
    loginPage.visit();
    loginPage.fillUsername(Cypress.env('username'));
    loginPage.fillPassword(Cypress.env('password'));
    loginPage.submit();
    cy.assertPath('/inventory.html');
  });

  it('should log out successfully', () => {
    inventoryPage.clickLogout();
    cy.get(loginPage.loginButton).should('be.visible');
  });
});
