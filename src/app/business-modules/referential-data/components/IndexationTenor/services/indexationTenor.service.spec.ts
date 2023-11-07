import { TestBed } from "@angular/core/testing";

import { IndexationTenorService } from "./indexationTenor.service";

describe("IndexationTenorService", () => {
  beforeEach(() => TestBed.configureTestingModule({}));

  it("should be created", () => {
    const service: TenorService = TestBed.get(TenorService);
    expect(service).toBeTruthy();
  });
});
