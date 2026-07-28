import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ErrorHandlingPage } from './error-handling-page';

describe('ErrorHandlingPage', () => {
  let component: ErrorHandlingPage;
  let fixture: ComponentFixture<ErrorHandlingPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ErrorHandlingPage],
    }).compileComponents();

    fixture = TestBed.createComponent(ErrorHandlingPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
