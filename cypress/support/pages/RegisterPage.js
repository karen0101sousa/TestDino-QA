import BasePage from "./BasePage";

export default class RegisterPage extends BasePage {
  constructor() {
    super("/signup");
  }

  get firstNameInput() {
    return cy.get('[data-testid="signup-firstname-input"]');
  }
  get lastNameInput() {
    return cy.get('[data-testid="signup-lastname-input"]');
  }
  get emailInput() {
    return cy.get('[data-testid="signup-email-input"]');
  }
  get passwordInput() {
    return cy.get('[data-testid="signup-password-input"]');
  }
  get submitButton() {
    return cy.get('[data-testid="signup-submit-button"]');
  }

  fillForm({ firstName, lastName, email, password }) {
    if (firstName) this.firstNameInput.type(firstName);
    if (lastName) this.lastNameInput.type(lastName);
    if (email) this.emailInput.type(email);
    if (password) this.passwordInput.type(password);
    return this;
  }

  submit() {
    this.submitButton.click();
    return this;
  }

  register(user) {
    return this.fillForm(user).submit();
  }
}
