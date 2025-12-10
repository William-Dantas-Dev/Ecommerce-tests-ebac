class HomePage {
    goToTab(tab) {
        return cy.get(`[href="/Tab/${tab}"]`).click()
    }
}

export default new HomePage()
