import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Borrararrticulo } from './borrararrticulo';

describe('Borrararrticulo', () => {
  let component: Borrararrticulo;
  let fixture: ComponentFixture<Borrararrticulo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Borrararrticulo]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Borrararrticulo);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
