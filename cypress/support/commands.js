// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })

Cypress.Commands.add('loadPaginatedCrudComponent' , (email , password, pagedUrl, route) => {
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
    cy.intercept(
      "GET",
      pagedUrl
    ).as('PagedUrl');
    //Act
    cy.get("button").contains("Sign in").click();
    cy.get("#username").type(email);
    cy.get("#password").type(password);
    cy.get("button").contains("Login").click();
    cy.wait(["@token", "@CurrentUserInfo", "@Claims"]).then(() => {
      cy.visit(route);
      cy.wait(["@envs", "@PagedUrl"]).then(() => {
        cy.get("#datatable").should("exist");
      });
      //Assert
    });
})
