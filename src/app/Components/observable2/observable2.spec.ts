import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Observable2 } from './observable2';

describe('Observable2', () => {
  let component: Observable2;
  let fixture: ComponentFixture<Observable2>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Observable2]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Observable2);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
