describe("Бронирование билета", () => {
  it("Позволяет выбрать место и получить электронный билет", () => {
    cy.fixture("selectors").then((selectors) => {
      cy.visit("/");

      cy.contains(selectors.booking.sessionTime).click();

      // Выбираем свободное место
      cy.get(".buying-scheme__wrapper")
        .find(".buying-scheme__chair_standart")
        .filter(":not(.buying-scheme__chair_taken)")
        .first()
        .click();

      // Проверяем выбор места
      cy.get(".buying-scheme__wrapper")
        .find(".buying-scheme__chair_selected")
        .should("exist");

      // Бронируем билет
      cy.get(selectors.booking.acceptButton).should("be.enabled").click();

      cy.url().should("include", "payment.php");

      // Получаем электронный билет
      cy.get(selectors.booking.acceptButton)
        .should("be.visible")
        .and("be.enabled")
        .click();

      // Проверяем страницу электронного билета
      cy.url().should("include", "ticket.php");

      cy.get("body").should("contain.text", "Сталкер(1979)");
    });
  });
});
