import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Modificarrticulo } from './modificarrticulo';

describe('Modificarrticulo', () => {
  let component: Modificarrticulo;
  let fixture: ComponentFixture<Modificarrticulo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Modificarrticulo]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Modificarrticulo);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
