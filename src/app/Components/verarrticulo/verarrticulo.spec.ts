import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Verarrticulo } from './verarrticulo';

describe('Verarrticulo', () => {
  let component: Verarrticulo;
  let fixture: ComponentFixture<Verarrticulo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Verarrticulo]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Verarrticulo);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
