import { TestBed } from "@angular/core/testing";

import { EmergencyLevelAuditService } from "./emergency-level-audit.service";

describe("EmergencyLevelAuditService", () => {
  beforeEach(() => TestBed.configureTestingModule({}));

  it("should be created", () => {
    const service: EmergencyLevelAuditService = TestBed.get(
      EmergencyLevelAuditService
    );
    expect(service).toBeTruthy();
  });
});
