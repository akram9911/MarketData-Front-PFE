import { TestBed } from "@angular/core/testing";

import { ApiAuditService } from "./api-audit.service";

describe("ApiAuditService", () => {
  beforeEach(() => TestBed.configureTestingModule({}));

  it("should be created", () => {
    const service: ApiAuditService = TestBed.get(ApiAuditService);
    expect(service).toBeTruthy();
  });
});
