class AccountPage {
    assertUserIsLogged(expectedName) {
        cy.get('[data-testid="CustomerName"]')
            .should('contain', expectedName)
    }
}
export default new AccountPage()
