import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { SeedDealsComponent } from './seed-deals.component';

describe('SeedDealsComponent', () => {
  let component: SeedDealsComponent;
  let fixture: ComponentFixture<SeedDealsComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ SeedDealsComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SeedDealsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
