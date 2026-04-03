const inventoryPage = require('../pages/InventoryPage');
const cartPage = require('../pages/CartPage');
const checkoutStepOnePage = require('../pages/CheckoutStepOnePage');
const checkoutStepTwoPage = require('../pages/CheckoutStepTwoPage');
const loginPage = require('../pages/LoginPage');

const productName = 'sauce-labs-backpack';

describe('Checkout Overview operations', () => {

  beforeEach(() => {
    loginPage.login(Cypress.env('username'), Cypress.env('password'));
    cy.assertPath('/inventory.html');

    inventoryPage.addProduct(productName);

    cartPage.openCart();
    cartPage.clickCheckout();

    const { CHECKOUT_USER } = require('../constants/userData');
    checkoutStepOnePage.fillMandatoryFields(CHECKOUT_USER);

    checkoutStepOnePage.clickContinue();
    cy.assertPath('/checkout-step-two.html');
  });

  it('should go to product page when clicking product name', () => {
    checkoutStepTwoPage.clickProductName();

    cy.assertPath('/inventory-item.html');
  });

  it('should go to cart page when clicking cart icon', () => {
    checkoutStepTwoPage.clickCartIcon();

    cy.assertPath('/cart.html');
  });

  it('should go to inventory page when clicking cancel', () => {
    checkoutStepTwoPage.clickCancel();

    cy.assertPath('/inventory.html');
  });

  it('should go to thank you page when clicking finish', () => {
    checkoutStepTwoPage.clickFinish();

    cy.assertPath('/checkout-complete.html');
  });

});