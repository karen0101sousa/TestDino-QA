import BasePage from "./BasePage";

export default class CatalogPage extends BasePage {
  constructor() {
    super("/products");
  }

  get searchInput() {
    return cy.get('[data-testid="all-products-search-input"]');
  }

  get filtersToggle() {
    return cy.get('[data-testid="all-products-filter-text"]');
  }
  get maxPriceInput() {
    return cy.get('[data-testid="all-products-price-range-input-1"]');
  }
  get productNames() {
    return cy.get('[data-testid="all-products-header"]');
  }
  get productPrices() {
    return cy.get('[data-testid="all-products-price"]');
  }
  get cartButtons() {
    return cy.get('[data-testid="all-products-cart-button"]');
  }
  get noProductsTitle() {
    return cy.get('[data-testid="all-products-no-products-found-title"]');
  }

  search(term) {
    if (term) this.searchInput.type(term);
    return this;
  }

  openFilters() {
    this.filtersToggle.click();
    return this;
  }

  setMaxPrice(value) {
    this.maxPriceInput.then(($input) => {
      const input = $input[0];
      const win = input.ownerDocument.defaultView;
      const nativeSetter = Object.getOwnPropertyDescriptor(
        win.HTMLInputElement.prototype,
        "value",
      ).set;
      nativeSetter.call(input, value);
      input.dispatchEvent(new win.Event("input", { bubbles: true }));
      input.dispatchEvent(new win.Event("change", { bubbles: true }));
    });
    return this;
  }

  openProduct(name) {
    cy.contains('[data-testid="all-products-header"]', name).click();
    return this;
  }

  addFirstProductToCart() {
    this.cartButtons.first().click();
    return this;
  }
}
