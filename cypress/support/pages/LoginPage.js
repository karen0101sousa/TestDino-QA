import BasePage from "./BasePage";

export default class LoginPage extends BasePage {
  constructor() {
    super("/login");
  }

  get emailInput() {
    return cy.get('[data-testid="login-email-input"]');
  }
  get passwordInput() {
    return cy.get('[data-testid="login-password-input"]');
  }
  get submitButton() {
    return cy.get('[data-testid="login-submit-button"]');
  }

  fillForm({ email, password }) {
    if (email) this.emailInput.type(email);
    if (password) this.passwordInput.type(password);
    return this;
  }

  submit() {
    this.submitButton.click();
    return this;
  }

  login(user) {
    return this.fillForm(user).submit();
  }
}
