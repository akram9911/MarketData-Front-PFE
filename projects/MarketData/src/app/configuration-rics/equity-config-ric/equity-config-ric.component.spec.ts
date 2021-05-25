import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { EquityConfigRicComponent } from './equity-config-ric.component';

describe('EquityConfigRicComponent', () => {
  let component: EquityConfigRicComponent;
  let fixture: ComponentFixture<EquityConfigRicComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ EquityConfigRicComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(EquityConfigRicComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
