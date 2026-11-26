Cypress.Commands.add("createUser", (user) => {
  return cy
    .request({
      method: "POST",
      url: `${Cypress.expose("apiUrl")}/register`,
      body: {
        firstname: user.firstName,
        lastname: user.lastName,
        email: user.email,
        password: user.password,
      },
    })
    .its("status")
    .should("eq", 200);
});
