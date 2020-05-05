import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { InterbankComponent } from './interbank.component';

describe('InterbankComponent', () => {
  let component: InterbankComponent;
  let fixture: ComponentFixture<InterbankComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ InterbankComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(InterbankComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
