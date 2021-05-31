import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { SeedBondsComponent } from './seed-bonds.component';

describe('SeedBondsComponent', () => {
  let component: SeedBondsComponent;
  let fixture: ComponentFixture<SeedBondsComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ SeedBondsComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SeedBondsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
