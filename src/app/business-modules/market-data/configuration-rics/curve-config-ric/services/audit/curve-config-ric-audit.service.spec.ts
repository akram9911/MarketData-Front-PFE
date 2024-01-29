import { TestBed } from "@angular/core/testing";

import { CurveConfigRicAuditService } from "./curve-config-ric-audit.service";

describe("CurveConfigRicAuditService", () => {
  let service: CurveConfigRicAuditService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CurveConfigRicAuditService);
  });

  it("should be created", () => {
    expect(service).toBeTruthy();
  });
});
