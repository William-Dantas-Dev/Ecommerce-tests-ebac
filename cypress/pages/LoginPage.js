class LoginPage {
    goToRegister() {
        // clica no botão Sign Up usando o data-testid
        cy.get('[data-testid="signUp"]').click()
    }
}
export default new LoginPage()
