import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DealsListingComponent } from './deals-listing.component';

describe('DealsListingComponent', () => {
  let component: DealsListingComponent;
  let fixture: ComponentFixture<DealsListingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DealsListingComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DealsListingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
