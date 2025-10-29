import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Arrticulos } from './arrticulos';

describe('Arrticulos', () => {
  let component: Arrticulos;
  let fixture: ComponentFixture<Arrticulos>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Arrticulos]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Arrticulos);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
