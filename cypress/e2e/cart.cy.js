const inventoryPage = require('../pages/InventoryPage');
const cartPage = require('../pages/CartPage');
const productPage = require('../pages/ProductPage');
const loginPage = require('../pages/LoginPage');

const products = [
  'sauce-labs-backpack',
  'sauce-labs-bike-light',
  'sauce-labs-bolt-t-shirt'
];

const productName = 'sauce-labs-backpack';

describe('Cart operations', () => {

  beforeEach(() => {
    loginPage.login(Cypress.env('username'), Cypress.env('password'));
    cy.assertPath('/inventory.html');
  });

  it('should increment cart badge when adding multiple products', () => {
    cy.wrap(products).each((product, idx) => {
      inventoryPage.addProduct(product);
      cartPage.getCartBadge().should('have.text', `${idx + 1}`);
    });
  });

  it('should decrement cart badge when removing products', () => {
    // add all products
    cy.wrap(products).each((product) => {
      inventoryPage.addProduct(product);
    });

    cartPage.getCartBadge().should('have.text', `${products.length}`);

    // remove all products
    cy.wrap(products).each((product) => {
      inventoryPage.removeProduct(product);
    });

    cartPage.getCartBadge().should('not.exist');
  });

  it('should open cart and remove product', () => {
    inventoryPage.addProduct(productName);

    cartPage.openCart();
    cartPage.removeProduct(productName);

    cartPage.getCartBadge().should('not.exist');
  });

  it('should verify Continue Shopping button works', () => {
    cartPage.openCart();
    cartPage.clickContinueShopping();

    cy.assertPath('/inventory.html');
  });

  it('should verify Checkout button works', () => {
    cartPage.openCart();
    cartPage.clickCheckout();

    cy.assertPath('/checkout-step-one.html');
  });

  it('should add and remove a product from inventory page', () => {
    inventoryPage.addProduct(productName);
    cartPage.getCartBadge().should('have.text', '1');

    inventoryPage.removeProduct(productName);
    cartPage.getCartBadge().should('not.exist');
  });

  it('should add and remove a product from product page', () => {
    inventoryPage.openProduct('Sauce Labs Backpack');

    productPage.addProduct(productName);
    cartPage.getCartBadge().should('have.text', '1');

    productPage.removeProduct(productName);
    cartPage.getCartBadge().should('not.exist');
  });

  it('should keep products in cart after refresh', () => {
    inventoryPage.addProduct(productName);
    cartPage.getCartBadge().should('have.text', '1');

    cy.reload();

    cartPage.getCartBadge().should('have.text', '1');

    cartPage.openCart();
    cartPage.getCartItem('Sauce Labs Backpack').should('exist');
  });

});