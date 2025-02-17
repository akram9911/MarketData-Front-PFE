import { TestBed } from "@angular/core/testing";

import { NotificationRecipientAuditService } from "./notification-recipient-audit.service";

describe("NotificationRecipientAuditService", () => {
  beforeEach(() => TestBed.configureTestingModule({}));

  it("should be created", () => {
    const service: NotificationRecipientAuditService = TestBed.get(
      NotificationRecipientAuditService
    );
    expect(service).toBeTruthy();
  });
});
