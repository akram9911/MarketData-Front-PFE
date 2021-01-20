import { TestBed } from '@angular/core/testing';

import { CurveConfigRicService } from './curve-config-ric.service';

describe('CurveConfigRicService', () => {
  let service: CurveConfigRicService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CurveConfigRicService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
