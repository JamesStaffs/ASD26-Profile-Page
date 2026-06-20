describe('Home page', () => {

  beforeEach(() => {
    cy.visit('http://127.0.0.1:5500/index.html');
  });

  it('has a profile heading with my name', () => {
    cy.get('h1').should('contain', 'James Stanley');
  });

  it('has a professional profile section with more than one item', () => {
    cy.get('#professional h2').should('contain', 'Professional');
    cy.get('#professional li').should('have.length.greaterThan', 1);
  });

});