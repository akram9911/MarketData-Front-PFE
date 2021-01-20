import { TestBed } from '@angular/core/testing';

import { BondConfigRicAuditService } from './bond-config-ric-audit.service';

describe('BondConfigRicAuditService', () => {
  let service: BondConfigRicAuditService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(BondConfigRicAuditService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
