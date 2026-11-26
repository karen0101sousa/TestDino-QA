import LoginPage from "../../support/pages/LoginPage";
import RegisterPage from "../../support/pages/RegisterPage";
import toast from "../../support/pages/components/Toast";
import { uniqueEmail } from "../../support/utils/dataFactory";

describe("Register", () => {
  const registerPage = new RegisterPage();
  const loginPage = new LoginPage();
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
    registerPage.visit();
  });

  it("REG-01: Deve registrar com credenciais válidas", () => {
    const user = buildUser();
    registerPage.register(user);

    toast.shouldContain(messages.register.success);
    cy.location("pathname").should("eq", "/login");
  });

  it("REG-02: Não deve registrar com e-mail já cadastrado", () => {
    const user = buildUser();
    cy.createUser(user);

    registerPage.register(user);

    toast.shouldContain(messages.register.userExists);
    cy.location("pathname").should("eq", "/signup");
  });

  it("REG-03: Não deve registrar com e-mail já cadastrado em maiúsculas", () => {
    const user = buildUser();
    cy.createUser(user);

    registerPage.register({ ...user, email: user.email.toUpperCase() });

    toast.shouldContain(messages.register.userExists);
    cy.location("pathname").should("eq", "/signup");
  });

  it("REG-04: Não deve registrar com o nome vazio", () => {
    const user = buildUser();

    registerPage.register({ ...user, firstName: "" });

    toast.shouldContain(messages.register.firstNameRequired);
    cy.location("pathname").should("eq", "/signup");
  });

  it("REG-05: Não deve registrar com senha de 5 caracteres (abaixo do limite)", () => {
    const user = buildUser();

    registerPage.register({ ...user, password: users.passwords.fiveChars });

    toast.shouldContain(messages.register.passwordTooShort);
    cy.location("pathname").should("eq", "/signup");
  });

  it("REG-06: Deve registrar com senha de 6 caracteres (limite mínimo)", () => {
    const user = buildUser();

    registerPage.register({ ...user, password: users.passwords.sixChars });

    toast.shouldContain(messages.register.success);
    cy.location("pathname").should("eq", "/login");
  });

  it("REG-07: Não deve registrar com e-mail em formato inválido", () => {
    const user = buildUser();

    registerPage.register({ ...user, email: users.invalidEmail });

    toast.shouldContain(messages.register.invalidEmail);
    cy.location("pathname").should("eq", "/signup");
  });

  it("REG-08: Com o formulário vazio, deve exigir apenas o primeiro campo", () => {
    registerPage.submit();

    toast.shouldContain(messages.register.firstNameRequired);
    cy.location("pathname").should("eq", "/signup");
  });

  it("REG-09: usuário cadastrado pela tela deve conseguir fazer login", () => {
    const user = buildUser();

    registerPage.register(user);
    toast.shouldContain(messages.register.success);
    cy.location("pathname").should("eq", "/login");

    loginPage.login(user);
    toast.shouldContain(messages.login.success);
    cy.location("pathname").should("eq", "/");
  });
});
