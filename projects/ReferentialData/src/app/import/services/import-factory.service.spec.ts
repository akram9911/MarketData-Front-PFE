import { TestBed } from '@angular/core/testing';

import { ImportFactoryService } from './import-factory.service';

describe('ImportFactoryService', () => {
  beforeEach(() => TestBed.configureTestingModule({}));

  it('should be created', () => {
    const service: ImportFactoryService = TestBed.get(ImportFactoryService);
    expect(service).toBeTruthy();
  });
});
