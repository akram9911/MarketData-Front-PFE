import { TestBed } from '@angular/core/testing';

import { DealCheckService } from './deal-check.service';

describe('DealCheckService', () => {
  beforeEach(() => TestBed.configureTestingModule({}));

  it('should be created', () => {
    const service: DealCheckService = TestBed.get(DealCheckService);
    expect(service).toBeTruthy();
  });
});
