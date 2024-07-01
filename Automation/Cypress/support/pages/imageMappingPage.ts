import { selectors } from '../selectors/imageMappingSelectors';

export function solveCaptcha() {
  cy.contains('please drag and drop the images by order', { timeout: 8000 });

  const correctOrder = ['fuzzy_minder', 'minder_play', 'slime_minder', 'dog_minder'];

  correctOrder.forEach(name => {
    cy.get(`[data-testid=box-${name}]`).trigger('dragstart');
    cy.get('[data-testid=drop-area]').trigger('drop');
  });

  // Wait for products call and click next
  cy.intercept('GET', 'https://fakestoreapi.com/products').as('getProducts');
  cy.wait('@getProducts');
  cy.get(selectors.nextPageDiv).find(selectors.nextPage).should('exist').click();

  // Wait for product page to load
  cy.get(selectors.loading).contains('Loading...').should('exist');
  cy.get(selectors.loading).contains('Loading...').should('not.exist');

  // Store product ID for next testcase in which we fetch the product details
   cy.location('pathname').should('include', '/product/').then((path) => {
    const productId = path.split('/').pop();
    if (productId) {
      Cypress.env('savedProductId', productId);
      cy.log('Saved Product ID for next test:', productId);
    }
  });
}
// Incorrect flow to trigger error message while drag and drop the image to target space
export function solveCaptchaWithWrongOrder() {
  cy.contains('please drag and drop the images by order', { timeout: 8000 });

  const wrongOrder = ['dog_minder', 'slime_minder', 'minder_play', 'fuzzy_minder'];
  wrongOrder.forEach(name => {
    cy.get(`[data-testid=box-${name}]`).trigger('dragstart');
    cy.get(selectors.dropImage).trigger('drop');
  });
  // Assert the error appears
  cy.get(selectors.errorMessage).should('contain', 'Order is not correct!');
  cy.reload()
  cy.wait(4000)
}