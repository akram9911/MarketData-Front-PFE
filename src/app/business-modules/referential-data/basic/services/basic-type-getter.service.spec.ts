import { TestBed } from '@angular/core/testing';

import { BasicTypeGetterService } from './basic-type-getter.service';

describe('BasicTypeGetterService', () => {
  let service: BasicTypeGetterService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(BasicTypeGetterService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
