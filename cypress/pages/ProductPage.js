class ProductPage {
  static addToCartButton = '[data-test="add-to-cart"]';
  static removeButton = '[data-test="remove"]';

  addProduct() {
    cy.get(ProductPage.addToCartButton).click();
  }

  removeProduct() {
    cy.get(ProductPage.removeButton).click();
  }
}

module.exports = new ProductPage();
