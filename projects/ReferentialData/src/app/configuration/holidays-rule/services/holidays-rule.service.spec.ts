import { TestBed } from '@angular/core/testing';

import { HolidaysRuleService } from './holidays-rule.service';

describe('HolidaysRuleService', () => {
  beforeEach(() => TestBed.configureTestingModule({}));

  it('should be created', () => {
    const service: HolidaysRuleService = TestBed.get(HolidaysRuleService);
    expect(service).toBeTruthy();
  });
});
