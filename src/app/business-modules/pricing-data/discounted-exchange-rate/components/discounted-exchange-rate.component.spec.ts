import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DiscountedExchangeRateComponent } from './discounted-exchange-rate.component';

describe('DiscountedExchangeRateComponent', () => {
  let component: DiscountedExchangeRateComponent;
  let fixture: ComponentFixture<DiscountedExchangeRateComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DiscountedExchangeRateComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DiscountedExchangeRateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
