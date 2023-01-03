import { TestBed } from "@angular/core/testing";

import { FxforwardService } from "./fxforward.service";

describe("FxforwardService", () => {
  beforeEach(() => TestBed.configureTestingModule({}));

  it("should be created", () => {
    const service: FxforwardService = TestBed.get(FxforwardService);
    expect(service).toBeTruthy();
  });
});
