import { TestBed } from '@angular/core/testing';

import { StockKpiService } from './stock-kpi.service';

describe('StockKpiService', () => {
  let service: StockKpiService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(StockKpiService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
