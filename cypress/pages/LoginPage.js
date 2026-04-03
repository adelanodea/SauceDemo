class LoginPage {
  constructor({
    usernameInput = '[data-test="username"]',
    passwordInput = '[data-test="password"]',
    loginButton = '[data-test="login-button"]',
    errorMessage = '[data-test="error"]',
    errorButton = '[data-test="error-button"]',
  } = {}) {
    this.usernameInput = usernameInput;
    this.passwordInput = passwordInput;
    this.loginButton = loginButton;
    this.errorMessage = errorMessage;
    this.errorButton = errorButton;
  }

  visit() {
    cy.visit('');
    cy.get(this.usernameInput).should('be.visible');
  }

  fillUsername(username) {
    cy.get(this.usernameInput).type(username);
  }

  fillPassword(password) {
    cy.get(this.passwordInput).type(password);
  }

  submit() {
    cy.get(this.loginButton).click();
  }

  login(username, password) {
    this.visit();
    this.fillUsername(username);
    this.fillPassword(password);
    this.submit();
  }

  assertLoginError(expectedMessage) {
    cy.get(this.errorMessage).should('be.visible').and('contain', expectedMessage);
    cy.get(this.errorButton).should('be.visible');
  }
}

module.exports = new LoginPage();
