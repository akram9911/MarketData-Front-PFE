import { TestBed } from '@angular/core/testing';

import { PlatformEnvironmentEndpointService } from './platform-environment-endpoint.service';

describe('PlatformEnvironmentEndpointService', () => {
  let service: PlatformEnvironmentEndpointService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PlatformEnvironmentEndpointService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
