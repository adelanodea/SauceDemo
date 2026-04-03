class InventoryPage {
  static burgerMenuButton = '#react-burger-menu-btn';
  static logoutSidebarLink = '#logout_sidebar_link';
  static productLink = '.inventory_item_name';

  static addToCartButton(productName) {
    return `[data-test="add-to-cart-${productName}"]`;
  }

  static removeButton(productName) {
    return `[data-test="remove-${productName}"]`;
  }

  clickLogout() {
    cy.get(InventoryPage.burgerMenuButton).click();
    cy.get(InventoryPage.logoutSidebarLink).click();
  }

  addProduct(productName) {
    cy.get(InventoryPage.addToCartButton(productName)).click();
  }

  removeProduct(productName) {
    cy.get(InventoryPage.removeButton(productName)).click();
  }

  openProduct(productName) {
    cy.contains(InventoryPage.productLink, productName).click();
  }
}

module.exports = new InventoryPage();