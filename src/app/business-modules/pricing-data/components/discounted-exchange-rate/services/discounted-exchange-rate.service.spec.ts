import { TestBed } from '@angular/core/testing';

import { DiscountedExchangeRateService } from './discounted-exchange-rate.service';

describe('DiscountedExchangeRateService', () => {
  let service: DiscountedExchangeRateService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DiscountedExchangeRateService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
