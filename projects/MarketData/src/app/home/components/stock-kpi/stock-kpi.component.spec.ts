import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { StockKpiComponent } from './stock-kpi.component';

describe('StockKpiComponent', () => {
  let component: StockKpiComponent;
  let fixture: ComponentFixture<StockKpiComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ StockKpiComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(StockKpiComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
