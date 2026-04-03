
class PageFactory {
  static getLoginPage() {
    return require('../pages/LoginPage');
  }
  static getInventoryPage() {
    return require('../pages/InventoryPage');
  }
  static getCartPage() {
    return require('../pages/CartPage');
  }
  static getProductPage() {
    return require('../pages/ProductPage');
  }
  static getCheckoutStepOnePage() {
    return require('../pages/CheckoutStepOnePage');
  }
  static getCheckoutStepTwoPage() {
    return require('../pages/CheckoutStepTwoPage');
  }
  static getCheckoutCompletePage() {
    return require('../pages/CheckoutCompletePage');
  }
}

module.exports = PageFactory;
