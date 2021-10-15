import { TestBed } from "@angular/core/testing";

import { CurveSourceApiAuditService } from "./curve-source-api-audit.service";

describe("CurveSourceApiAuditService", () => {
  beforeEach(() => TestBed.configureTestingModule({}));

  it("should be created", () => {
    const service: CurveSourceApiAuditService = TestBed.get(
      CurveSourceApiAuditService
    );
    expect(service).toBeTruthy();
  });
});
