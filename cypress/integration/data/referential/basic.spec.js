describe("Basic component", () => {
  it("Load paginated component", () => {
    cy.loadPaginatedCrudComponent('securityManager', '@securityManager@', 'http://151.106.35.191/referential/api/v1/CorporateActions/?pageNo=1&pageSize=25' ,'/referential/ost')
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
    cy.get("#ost-add-dialog").should("exist");
    cy.get("#ost-add-form").should("exist");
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
