import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { SeedEquityComponent } from './seed-equity.component';

describe('SeedEquityComponent', () => {
  let component: SeedEquityComponent;
  let fixture: ComponentFixture<SeedEquityComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ SeedEquityComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SeedEquityComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
