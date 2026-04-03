class CheckoutPage {
  static firstNameInput = '[data-test="firstName"]';
  static lastNameInput = '[data-test="lastName"]';
  static postalCodeInput = '[data-test="postalCode"]';
  static continueButton = '[data-test="continue"]';
  static cancelButton = '[data-test="cancel"]';
  static cartButton = '[data-test="shopping-cart-link"]';
  static errorMessage = '[data-test="error"]';

  fillMandatoryFields({ firstName, lastName, postalCode }) {
    if (firstName !== undefined) cy.get(CheckoutPage.firstNameInput).type(firstName);
    if (lastName !== undefined) cy.get(CheckoutPage.lastNameInput).type(lastName);
    if (postalCode !== undefined) cy.get(CheckoutPage.postalCodeInput).type(postalCode);
  }

  clickContinue() {
    cy.get(CheckoutPage.continueButton).click();
  }

  clickCancel() {
    cy.get(CheckoutPage.cancelButton).click();
  }

  clickCartIcon() {
    cy.get(CheckoutPage.cartButton).click();
  }

  getErrorMessage(){
    return cy.get(CheckoutPage.errorMessage);
  }
}

module.exports = new CheckoutPage();