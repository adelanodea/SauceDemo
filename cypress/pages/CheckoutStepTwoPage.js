class CheckoutOverviewPage {
  static productNameLink = '.inventory_item_name';
  static cartButton = '[data-test="shopping-cart-link"]';
  static cancelButton = '[data-test="cancel"]';
  static finishButton = '[data-test="finish"]';

  clickProductName() {
    cy.get(CheckoutOverviewPage.productNameLink).first().click();
  }

  clickCartIcon() {
    cy.get(CheckoutOverviewPage.cartButton).click();
  }

  clickCancel() {
    cy.get(CheckoutOverviewPage.cancelButton).click();
  }

  clickFinish() {
    cy.get(CheckoutOverviewPage.finishButton).click();
  }
}

module.exports = new CheckoutOverviewPage();