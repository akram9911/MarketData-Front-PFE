import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { BondConfigRicComponent } from './bond-config-ric.component';

describe('BondConfigRicComponent', () => {
  let component: BondConfigRicComponent;
  let fixture: ComponentFixture<BondConfigRicComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ BondConfigRicComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(BondConfigRicComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
