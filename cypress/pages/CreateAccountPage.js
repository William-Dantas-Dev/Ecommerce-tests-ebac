class CreateAccountPage {

    fillFirstName(firstName) {
        cy.get('[data-testid="firstName"]').type(firstName)
    }

    fillLastName(lastName) {
        cy.get('[data-testid="lastName"]').type(lastName)
    }

    fillPhoneNumber(phone) {
        cy.get('[data-testid="phone"]').type(phone)
    }

    fillEmail(email) {
        cy.get('input[data-testid="email"][placeholder="Email Address"]').type(email)
    }

    fillPassword(password) {
        cy.get('input[data-testid="password"][placeholder="Password"]')
            .filter(':visible')
            .type(password)
    }

    fillReEnterPassword(password) {
        cy.get('input[data-testid="repassword"][placeholder="Re-enter Password"]').type(password)
    }


    submit() {
        cy.get('[data-testid="create"]').click()
    }

    fillForm({ firstName, lastName, phone, email, password }) {
        this.fillFirstName(firstName)
        this.fillLastName(lastName)
        this.fillPhoneNumber(phone)
        this.fillEmail(email)
        this.fillPassword(password)
        this.fillReEnterPassword(password)
    }

}

export default new CreateAccountPage()
