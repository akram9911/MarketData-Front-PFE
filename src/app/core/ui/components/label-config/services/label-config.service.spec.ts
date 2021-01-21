import { TestBed } from '@angular/core/testing';

import { LabelConfigService } from './label-config.service';

describe('LabelConfigService', () => {
  let service: LabelConfigService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(LabelConfigService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
