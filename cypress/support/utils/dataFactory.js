export const uniqueEmail = (prefix = 'qa') =>
  `${prefix}.${Date.now()}.${Cypress._.random(0, 9999)}@example.com`;
