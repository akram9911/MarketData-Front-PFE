import { TestBed } from "@angular/core/testing";

import { CorporateActionAuditService } from "./corporate-action-audit.service";

describe("CorporateActionAuditService", () => {
  beforeEach(() => TestBed.configureTestingModule({}));

  it("should be created", () => {
    const service: CorporateActionAuditService = TestBed.get(
      CorporateActionAuditService
    );
    expect(service).toBeTruthy();
  });
});
