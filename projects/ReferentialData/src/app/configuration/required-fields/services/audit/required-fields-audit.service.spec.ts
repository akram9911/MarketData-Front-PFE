import { TestBed } from "@angular/core/testing";

import { RequiredFieldsAuditService } from "./required-fields-audit.service";

describe("RequiredFieldsAuditService", () => {
  beforeEach(() => TestBed.configureTestingModule({}));

  it("should be created", () => {
    const service: RequiredFieldsAuditService = TestBed.get(
      RequiredFieldsAuditService
    );
    expect(service).toBeTruthy();
  });
});
