import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SwapPricerComponent } from './swap-pricer.component';

describe('SwapPricerComponent', () => {
  let component: SwapPricerComponent;
  let fixture: ComponentFixture<SwapPricerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SwapPricerComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SwapPricerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
