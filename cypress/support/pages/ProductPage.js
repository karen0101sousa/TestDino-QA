// Esta página não abre por URL direta (bug do site), então não estende BasePage.
// Chega-se nela clicando no produto, a partir da listagem.
export default class ProductPage {
  get addToCartButton() {
    return cy.get('[data-testid="add-to-cart-button"]');
  }

  addToCart() {
    this.addToCartButton.click();
    return this;
  }
}
