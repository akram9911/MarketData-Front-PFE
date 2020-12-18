import { TestBed } from '@angular/core/testing';

import { BasicFactoryService } from './basic-factory.service';

describe('BasicFactoryService', () => {
  let service: BasicFactoryService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(BasicFactoryService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
