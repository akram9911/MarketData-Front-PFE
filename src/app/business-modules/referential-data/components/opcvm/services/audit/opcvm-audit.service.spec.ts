import { TestBed } from '@angular/core/testing';

import { OpcvmAuditService } from './opcvm-audit.service';

describe('OpcvmAuditService', () => {
  let service: OpcvmAuditService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(OpcvmAuditService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
