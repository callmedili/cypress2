describe("Главная страница кинотеатра", () => {
  it("Отображает заголовок кинотеатра", () => {
    cy.visit("/");
    cy.get("h1").should("be.visible");
    cy.get("h1").should("contain.text", "Идёмвкино");
  });
});
