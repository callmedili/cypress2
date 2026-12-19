describe("Главная страница", () => {
  it("Корректно отображает список фильмов", () => {
    cy.visit("/");

    cy.get("body").should("be.visible");

    cy.contains("Сталкер(1979)").should("be.visible");
  });
});
