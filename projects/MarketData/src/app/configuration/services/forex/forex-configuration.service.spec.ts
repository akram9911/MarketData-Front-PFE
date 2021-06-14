import { TestBed } from "@angular/core/testing";

import { ForexConfigurationService } from "./forex-configuration.service";

describe("ForexConfigurationService", () => {
  beforeEach(() => TestBed.configureTestingModule({}));

  it("should be created", () => {
    const service: ForexConfigurationService = TestBed.get(
      ForexConfigurationService
    );
    expect(service).toBeTruthy();
  });
});
