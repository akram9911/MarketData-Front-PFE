import { TestBed } from "@angular/core/testing";

import { TagAuditService } from "./tag-audit.service";

describe("TagAuditService", () => {
  beforeEach(() => TestBed.configureTestingModule({}));

  it("should be created", () => {
    const service: TagAuditService = TestBed.get(TagAuditService);
    expect(service).toBeTruthy();
  });
});
