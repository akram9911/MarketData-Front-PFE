import { TestBed } from "@angular/core/testing";

import { BAMCurveService } from "./bamcurve.service";

describe("BamcurveService", () => {
  beforeEach(() => TestBed.configureTestingModule({}));

  it("should be created", () => {
    const service: BAMCurveService = TestBed.get(BAMCurveService);
    expect(service).toBeTruthy();
  });
});
