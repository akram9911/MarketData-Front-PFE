import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GlobalMarketsComponent } from './global-markets.component';

describe('GlobalMarketsComponent', () => {
  let component: GlobalMarketsComponent;
  let fixture: ComponentFixture<GlobalMarketsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ GlobalMarketsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(GlobalMarketsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
