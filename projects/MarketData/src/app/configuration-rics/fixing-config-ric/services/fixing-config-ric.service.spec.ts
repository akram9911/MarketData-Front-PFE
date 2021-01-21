import { TestBed } from '@angular/core/testing';

import { FixingConfigRicService } from './fixing-config-ric.service';

describe('FixingConfigRicService', () => {
  let service: FixingConfigRicService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(FixingConfigRicService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
