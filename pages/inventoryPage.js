class InventoryPage {
  constructor(page) {
    this.page = page;
    this.products = page.locator('.inventory_item');
    this.cartLink = page.locator('.shopping_cart_link');
  }

  async addProductToCart(productId) {
    await this.page.locator(`#add-to-cart-${productId}`).click();
  }

  async getProductCount() {
    return await this.products.count();
  }

  async goToCart() {
    await this.cartLink.click();
  }
}

module.exports = { InventoryPage };