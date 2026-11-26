class Header {
  get allProductsMenu() {
    return cy.get('[data-testid="header-menu-all-products"]');
  }

  goToAllProducts() {
    this.allProductsMenu.click();
    return this;
  }
}

export default new Header();
