import { TestBed } from '@angular/core/testing';

import { EuroBondZcSettingService } from './euro-bond-zc-setting.service';

describe('EuroBondZcSettingService', () => {
  let service: EuroBondZcSettingService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(EuroBondZcSettingService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
