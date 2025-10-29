import { TestBed } from '@angular/core/testing';

import { Practica } from './practica';

describe('Practica', () => {
  let service: Practica;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Practica);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
