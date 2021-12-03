describe("Referential e2e", () => {
  it("Login", () => {
    cy.fixture("creds.json").then((Creds) => {
      cy.visit("/");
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
      //Act
      cy.get("button").contains("Sign in").click();
      cy.get("#username").type(Creds.username);
      cy.get("#password").type(Creds.password);
      cy.get("button").contains("Login").click();
      cy.wait(["@token", "@CurrentUserInfo", "@Claims"]).then(() => {
      });
    });
  });

  it("Navigate to Referential dashboard" , () => {
    //Navigate to Data
    cy.get(":nth-child(1) > :nth-child(1) > .feature-block").click();
    //Navigate to Referential Project from the sidebar
    cy.get('#mat-expansion-panel-header-0 > .mat-content > .mat-expansion-panel-header-title > .nav-node-title').click()
  })

  it("Check dashboard kpis" , () => {
    cy.get(".kpi-card").should("have.length", 6);
    cy.get(".kpi-number").should("have.length.greaterThan", 0);
  })

  it("Check dashboard datatables" , () => {
    //check the material datatable
    cy.get("#latest-bonds > .col-12 > .lead > span").should("have.text", "Latest bonds created")
    cy.get("#latest-bonds-datatable").should("exist");
    cy.get("#latest-bonds-datatable > mat-header-row").should("exist");
    cy.get("#latest-bonds-datatable > .mat-row").should("have.length.greaterThan", 0);
    //check the material datatable*
    cy.get("#latest-equities > .col-12 > .lead > span").should("have.text", "Latest equities created")
    cy.get("#latest-equities-datatable").should("exist");
    cy.get("#latest-equities-datatable > mat-header-row").should("exist");
    cy.get("#latest-equities-datatable > .mat-row").should("have.length.greaterThan", 0);
  });

});
