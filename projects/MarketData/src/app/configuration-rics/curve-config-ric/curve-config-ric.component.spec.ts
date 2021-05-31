import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { CurveConfigRicComponent } from './curve-config-ric.component';

describe('CurveConfigRicComponent', () => {
  let component: CurveConfigRicComponent;
  let fixture: ComponentFixture<CurveConfigRicComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ CurveConfigRicComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CurveConfigRicComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
