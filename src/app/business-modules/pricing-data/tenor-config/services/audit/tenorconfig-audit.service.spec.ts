import { TestBed } from "@angular/core/testing";

import { TenorConfigAuditService } from "./tenorconfig-audit.service";

describe("TenorconfigAuditService", () => {
  beforeEach(() => TestBed.configureTestingModule({}));

  it("should be created", () => {
    const service: TenorConfigAuditService = TestBed.get(
      TenorConfigAuditService
    );
    expect(service).toBeTruthy();
  });
});
