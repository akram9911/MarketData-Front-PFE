import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { TechnicalErrorComponent } from './technical-error.component';

describe('TechnicalErrorComponent', () => {
  let component: TechnicalErrorComponent;
  let fixture: ComponentFixture<TechnicalErrorComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ TechnicalErrorComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TechnicalErrorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
