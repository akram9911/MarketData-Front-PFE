import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FxforwardSpreadComponent } from './fxforward-spread.component';

describe('FxforwardSpreadComponent', () => {
  let component: FxforwardSpreadComponent;
  let fixture: ComponentFixture<FxforwardSpreadComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ FxforwardSpreadComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(FxforwardSpreadComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
