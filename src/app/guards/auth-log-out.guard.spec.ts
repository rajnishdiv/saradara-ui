import { TestBed } from '@angular/core/testing';
import { CanActivateFn } from '@angular/router';

import { authLogOutGuard } from './auth-log-out.guard';

describe('authLogOutGuard', () => {
  const executeGuard: CanActivateFn = (...guardParameters) => 
      TestBed.runInInjectionContext(() => authLogOutGuard(...guardParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
});
