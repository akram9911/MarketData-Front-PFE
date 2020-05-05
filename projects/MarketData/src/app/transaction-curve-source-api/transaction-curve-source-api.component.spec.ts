import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { TransactionCurveSourceApiComponent } from './transaction-curve-source-api.component';

describe('TransactionCurveSourceApiComponent', () => {
  let component: TransactionCurveSourceApiComponent;
  let fixture: ComponentFixture<TransactionCurveSourceApiComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ TransactionCurveSourceApiComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TransactionCurveSourceApiComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
