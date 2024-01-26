import { TestBed } from "@angular/core/testing";

import { BondAuditService } from "./bond-audit.service";

describe("BondAuditService", () => {
  beforeEach(() => TestBed.configureTestingModule({}));

  it("should be created", () => {
    const service: BondAuditService = TestBed.get(BondAuditService);
    expect(service).toBeTruthy();
  });
});
