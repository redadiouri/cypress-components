/// <reference types="cypress" />

context('Scroll to top', () => {

    beforeEach(() => {
        cy.visit('app/scroll-to-top.html')
    })

    it('Affiche le bouton en bas à droite après le scroll', () => {
        cy.get('.fixed button').should('not.be.visible')

        cy.scrollTo('bottom')

        cy.get('.fixed button').should('be.visible')

        cy.get('.fixed').should('have.css', 'position', 'fixed')
        cy.get('.fixed').should('have.css', 'bottom', '12px')
        cy.get('.fixed').should('have.css', 'right', '12px')
    })

    it('Retourne en haut de la page et masque le bouton au clic', () => {
        cy.scrollTo('bottom')

        cy.get('.fixed button').should('be.visible').click()

        cy.window().its('scrollY').should('equal', 0)

        cy.get('.fixed button').should('not.be.visible')
    })

})