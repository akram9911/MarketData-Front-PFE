import { TestBed } from '@angular/core/testing';

import { FxForwardService } from './fxforward.service';

describe('FxForwardService', () => {
  beforeEach(() => TestBed.configureTestingModule({}));

  it('should be created', () => {
    const service: FxForwardService = TestBed.get(FxForwardService);
    expect(service).toBeTruthy();
  });
});
