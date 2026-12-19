describe("Бронирование билета", () => {
  it("Позволяет выбрать место и получить электронный билет", () => {
    cy.fixture("selectors").then((selectors) => {
      cy.fixture("happy").then((user) => {
        // Авторизуемся в административной части
        cy.visit("/admin");

        cy.get(selectors.auth.input).eq(0).type(user.email);
        cy.get(selectors.auth.input).eq(1).type(user.password);
        cy.get(selectors.auth.submit).click();

        cy.url().should("include", "/admin/index.php");

        // Получаем названия залов из админки
        cy.get(selectors.admin.hallList).then(($halls) => {
          const hallNames = [...$halls].map((hall) => hall.textContent.trim());

          // Переходим в клиентскую часть
          cy.visit("/");

          // Находим зал с доступным сеансом
          cy.get(selectors.booking.hallContainer)
            .filter((index, hall) => {
              const hallName = Cypress.$(hall)
                .find(selectors.booking.hallTitle)
                .text()
                .trim();

              return (
                hallNames.includes(hallName) &&
                Cypress.$(hall).find(
                  ".movie-seances__time:not(.acceptin-button-disabled)",
                ).length > 0
              );
            })
            .first()
            .within(() => {
              cy.get(".movie-seances__time:not(.acceptin-button-disabled)")
                .first()
                .click();
            });

          // Выбираем свободное место
          cy.get(selectors.booking.schemeWrapper)
            .find(selectors.booking.availableSeat)
            .filter(selectors.booking.takenSeatFilter)
            .first()
            .click();

          // Проверяем выбор места
          cy.get(selectors.booking.schemeWrapper)
            .find(selectors.booking.selectedSeat)
            .should("exist");

          // Бронируем билет
          cy.get(selectors.booking.acceptButton).should("be.enabled").click();

          cy.url().should("include", "payment.php");

          // Получаем электронный билет
          cy.get(selectors.booking.acceptButton)
            .should("be.visible")
            .and("be.enabled")
            .click();

          // Проверяем электронный билет
          cy.url().should("include", "ticket.php");

          cy.get(selectors.booking.body).should(
            "contain.text",
            selectors.booking.ticketHeading,
          );
        });
      });
    });
  });
});
