import { TestBed } from '@angular/core/testing';

import { ForexConfigRicService } from './forex-config-ric.service';

describe('ForexConfigRicService', () => {
  let service: ForexConfigRicService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ForexConfigRicService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
