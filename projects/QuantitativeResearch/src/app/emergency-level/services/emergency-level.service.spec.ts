import { TestBed } from "@angular/core/testing";

import { EmergencyLevelService } from "./emergency-level.service";

describe("EmergencyLevelService", () => {
  beforeEach(() => TestBed.configureTestingModule({}));

  it("should be created", () => {
    const service: EmergencyLevelService = TestBed.get(EmergencyLevelService);
    expect(service).toBeTruthy();
  });
});
