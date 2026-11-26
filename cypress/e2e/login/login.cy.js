import LoginPage from "../../support/pages/LoginPage";
import toast from "../../support/pages/components/Toast";
import { uniqueEmail } from "../../support/utils/dataFactory";
import AccountPage from "../../support/pages/AccountPage";

describe("Login", () => {
  const loginPage = new LoginPage();
  const accountPage = new AccountPage();
  let users;
  let messages;

  before(() => {
    cy.fixture("users").then((data) => {
      users = data;
    });
    cy.fixture("messages").then((data) => {
      messages = data;
    });
  });

  const buildUser = () => ({ ...users.validUser, email: uniqueEmail() });

  beforeEach(() => {
    loginPage.visit();
  });

  it("LOG-01: Deve logar com credenciais válidas", () => {
    const user = buildUser();
    cy.createUser(user);

    loginPage.login(user);

    toast.shouldContain(messages.login.success);
    cy.location("pathname").should("eq", "/checkout");
  });

  it("LOG-02: Não deve logar com senha incorreta", () => {
    const user = buildUser();
    cy.createUser(user);

    loginPage.login({ email: user.email, password: `${user.password}x` });

    toast.shouldContain(messages.login.invalidCredentials);
    cy.location("pathname").should("eq", "/login");
  });

  it("LOG-03: Não deve logar com e-mail não cadastrado", () => {
    loginPage.login({
      email: uniqueEmail("naoexiste"),
      password: users.validUser.password,
    });

    toast.shouldContain(messages.login.invalidCredentials);
    cy.location("pathname").should("eq", "/login");
  });

  it("LOG-04: deve fazer logout", () => {
    const user = buildUser();
    cy.createUser(user);

    loginPage.login(user);
    toast.shouldContain(messages.login.success);

    accountPage.visit();
    accountPage.menuItem("My Profile").should("be.visible");
    accountPage.logout();

    toast.shouldContain(messages.logout.success);
  });

  it("LOG-05 [BUG]: Acessar /account direto deve carregar a página e redirecionar ao login", () => {
    accountPage.visit();

    cy.location("pathname").should("eq", "/login");
  });
});
