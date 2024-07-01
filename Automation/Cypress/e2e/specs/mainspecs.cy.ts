import { selectors } from '../../support/selectors/loginselectors';
import { login, generateRandomEmail, generateRandomPassword, verifyEmailAndPassword } from '../../support/pages/loginPage';
import { generateRandomName,generateRandomAddress, formSubmit} from '../../support/pages/formPage';
import { solveCaptcha, solveCaptchaWithWrongOrder } from '../../support/pages/imageMappingPage';
import { fetchAndValidateProductById } from '../../support/helpers/apicalling';
/// <reference types="cypress" />

describe('Devsorb QA Challenge - Login Flow', () => {
  
  it('TC-01: should log in and verify the entered email and password on the next page', () => {

    const email = generateRandomEmail();
    const password = generateRandomPassword();
    login(email, password);
    verifyEmailAndPassword(email, password);
    cy.get(selectors.nextPage).should('contain','Next page').click()
 });

  it('TC-02: should submit form with dynamic data', () => {
    const name = generateRandomName();
    const address = generateRandomAddress();
    const nationality = 'Albanian'; 
    const imagePath = 'dog_minder.png'; 

    //form
    cy.visit('/form'); 
    formSubmit(name, address, nationality, imagePath);
  });

  it('TC-03: Negative TC- shows error when image order is incorrect', () => {
    cy.visit('/dragAndDrop');
    solveCaptchaWithWrongOrder();
  });

  it('TC-04: Drag the image and drop to the target area', () => {
    cy.visit('/dragAndDrop');
    solveCaptcha();
  });

 it('TC-05: should fetch the saved product and validate UI from previous test', () => {
  
   const productId = Cypress.env('savedProductId');
  fetchAndValidateProductById(productId);
  
  });
});
