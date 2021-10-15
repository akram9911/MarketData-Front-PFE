describe("Bond component", () => {
  it("Load paginated component", () => {
    //Arrange
    cy.visit("http://localhost:4200/");
    cy.intercept("POST", "http://151.106.35.191/security/api/v1/token").as(
      "token"
    );
    cy.intercept(
      "GET",
      "http://151.106.35.191/security/api/v1/Account/CurrentUserInfo"
    ).as("CurrentUserInfo");
    cy.intercept(
      "GET",
      "http://151.106.35.191/security/api/v1/Account/CurrentUserSecurityClaims"
    ).as("Claims");
    cy.intercept(
      "GET",
      "http://151.106.35.191/security/api/v1/DeploymentEnvironment/*"
    ).as("envs");
    cy.intercept(
      "GET",
      "http://151.106.35.191/referential/api/v1/bonds/?pageNo=1&pageSize=25"
    ).as("Bonds");
    //Act
    cy.get("button").contains("Sign in").click();
    cy.get("#username").type("securityManager");
    cy.get("#password").type("@securityManager@");
    cy.get("button").contains("Login").click();
    cy.wait(["@token", "@CurrentUserInfo", "@Claims"]).then(() => {
      cy.visit("http://localhost:4200/ref-data/bonds");
      cy.wait(["@envs", "@Bonds"]).then(() => {
        cy.get("#bonds-datatable").should("exist");
      });
      //Assert
    });
  });

  it("Check CRUD Operations", () => {
    cy.get(".add-button").should("have.length", 4);
  });

  it("Check Search Collapse", () => {
    cy.get('[mattooltip="Filter"]').click();
    cy.get("#cdk-accordion-child-0 > .mat-expansion-panel-body").should(
      "exist"
    );
    cy.get('[mattooltip="Filter"]').click();
  });

  it("Check Export Dialog", () => {
    cy.get('[mattooltip="Export"]').click();
    cy.get("#export-dialog").should("exist");
    cy.get(".export-group").should("have.length.greaterThan", 0);
    cy.get("#export").should("exist");
    //close material dialog
    cy.get(".cdk-overlay-backdrop").click(-50, -50, { force: true });
  });

  it("Check Add Button", () => {
    cy.get('[mattooltip="Add"]').click();
    cy.get("#bond-add-dialog").should("exist");
    cy.get("#bond-add-form").should("exist");
    //close material dialog
    cy.get(".cdk-overlay-backdrop").click(-50, -50, { force: true });
  });

  it("Check Datatable header", () => {
    cy.get("mat-header-row").should("exist");
  });

  it("Check Data Rows", () => {
    cy.get(".mat-row").should("have.length.greaterThan", 0);
  });
  it("Check Paginator", () => {
    cy.get(".mat-paginator").should("exist");
  });
});
