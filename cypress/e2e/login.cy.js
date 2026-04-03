describe('SauceDemo Login', () => {
    const PageFactory = require('../pages/PageFactory');
    const loginPage = PageFactory.getLoginPage();

  it('should log in with valid credentials', () => {
    loginPage.visit();
    loginPage.fillUsername(Cypress.env('username'));
    loginPage.fillPassword(Cypress.env('password'));
    loginPage.submit();
    cy.assertPath('/inventory.html');
  });

  it('should not log in with invalid credentials', () => {
    loginPage.visit();
    loginPage.fillUsername('wrong_user');
    loginPage.fillPassword('wrong_pass');
    loginPage.submit();
    loginPage.assertLoginError('Epic sadface: Username and password do not match any user in this service');
  });
})
