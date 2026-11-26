import BasePage from "./BasePage";

export default class AccountPage extends BasePage {
  constructor() {
    super("/account");
  }

  menuItem(label) {
    return cy.contains('[data-testid="menu-item"]', label);
  }

  get logoutItem() {
    return this.menuItem("Log Out");
  }

  logout() {
    this.logoutItem.click();
    return this;
  }
}
