import { TestBed } from "@angular/core/testing";

import { DefaultValueAuditService } from "./default-value-audit.service";

describe("DefaultValueAuditService", () => {
  beforeEach(() => TestBed.configureTestingModule({}));

  it("should be created", () => {
    const service: DefaultValueAuditService = TestBed.get(
      DefaultValueAuditService
    );
    expect(service).toBeTruthy();
  });
});
