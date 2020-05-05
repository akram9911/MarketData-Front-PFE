import { TestBed } from "@angular/core/testing";

import { UserAuditService } from "./user-audit.service";

describe("UserAuditService", () => {
  beforeEach(() => TestBed.configureTestingModule({}));

  it("should be created", () => {
    const service: UserAuditService = TestBed.get(UserAuditService);
    expect(service).toBeTruthy();
  });
});
