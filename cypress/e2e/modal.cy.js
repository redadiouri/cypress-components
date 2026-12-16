/// <reference types="cypress" />

context('Fenêtre modale', () => {

    beforeEach(() => {
        cy.visit('app/modal.html')
    })

    it('Ouvre la modale au clic sur Display', () => {
        cy.get('[x-show="isModalVisible"]').should('not.be.visible')

        cy.contains('button', 'Display').click()

        cy.get('[x-show="isModalVisible"]').should('be.visible')
    })

    it('Ferme la modale au clic en dehors', () => {
        cy.contains('button', 'Display').click()

        cy.get('[x-show="isModalVisible"]').should('be.visible')

        cy.get('[x-show="isModalVisible"]').click('topLeft')

        cy.get('[x-show="isModalVisible"]').should('not.be.visible')
    })

    it('Vérifie que la modale contient un h2 avec Lorem Ipsum', () => {
        cy.contains('button', 'Display').click()

        cy.get('[x-show="isModalVisible"] h2')
            .should('be.visible')
            .and('contain', 'Lorem Ipsum')
    })
})