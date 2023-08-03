import { TestBed } from '@angular/core/testing';

import { IndiceAuditService } from './indice-audit.service';

describe('IndiceAuditService', () => {
  let service: IndiceAuditService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(IndiceAuditService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
