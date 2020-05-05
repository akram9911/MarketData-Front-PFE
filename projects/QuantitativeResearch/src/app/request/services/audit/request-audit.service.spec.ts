import { TestBed } from "@angular/core/testing";

import { RequestAuditService } from "./request-audit.service";

describe("RequestAuditService", () => {
  beforeEach(() => TestBed.configureTestingModule({}));

  it("should be created", () => {
    const service: RequestAuditService = TestBed.get(RequestAuditService);
    expect(service).toBeTruthy();
  });
});
