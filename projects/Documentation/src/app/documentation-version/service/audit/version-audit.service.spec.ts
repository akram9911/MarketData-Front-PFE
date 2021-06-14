import { TestBed } from "@angular/core/testing";

import { VersionAuditService } from "./version-audit.service";

describe("VersionAuditService", () => {
  let service: VersionAuditService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(VersionAuditService);
  });

  it("should be created", () => {
    expect(service).toBeTruthy();
  });
});
