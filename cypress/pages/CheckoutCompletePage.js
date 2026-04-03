class CheckoutCompletePage {
  static thankYouHeader = '.complete-header';
  static thankYouText = '.complete-text';
  static backHomeButton = '[data-test="back-to-products"]';
  static cartButton = '[data-test="shopping-cart-link"]';
  static cartBadge = '.shopping_cart_badge';

  getThankYouHeader() {
    return cy.get(CheckoutCompletePage.thankYouHeader);
  }

  getThankYouText() {
    return cy.get(CheckoutCompletePage.thankYouText);
  }

  clickBackHome() {
    cy.get(CheckoutCompletePage.backHomeButton).click();
  }

  clickCartIcon() {
    cy.get(CheckoutCompletePage.cartButton).click();
  }

  getCartBadge() {
    return cy.get(CheckoutCompletePage.cartBadge);
  }
}

module.exports = new CheckoutCompletePage();