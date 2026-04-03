const inventoryPage = require('../pages/InventoryPage');
const cartPage = require('../pages/CartPage');
const checkoutStepOnePage = require('../pages/CheckoutStepOnePage');
const checkoutStepTwoPage = require('../pages/CheckoutStepTwoPage');
const completePage = require('../pages/CheckoutCompletePage');
const loginPage = require('../pages/LoginPage');

const { CHECKOUT_USER } = require('../constants/userData');
const products = [
  'sauce-labs-backpack',
  'sauce-labs-bike-light'
];

const toDisplayName = (productKey) =>
  productKey
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');

describe('Order Placement Flow - e2e', () => {

  it('should complete a full purchase flow and verify all steps', () => {

    loginPage.login(Cypress.env('username'), Cypress.env('password'));
    cy.assertPath('/inventory.html');

    cy.wrap(products).each((product) => {
      inventoryPage.addProduct(product);
    });

    cartPage.getCartBadge().should('have.text', `${products.length}`);

    cartPage.openCart();

    cy.wrap(products).each((product) => {
      cartPage.getCartItem(toDisplayName(product)).should('exist');
    });

    cartPage.clickCheckout();

    checkoutStepOnePage.fillMandatoryFields(CHECKOUT_USER);
    checkoutStepOnePage.clickContinue();

    cy.assertPath('/checkout-step-two.html');

    cy.get('.cart_item').should('have.length', products.length);

    checkoutStepTwoPage.clickFinish();
    cy.assertPath('/checkout-complete.html');

    completePage.getThankYouHeader()
      .should('have.text', 'Thank you for your order!');

    completePage.getThankYouText()
      .should('contain', 'Your order has been dispatched');

    completePage.getCartBadge().should('not.exist');

    completePage.clickBackHome();
    cy.assertPath('/inventory.html');
  });

});