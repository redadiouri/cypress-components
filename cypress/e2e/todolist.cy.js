/// <reference types="cypress" />

context('TodoList', () => {

    beforeEach(() => {
        cy.visit('app/todolist.html')
    })

    it('Ajoute quatre tâches puis supprime la deuxième', () => {
        cy.get('input').type('Faire les courses{enter}')
        cy.get('input').type('Réviser Cypress{enter}')
        cy.get('input').type('Faire du sport{enter}')
        cy.get('input').type('Lire un livre{enter}')

        cy.get('[x-text="todo.content"]').should('have.length', 4)

        cy.get('button[type="button"]').eq(1).click()

        cy.contains('Réviser Cypress').should('not.exist')

        cy.get('[x-text="todo.content"]').should('have.length', 3)

        cy.get('[x-text="todos.length"]').should('have.text', '3')
    })

})