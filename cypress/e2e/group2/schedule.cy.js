describe("Расписание кинотеатра", () => {
  it("Отображает доступные даты расписания", () => {
    cy.visit("/");
    cy.get(".page-nav").should("be.visible");
    cy.get(".page-nav__day").should("have.length.greaterThan", 0);
  });
});
