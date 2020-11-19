import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { SeedDealsComponent } from './seed-deals.component';

describe('SeedDealsComponent', () => {
  let component: SeedDealsComponent;
  let fixture: ComponentFixture<SeedDealsComponent>;

  beforeEach(async(() => {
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
