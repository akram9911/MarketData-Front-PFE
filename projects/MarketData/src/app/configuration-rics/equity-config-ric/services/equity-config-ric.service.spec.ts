import { TestBed } from "@angular/core/testing";

import { EquityConfigRicService } from "./equity-config-ric.service";

describe("EquityConfigRicService", () => {
  let service: EquityConfigRicService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(EquityConfigRicService);
  });

  it("should be created", () => {
    expect(service).toBeTruthy();
  });
});
