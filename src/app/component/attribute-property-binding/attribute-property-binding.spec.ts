import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AttributePropertyBinding } from './attribute-property-binding';

describe('AttributePropertyBinding', () => {
  let component: AttributePropertyBinding;
  let fixture: ComponentFixture<AttributePropertyBinding>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AttributePropertyBinding],
    }).compileComponents();

    fixture = TestBed.createComponent(AttributePropertyBinding);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
