import { TestBed } from '@angular/core/testing';

import { ForexConfigRicAuditService } from './forex-config-ric-audit.service';

describe('ForexConfigRicAuditService', () => {
  let service: ForexConfigRicAuditService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ForexConfigRicAuditService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
