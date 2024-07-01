import { locators } from "../selectors/fetchApiSelectors";

export function fetchAndValidateProductById(productId: string) {
  cy.visit(`/product/${productId}`);

  cy.request({
    url: `https://fakestoreapi.com/products/${productId}`,
    failOnStatusCode: false,
  }).then((response) => {
    const product = response.body;

    cy.get(locators.productTitle).should('contain', product.title);
    cy.get(locators.category).should('contain', product.category);
    cy.get(locators.reviews).should('contain', product.rating.rate);
    cy.get(locators.productPrice)
      .invoke('text')
      .should((text) => {
        const expected = new Intl.NumberFormat("de-DE", {
          style: "currency",
          currency: "EUR",
        }).format(product.price);
        expect(text.trim()).to.eq(expected);
      });
  });
}