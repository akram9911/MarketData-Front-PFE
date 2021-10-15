import { TestBed } from "@angular/core/testing";

import { FieldMappingService } from "./field-mapping.service";

describe("FieldMappingService", () => {
  beforeEach(() => TestBed.configureTestingModule({}));

  it("should be created", () => {
    const service: FieldMappingService = TestBed.get(FieldMappingService);
    expect(service).toBeTruthy();
  });
});
