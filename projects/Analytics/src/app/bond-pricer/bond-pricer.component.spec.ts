import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { BondPricerComponent } from './bond-pricer.component';

describe('BondPricerComponent', () => {
  let component: BondPricerComponent;
  let fixture: ComponentFixture<BondPricerComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ BondPricerComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(BondPricerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
