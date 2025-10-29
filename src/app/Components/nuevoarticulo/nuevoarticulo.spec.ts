import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Nuevoarticulo } from './nuevoarticulo';

describe('Nuevoarticulo', () => {
  let component: Nuevoarticulo;
  let fixture: ComponentFixture<Nuevoarticulo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Nuevoarticulo]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Nuevoarticulo);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
