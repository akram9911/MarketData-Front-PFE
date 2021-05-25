import { TestBed } from '@angular/core/testing';

import { BondConfigRicService } from './bond-config-ric.service';

describe('BondConfigRicService', () => {
  let service: BondConfigRicService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(BondConfigRicService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
