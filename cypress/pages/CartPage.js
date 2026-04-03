class CartPage {
  static cartBadge = '.shopping_cart_badge';
  static cartButton = '[data-test="shopping-cart-link"]';
  static cartItem = '.cart_item';
  static continueShoppingButton = '[data-test="continue-shopping"]';
  static checkoutButton = '[data-test="checkout"]';

  static removeButton(productName) {
    return `[data-test="remove-${productName}"]`;
  }

  openCart() {
    cy.get(CartPage.cartButton).click();
  }

  getCartBadge() {
    return cy.get(CartPage.cartBadge);
  }

  getCartItem(productName) {
    return cy.contains(CartPage.cartItem, productName);
  }

  removeProduct(productName) {
    cy.get(CartPage.removeButton(productName)).click();
  }

  clickContinueShopping() {
    cy.get(CartPage.continueShoppingButton).click();
  }

  clickCheckout() {
    cy.get(CartPage.checkoutButton).click();
  }
}

module.exports = new CartPage();