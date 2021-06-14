import { TestBed } from "@angular/core/testing";

import { ExcelImporterService } from "./excel-importer.service";

describe("ExcelImporterService", () => {
  beforeEach(() => TestBed.configureTestingModule({}));

  it("should be created", () => {
    const service: ExcelImporterService = TestBed.get(ExcelImporterService);
    expect(service).toBeTruthy();
  });
});
