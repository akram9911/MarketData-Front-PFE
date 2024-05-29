import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SwapCurveComponent } from './swap-curve.component';

describe('SwapCurveComponent', () => {
  let component: SwapCurveComponent;
  let fixture: ComponentFixture<SwapCurveComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [SwapCurveComponent]
    });
    fixture = TestBed.createComponent(SwapCurveComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
