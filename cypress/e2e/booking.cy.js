describe("Бронирование билета", () => {
  it("Позволяет выбрать место и получить электронный билет", () => {
    cy.visit("/");

    cy.contains("13:00").click();

    cy.get(".buying-scheme__chair_standart").first().click();

    cy.get(".buying-scheme__chair_selected").should("exist");

    cy.get(".acceptin-button").click();

    cy.url().should("include", "payment.php");

    cy.get(".acceptin-button").should("be.visible").click();

    cy.get("body").should("not.be.empty");
  });
});
