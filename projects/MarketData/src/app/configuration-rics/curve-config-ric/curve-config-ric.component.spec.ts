import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { CurveConfigRicComponent } from './curve-config-ric.component';

describe('CurveConfigRicComponent', () => {
  let component: CurveConfigRicComponent;
  let fixture: ComponentFixture<CurveConfigRicComponent>;

  beforeEach(async(() => {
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
