import { TestBed } from '@angular/core/testing';

import { EquityConfigRicAuditService } from './equity-config-ric-audit.service';

describe('EquityConfigRicAuditService', () => {
  let service: EquityConfigRicAuditService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(EquityConfigRicAuditService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
