import { TestBed } from "@angular/core/testing";

import { RateExportService } from "./rate-export.service";

describe("RateExportService", () => {
  let service: RateExportService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(RateExportService);
  });

  it("should be created", () => {
    expect(service).toBeTruthy();
  });
});
