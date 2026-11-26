class Toast {
  shouldContain(message) {
    cy.contains('[role="status"]', message).should('be.visible');
    return this;
  }
}

export default new Toast();
