// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })

import HomePage from '../pages/HomePage'
import LoginPage from '../pages/LoginPage'
import AccountPage from '../pages/AccountPage'
import CreateAccountPage from '../pages/CreateAccountPage'

Cypress.Commands.add('createAccount', () => {
    const user = {
        firstName: 'William',
        lastName: 'Dantas',
        phone: '11999999999',
        email: `usuario${Date.now()}@teste.com`,
        password: 'Teste@123'
    }
    HomePage.goToTab("Account")
    LoginPage.goToRegister()
    CreateAccountPage.fillForm(user)
    CreateAccountPage.submit()
});