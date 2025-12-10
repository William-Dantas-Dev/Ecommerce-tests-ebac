import HomePage from '../pages/HomePage'
import LoginPage from '../pages/LoginPage'
import AccountPage from '../pages/AccountPage'
import CreateAccountPage from '../pages/CreateAccountPage'

describe('Fluxo de criação de conta - Loja EBAC', () => {
  beforeEach(() => {
    cy.setCookie('ebacStoreVersion', 'v2', { domain: 'lojaebac.ebaconline.art.br' })
    cy.visit('/')
  })


  it('Deve criar uma nova conta com sucesso', () => {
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
    HomePage.goToTab("Account")
    AccountPage.assertUserIsLogged(`${user.lastName} ${user.firstName}`)
  })
})
