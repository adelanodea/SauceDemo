const inventoryPage = require('../pages/InventoryPage');
const cartPage = require('../pages/CartPage');
const checkoutStepOnePage = require('../pages/CheckoutStepOnePage');
const checkoutStepTwoPage = require('../pages/CheckoutStepTwoPage');
const completePage = require('../pages/CheckoutCompletePage');
const loginPage = require('../pages/LoginPage');
const { CHECKOUT_USER } = require('../constants/userData');

const productName = 'sauce-labs-backpack';

describe('Checkout Complete Page', () => {

    beforeEach(() => {
        loginPage.login(Cypress.env('username'), Cypress.env('password'));
        cy.assertPath('/inventory.html');

        inventoryPage.addProduct(productName);

        cartPage.openCart();
        cartPage.clickCheckout();

        checkoutStepOnePage.fillMandatoryFields(CHECKOUT_USER);

        checkoutStepOnePage.clickContinue();
        cy.assertPath('/checkout-step-two.html');

        checkoutStepTwoPage.clickFinish();
        cy.assertPath('/checkout-complete.html');
    });

    it('should display thank you messages', () => {
        completePage.getThankYouHeader()
            .should('have.text', 'Thank you for your order!');

        completePage.getThankYouText()
            .should('contain', 'Your order has been dispatched');
    });

    it('should go to inventory page when clicking Back Home', () => {
        completePage.clickBackHome();
        cy.assertPath('/inventory.html');
    });

    it('should show empty cart and navigate to empty cart page', () => {
        completePage.getCartBadge().should('not.exist');

        completePage.clickCartIcon();
        cy.assertPath('/cart.html');

        cy.get('.cart_item').should('not.exist');
    });

});