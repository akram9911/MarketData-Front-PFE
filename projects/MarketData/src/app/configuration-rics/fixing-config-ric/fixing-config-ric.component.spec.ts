import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { FixingConfigRicComponent } from './fixing-config-ric.component';

describe('FixingConfigRicComponent', () => {
  let component: FixingConfigRicComponent;
  let fixture: ComponentFixture<FixingConfigRicComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ FixingConfigRicComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(FixingConfigRicComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
