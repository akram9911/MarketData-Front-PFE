import { TestBed } from "@angular/core/testing";

import { CorporateActionService } from "./corporate-action.service";

describe("CorporateActionService", () => {
  beforeEach(() => TestBed.configureTestingModule({}));

  it("should be created", () => {
    const service: CorporateActionService = TestBed.get(CorporateActionService);
    expect(service).toBeTruthy();
  });
});
