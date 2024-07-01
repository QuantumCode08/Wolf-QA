import { selectors } from '../selectors/formselectors';

export function generateRandomName(): string {
  const timestamp = Date.now();
  return `Test User ${timestamp}`;
}

export function generateRandomAddress(): string {
  return `Street #${Math.floor(Math.random() * 100)}, Test City`;
}

export function getTodayDate(): string {
  const today = new Date();
  const yyyy = today.getFullYear();
  const mm = String(today.getMonth() + 1).padStart(2, '0');
  const dd = String(today.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`; // format expected by input[type="date"]
}

export function formSubmit(name: string, address: string, nationality: string, imagePath: string) {
  cy.get(selectors.fullName).type(name);
  cy.get(selectors.adressInfo).type(address);
  cy.get(selectors.selectDate).type(getTodayDate());
  cy.get(selectors.chooseNationality).select(nationality);

  // Attach file (must be in cypress/fixtures folder)
  cy.get(selectors.profileImage).selectFile(`cypress/fixtures/${imagePath}`, { force: true });
  cy.get(selectors.saveForm).click()
}
