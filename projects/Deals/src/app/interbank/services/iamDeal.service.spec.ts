import { TestBed } from "@angular/core/testing";

import { IamDealService } from "./iamDeal.service";

describe("IamDealService", () => {
  beforeEach(() => TestBed.configureTestingModule({}));

  it("should be created", () => {
    const service: IamDealService = TestBed.get(IamDealService);
    expect(service).toBeTruthy();
  });
});
