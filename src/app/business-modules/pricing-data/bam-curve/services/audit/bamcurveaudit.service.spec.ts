import { TestBed } from "@angular/core/testing";

import { BAMCurveAuditService } from "./bamcurveaudit.service";

describe("BamcurveauditService", () => {
  beforeEach(() => TestBed.configureTestingModule({}));

  it("should be created", () => {
    const service: BAMCurveAuditService = TestBed.get(BAMCurveAuditService);
    expect(service).toBeTruthy();
  });
});
