describe('Contact Form (Vanilla)', () => {
    
    beforeEach(() => {
        cy.visit('http://127.0.0.1:5500/contact.html');
    });

    it('has a profile heading', () => {
        cy.get('h1').should('contain', 'Contact James');
    });

    it('has navigation links to itself and the contact pages', () => {
        cy.get('nav').within(() => {
            cy.get('a[href="index.html"]').should('exist');
            cy.get('a[href="contact.html"]').should('exist');
            cy.get('a[href="contact-react.html"]').should('exist');
        });
    });

    it('submits successfully to webhook.site', () => {
        cy.get('#fullname').type('John Doe');
        cy.get('#email').type('john@example.com');
        cy.get('#reply_required').check();
        cy.get('#priority').select('High');
        cy.get('#message').type('This is a test message.');

        cy.get('form#contact-form').submit();

        cy.get('#form-success').should('be.visible');
        cy.get('#form-error').should('not.be.visible');
    });

    it('submits successfully', () => {
        cy.get('#fullname').type('John Doe');
        cy.get('#email').type('john@example.com');
        cy.get('#reply_required').check();
        cy.get('#priority').select('High');
        cy.get('#message').type('This is a test message.');

        cy.intercept('POST', 'https://webhook.site/**', {
            statusCode: 200,
            body: {
                success: true
            }
        }).as('formSubmit');

        cy.get('form#contact-form').submit();
        cy.wait('@formSubmit');

        cy.get('#form-success').should('be.visible');
        cy.get('#form-error').should('not.be.visible');
    });

    it('displays an error on submission failure', () => {
        cy.get('#fullname').type('John Doe');
        cy.get('#email').type('john@example.com');
        cy.get('#reply_required').check();
        cy.get('#priority').select('High');
        cy.get('#message').type('This is a test message.');

        cy.intercept('POST', 'https://webhook.site/**', {
            statusCode: 200,
            body: {
                success: false,
                error: "Simulated server error"
            }
        }).as('formSubmit');

        cy.get('form#contact-form').submit();
        cy.wait('@formSubmit');

        cy.get('#form-error').should('be.visible');
        cy.get('#form-success').should('not.be.visible');
    });

    it('requires full name field to be filled', () => {
        cy.get('#fullname').should('have.attr', 'required');
    });

    it('requires message field to be filled', () => {
        cy.get('#message').should('have.attr', 'required');
    });
});