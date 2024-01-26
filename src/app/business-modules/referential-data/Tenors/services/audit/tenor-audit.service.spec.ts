import { TestBed } from "@angular/core/testing";

import { TenorAuditService } from "./tenor-audit.service";

describe("TenorService", () => {
  beforeEach(() => TestBed.configureTestingModule({}));

  it("should be created", () => {
    const service: TenorAuditService = TestBed.get(TenorAuditService);
    expect(service).toBeTruthy();
  });
});
