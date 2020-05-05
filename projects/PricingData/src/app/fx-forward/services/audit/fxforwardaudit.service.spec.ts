import { TestBed } from "@angular/core/testing";

import { FxforwardauditService } from "./fxforwardaudit.service";

describe("FxforwardauditService", () => {
  beforeEach(() => TestBed.configureTestingModule({}));

  it("should be created", () => {
    const service: FxforwardauditService = TestBed.get(FxforwardauditService);
    expect(service).toBeTruthy();
  });
});
