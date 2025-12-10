class AppActions {

    selectCategory(categoryId) {
        // procura o texto da categoria dentro do container visível e clica
        cy.contains('div.css-146c3p1', categoryId).click()
    }

    selectProduct(productName) {
        cy.contains('[data-testid="productDetails"] .css-146c3p1', productName)
            .closest('[data-testid="productDetails"]').click()
    }

    addToCart() {
        cy.contains('div', 'Add To Cart').click();
    }

    goToAddNewAddress() {
        cy.get('[data-testid="addNewAddress"]').click();
    }

    fillAddressForm(address) {
        cy.get('input[placeholder="Enter your name"]').type(address.name);
        cy.get('input[placeholder="Enter your mobile number"]').type(address.mobileNumber);
        cy.get('input[placeholder="Enter your address"]').type(address.address);
        cy.get('input[placeholder="City"]').type(address.city);
        cy.get('input[placeholder="State"]').type(address.state);
        cy.get('input[placeholder="ZipCode"]').type(address.zipCode);
    }

    submitAddress() {
        cy.get('[data-testid="save"]').click();
    }

    continueToPayment() {
        cy.get('[data-testid="selectAddressOrContinueToPayment"]').click();
    }
    
    completeCheckout() {
        cy.get('[data-testid="completeCheckout"]').click();
    }

    addNewAddress(address) {
        this.goToAddNewAddress();
        this.fillAddressForm(address);
        this.submitAddress();
    }
}

export default new AppActions()
