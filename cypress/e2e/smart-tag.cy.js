/// <reference types="cypress" />

context('Smart Tag', () => {

    beforeEach(() => {
        cy.visit('app/smart-tag.html')
    })

    it('Affiche le tag au survol de See more', () => {
        cy.get('[x-show="isActive"]').should('not.be.visible')

        cy.contains('See more').trigger('mouseover')

        cy.get('[x-show="isActive"]').should('be.visible')
    })

    it('Masque le tag lorsque la souris quitte See more', () => {
        cy.contains('See more').trigger('mouseover')

        cy.get('[x-show="isActive"]').should('be.visible')

        cy.get('h1').trigger('mouseover')

        cy.get('[x-show="isActive"]').should('not.be.visible')
    })

})