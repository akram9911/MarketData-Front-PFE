import { TestBed } from "@angular/core/testing";

import { BondConfigurationService } from "./bond-configuration.service";

describe("BondConfigurationService", () => {
  beforeEach(() => TestBed.configureTestingModule({}));

  it("should be created", () => {
    const service: BondConfigurationService = TestBed.get(
      BondConfigurationService
    );
    expect(service).toBeTruthy();
  });
});
