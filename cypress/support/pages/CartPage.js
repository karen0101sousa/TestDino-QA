import BasePage from "./BasePage";

export default class CartPage extends BasePage {
  constructor() {
    super("/cart");
  }

  get increaseButton() {
    return cy.get('[data-testid="cart-increment-button"]');
  }
  get decreaseButton() {
    return cy.get('[data-testid="cart-decrement-button"]');
  }
  get quantityValue() {
    return cy.get('[data-testid="cart-quantity"]');
  }

  get removeButton() {
    return cy.get('[data-testid="cart-delete-button"]');
  }

  item(text) {
    return cy.contains(text);
  }

  increaseQuantity(times = 1) {
    Cypress._.times(times, () => this.increaseButton.click());
    return this;
  }

  decreaseQuantity(times = 1) {
    Cypress._.times(times, () => this.decreaseButton.click());
    return this;
  }

  remove() {
    this.removeButton.click();
    return this;
  }
}
