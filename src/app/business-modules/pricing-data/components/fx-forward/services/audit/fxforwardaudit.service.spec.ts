import { TestBed } from "@angular/core/testing";

import { FxForwardAuditService } from "./fxforwardaudit.service";

describe("FxForwardAuditService", () => {
  beforeEach(() => TestBed.configureTestingModule({}));

  it("should be created", () => {
    const service: FxForwardAuditService = TestBed.get(FxForwardAuditService);
    expect(service).toBeTruthy();
  });
});
