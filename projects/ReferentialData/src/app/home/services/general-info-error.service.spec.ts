import { TestBed } from '@angular/core/testing';

import { GeneralInfoErrorService } from './general-info-error.service';

describe('GeneralInfoErrorService', () => {
  let service: GeneralInfoErrorService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(GeneralInfoErrorService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
