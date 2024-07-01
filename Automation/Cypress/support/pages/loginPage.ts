import { selectors } from '../selectors/loginselectors';

export function generateRandomEmail(): string {
  const timestamp = Date.now();
  return `testuser_${timestamp}@example.com`;
}

export function generateRandomPassword(): string {
  return `Pass${Math.floor(1000 + Math.random() * 12000)}!`;
}

export function login(email: string, password: string) {
  cy.visit('/');
  cy.get(selectors.emailField).type(email);
  cy.get(selectors.passwordField).type(password);
  cy.get(selectors.loggedInCheckbox).check();
  cy.get(selectors.submitButton).click();
}

export function verifyEmailAndPassword(email: string, password: string) {
  cy.get(selectors.verifyEmail).should('exist').and('contain', email);
  cy.get(selectors.verifyPassword).should('exist').and('contain', `Your password is: ${password}`);
}