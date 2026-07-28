import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Servicepage } from './servicepage';

describe('Servicepage', () => {
  let component: Servicepage;
  let fixture: ComponentFixture<Servicepage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Servicepage],
    }).compileComponents();

    fixture = TestBed.createComponent(Servicepage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
