import { TestBed } from '@angular/core/testing';

import { PnlReportingService } from './pnl-reporting.service';

describe('PnlReportingService', () => {
  let service: PnlReportingService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PnlReportingService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
