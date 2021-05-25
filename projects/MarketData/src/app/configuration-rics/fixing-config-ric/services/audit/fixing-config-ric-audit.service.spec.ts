import { TestBed } from '@angular/core/testing';

import { FixingConfigRicAuditService } from './fixing-config-ric-audit.service';

describe('FixingConfigRicAuditService', () => {
  let service: FixingConfigRicAuditService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(FixingConfigRicAuditService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
