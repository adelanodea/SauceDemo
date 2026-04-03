const inventoryPage = require('../pages/InventoryPage');
const cartPage = require('../pages/CartPage');
const checkoutStepOnePage = require('../pages/CheckoutStepOnePage');
const loginPage = require('../pages/LoginPage');

const { CHECKOUT_USER } = require('../constants/userData');
const productName = 'sauce-labs-backpack';

describe('Checkout operations', () => {

  beforeEach(() => {
    loginPage.login(Cypress.env('username'), Cypress.env('password'));
    cy.assertPath('/inventory.html');
  });

  it('should not allow continue on checkout without mandatory fields', () => {
    inventoryPage.addProduct(productName);

    cartPage.openCart();
    cartPage.clickCheckout();

    checkoutStepOnePage.clickContinue();

    checkoutStepOnePage.getErrorMessage()
      .should('be.visible')
      .and('contain', 'Error');
  });

  it('should go to cart page on cancel and to overview when continue', () => {
    inventoryPage.addProduct(productName);

    cartPage.openCart();
    cartPage.clickCheckout();

    // cancel
    checkoutStepOnePage.clickCancel();
    cy.assertPath('/cart.html');

    // back to checkout
    cartPage.clickCheckout();

    checkoutStepOnePage.fillMandatoryFields(CHECKOUT_USER);

    checkoutStepOnePage.clickContinue();
    cy.assertPath('/checkout-step-two.html');
  });

  it('should go to cart page when clicking cart icon from checkout', () => {
    inventoryPage.addProduct(productName);

    cartPage.openCart();
    cartPage.clickCheckout();

    checkoutStepOnePage.clickCartIcon();
    cy.assertPath('/cart.html');
  });
});