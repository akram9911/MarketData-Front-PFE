import { TestBed } from '@angular/core/testing';

import { EquityAuditService } from './equity-audit.service';

describe('EquityService', () => {
  beforeEach(() => TestBed.configureTestingModule({}));

  it('should be created', () => {
    const service: EquityAuditService = TestBed.get(EquityAuditService);
    expect(service).toBeTruthy();
  });
});
