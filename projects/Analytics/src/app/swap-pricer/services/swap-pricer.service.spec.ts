import { TestBed } from '@angular/core/testing';

import { SwapPricerService } from './swap-pricer.service';

describe('SwapPricerService', () => {
  let service: SwapPricerService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SwapPricerService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
