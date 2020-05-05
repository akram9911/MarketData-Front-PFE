import { TestBed } from '@angular/core/testing';

import { UrlRedirectionService } from './url-redirection.service';

describe('UrlRedirectionService', () => {
  beforeEach(() => TestBed.configureTestingModule({}));

  it('should be created', () => {
    const service: UrlRedirectionService = TestBed.get(UrlRedirectionService);
    expect(service).toBeTruthy();
  });
});
