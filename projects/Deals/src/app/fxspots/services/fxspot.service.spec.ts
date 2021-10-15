import { TestBed } from "@angular/core/testing";

import { FxSpotService } from "./fxspot.service";

describe("FxSpotService", () => {
  beforeEach(() => TestBed.configureTestingModule({}));

  it("should be created", () => {
    const service: FxSpotService = TestBed.get(FxSpotService);
    expect(service).toBeTruthy();
  });
});
