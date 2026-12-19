describe("Авторизация администратора", () => {
  beforeEach(() => {
    cy.visit("/admin");
  });

  it("Открывает страницу авторизации", () => {
    cy.fixture("selectors").then((selectors) => {
      cy.get(selectors.auth.input).should("have.length", 2);
    });
  });

  it("Успешная авторизация с корректными данными", () => {
    cy.fixture("happy").then((user) => {
      cy.fixture("selectors").then((selectors) => {
        cy.get(selectors.auth.input).eq(0).type(user.email);
        cy.get(selectors.auth.input).eq(1).type(user.password);

        cy.get(selectors.auth.submit).click();

        cy.url().should("include", "/admin/index.php");
      });
    });
  });

  it("Неуспешная авторизация с некорректными данными", () => {
    cy.fixture("sad").then((user) => {
      cy.fixture("selectors").then((selectors) => {
        cy.get(selectors.auth.input).eq(0).type(user.email);
        cy.get(selectors.auth.input).eq(1).type(user.password);

        cy.get(selectors.auth.submit).click();

        cy.url().should("include", "/admin/scripts/authorization.php");
      });
    });
  });
});
