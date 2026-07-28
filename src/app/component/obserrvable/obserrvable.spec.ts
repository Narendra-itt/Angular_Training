import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Obserrvable } from './obserrvable';

describe('Obserrvable', () => {
  let component: Obserrvable;
  let fixture: ComponentFixture<Obserrvable>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Obserrvable],
    }).compileComponents();

    fixture = TestBed.createComponent(Obserrvable);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
