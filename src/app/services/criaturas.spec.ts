import { TestBed } from '@angular/core/testing';

import { Criaturas } from './criaturas';

describe('Criaturas', () => {
  let service: Criaturas;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Criaturas);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
