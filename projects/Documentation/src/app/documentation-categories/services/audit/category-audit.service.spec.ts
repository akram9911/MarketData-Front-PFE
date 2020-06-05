import { TestBed } from '@angular/core/testing';

import { CategoryAuditService } from './category-audit.service';

describe('CategoryAuditService', () => {
  beforeEach(() => TestBed.configureTestingModule({}));

  it('should be created', () => {
    const service: CategoryAuditService = TestBed.get(CategoryAuditService);
    expect(service).toBeTruthy();
  });
});
