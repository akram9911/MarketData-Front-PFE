import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { BondPriceEvolutionComponent } from './bond-price-evolution.component';

describe('BondPriceEvolutionComponent', () => {
  let component: BondPriceEvolutionComponent;
  let fixture: ComponentFixture<BondPriceEvolutionComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ BondPriceEvolutionComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(BondPriceEvolutionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
