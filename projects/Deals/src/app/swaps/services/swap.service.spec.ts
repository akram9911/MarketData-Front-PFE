import { TestBed } from "@angular/core/testing";

import { SwapDealService } from "./swap.service";

describe("EquityService", () => {
  beforeEach(() => TestBed.configureTestingModule({}));

  it("should be created", () => {
    const service: SwapDealService = TestBed.get(SwapDealService);
    expect(service).toBeTruthy();
  });
});
