import AppActions from '../support/appActions'

describe('Fluxo de checkout - Loja EBAC', () => {

    beforeEach(() => {
        cy.setCookie('ebacStoreVersion', 'v2', { domain: 'lojaebac.ebaconline.art.br' })
        cy.visit('/')
        cy.createAccount()
    })

    it('Deve adicionar produto ao carrinho e abrir checkout', () => {
        const address = {
            name: 'William Dantas',
            mobileNumber: '11999999999',
            address: 'Rua Exemplo, 123',
            city: 'São Paulo',
            state: 'SP',
            zipCode: '01234-567'
            // country: 'Brasil' // se houver
        }
        AppActions.selectCategory('CAT-PROD-1763229148627')
        AppActions.selectProduct('PROD-EDIT-1763229148653')
        AppActions.addToCart()
        AppActions.addNewAddress(address)
        AppActions.continueToPayment()
        AppActions.completeCheckout()

        cy.contains('Order Success').should('be.visible');

    })
})
