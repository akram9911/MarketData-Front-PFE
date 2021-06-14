import { TestBed } from "@angular/core/testing";

import { FieldMappingAuditService } from "./field-mapping-audit.service";

describe("FieldMappingAuditService", () => {
  beforeEach(() => TestBed.configureTestingModule({}));

  it("should be created", () => {
    const service: FieldMappingAuditService = TestBed.get(
      FieldMappingAuditService
    );
    expect(service).toBeTruthy();
  });
});
