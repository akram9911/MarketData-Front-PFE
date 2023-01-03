import { TestBed } from "@angular/core/testing";

import { TenorConfigService } from "./tenorconfig.service";

describe("TenorConfigService", () => {
  beforeEach(() => TestBed.configureTestingModule({}));

  it("should be created", () => {
    const service: TenorConfigService = TestBed.get(TenorConfigService);
    expect(service).toBeTruthy();
  });
});
