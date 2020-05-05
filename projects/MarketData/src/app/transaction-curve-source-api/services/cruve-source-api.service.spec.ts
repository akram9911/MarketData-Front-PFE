import { TestBed } from '@angular/core/testing';

import { CruveSourceApiService } from './cruve-source-api.service';

describe('CruveSourceApiService', () => {
  beforeEach(() => TestBed.configureTestingModule({}));

  it('should be created', () => {
    const service: CruveSourceApiService = TestBed.get(CruveSourceApiService);
    expect(service).toBeTruthy();
  });
});
