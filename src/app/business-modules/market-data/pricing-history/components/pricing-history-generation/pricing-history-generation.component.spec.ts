import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PricingHistoryGenerationComponent } from './pricing-history-generation.component';

describe('PricingHistoryGenerationComponent', () => {
  let component: PricingHistoryGenerationComponent;
  let fixture: ComponentFixture<PricingHistoryGenerationComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [PricingHistoryGenerationComponent]
    });
    fixture = TestBed.createComponent(PricingHistoryGenerationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
