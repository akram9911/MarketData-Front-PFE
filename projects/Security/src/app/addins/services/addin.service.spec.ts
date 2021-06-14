import { TestBed } from "@angular/core/testing";

import { AddinService } from "./addin.service";

describe("AddinService", () => {
  beforeEach(() => TestBed.configureTestingModule({}));

  it("should be created", () => {
    const service: AddinService = TestBed.get(AddinService);
    expect(service).toBeTruthy();
  });
});
